import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import writeXlsxFile from 'write-excel-file/node';
import { readSheet } from 'read-excel-file/node';
import { parseQuestionsSheet, QUESTIONS_HEADER } from '../main/xlsx/questions';
import {
  importQuestionsFile,
  writeQuestionsTemplate,
} from '../main/xlsx/import';
import { createDb, listQuestions } from '../main/db/repo';
import type { Db } from '../main/db/repo';

const HEADER = [...QUESTIONS_HEADER];

function validRow(
  overrides: Record<number, string | number> = {},
): (string | number)[] {
  const row: (string | number)[] = [
    'Физика',
    'Глава 1',
    'Текст вопроса?',
    'Вариант A',
    'Вариант B',
    'Вариант C',
    'Вариант D',
    2,
    '',
  ];
  for (const [k, v] of Object.entries(overrides)) row[Number(k)] = v;
  return row;
}

// заголовок без опциональной колонки «Примечание»
const HEADER_NO_NOTE = HEADER.filter((h) => h !== 'Примечание');
// заголовок старого формата (без «Дисциплины» и «Примечания»)
const HEADER_LEGACY = [
  'Глава',
  'Вопрос',
  'A',
  'B',
  'C',
  'D',
  'Правильный ответ',
];

describe('parseQuestionsSheet', () => {
  it('разбирает валидный лист', () => {
    const { valid, skipped } = parseQuestionsSheet([
      HEADER,
      validRow(),
      validRow({ 2: 'Другой вопрос', 7: '3' }),
    ]);
    expect(skipped).toHaveLength(0);
    expect(valid).toHaveLength(2);
    expect(valid[0]).toMatchObject({
      discipline: 'Физика',
      chapter: 'Глава 1',
      correctAnswer: 2,
    });
    expect(valid[1].correctAnswer).toBe(3);
  });

  it('пропускает невалидные строки с номером и причиной', () => {
    const { valid, skipped } = parseQuestionsSheet([
      HEADER,
      validRow(),
      validRow({ 2: '' }), // пустой вопрос, строка 3
      validRow({ 7: 7 }), // ответ вне 1-4, строка 4
      validRow({ 7: 'x' }), // не число, строка 5
      validRow({ 0: '' }), // пустая дисциплина, строка 6
    ]);
    expect(valid).toHaveLength(1);
    expect(skipped.map((s) => s.row)).toEqual([3, 4, 5, 6]);
    expect(skipped[0].reason).toContain('пустые');
    expect(skipped[1].reason).toContain('1–4');
  });

  it('бросает ошибку при отсутствии колонок', () => {
    expect(() =>
      parseQuestionsSheet([
        ['Глава', 'Вопрос'],
        ['x', 'y'],
      ]),
    ).toThrow(/Отсутствуют колонки/);
  });

  it('отклоняет файл старого формата без «Дисциплины»', () => {
    const legacyRow = ['Глава 1', 'Вопрос?', 'a', 'b', 'c', 'd', 1];
    expect(() => parseQuestionsSheet([HEADER_LEGACY, legacyRow])).toThrow(
      /Отсутствуют колонки.*Дисциплина/,
    );
  });

  it('«Примечание» опционально: колонка может отсутствовать', () => {
    // строка без ячейки примечания (8 колонок вместо 9)
    const row = validRow().slice(0, 8);
    const { valid, skipped } = parseQuestionsSheet([HEADER_NO_NOTE, row]);
    expect(skipped).toHaveLength(0);
    expect(valid).toHaveLength(1);
    expect(valid[0].note).toBe('');
  });

  it('сохраняет дисциплину и примечание из файла', () => {
    const { valid } = parseQuestionsSheet([
      HEADER,
      validRow({ 0: 'Химия', 8: 'Сложный вопрос' }),
    ]);
    expect(valid[0].discipline).toBe('Химия');
    expect(valid[0].note).toBe('Сложный вопрос');
  });

  it('обрезает пробелы в ячейках', () => {
    const { valid } = parseQuestionsSheet([
      HEADER,
      validRow({ 1: '  Гл. 1  ' }),
    ]);
    expect(valid[0].chapter).toBe('Гл. 1');
  });
});

describe('importQuestionsFile / writeQuestionsTemplate', () => {
  let dir: string;
  let dbPath: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'vlr-qb-'));
    dbPath = join(dir, 'test.db');
    db = createDb(dbPath);
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('импортирует валидные строки и перезаписывает банк', async () => {
    const file = join(dir, 'q.xlsx');
    await writeXlsxFile([
      HEADER,
      validRow(),
      validRow({ 2: 'В2?', 7: 4 }),
    ]).toFile(file);

    const res = await importQuestionsFile(file, db);
    expect(res.loaded).toBe(2);
    expect(res.skipped).toHaveLength(0);
    expect(listQuestions(db)).toHaveLength(2);

    // повторный импорт другого файла — полная перезапись
    const file2 = join(dir, 'q2.xlsx');
    await writeXlsxFile([HEADER, validRow({ 2: 'Только один' })]).toFile(file2);
    const res2 = await importQuestionsFile(file2, db);
    expect(res2.loaded).toBe(1);
    expect(listQuestions(db)).toHaveLength(1);
    expect(listQuestions(db)[0].text).toBe('Только один');
  });

  it('пропускает невалидные строки и возвращает их', async () => {
    const file = join(dir, 'q.xlsx');
    await writeXlsxFile([HEADER, validRow(), validRow({ 2: '' })]).toFile(file);
    const res = await importQuestionsFile(file, db);
    expect(res.loaded).toBe(1);
    expect(res.skipped).toEqual([
      { row: 3, reason: expect.stringContaining('пустые') },
    ]);
  });

  it('ошибка при файле без валидных строк — БД не меняется', async () => {
    const file = join(dir, 'bad.xlsx');
    await writeXlsxFile([HEADER, validRow({ 7: 9 })]).toFile(file);
    await expect(importQuestionsFile(file, db)).rejects.toThrow(/нет валидных/);
    expect(listQuestions(db)).toHaveLength(0);
  });

  it('шаблон содержит заголовки колонок', async () => {
    const file = join(dir, 'tpl.xlsx');
    await writeQuestionsTemplate(file);
    const sheet = await readSheet(file);
    expect(sheet[0].map(String)).toEqual([...HEADER]);
  });
});
