import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import writeXlsxFile from 'write-excel-file/node';
import {
  parseStudentsSheet,
  writeStudentsSheet,
  STUDENTS_HEADER,
} from '../main/xlsx/students';
import {
  importStudentsFile,
  writeStudentsTemplate,
} from '../main/xlsx/students-io';
import { exportRowsXlsx } from '../main/xlsx/export';
import { readSheet } from 'read-excel-file/node';
import { createDb, listStudents, type Db } from '../main/db/repo';

const HEADER = [...STUDENTS_HEADER];

function validRow(
  overrides: Record<number, string | number> = {},
): (string | number)[] {
  const row: (string | number)[] = ['АБ2-201', 'Иванов', 'Иван', 'Иванович'];
  for (const [k, v] of Object.entries(overrides)) row[Number(k)] = v;
  return row;
}

describe('parseStudentsSheet', () => {
  it('разбирает валидный лист', () => {
    const { valid, skipped } = parseStudentsSheet([HEADER, validRow()]);
    expect(skipped).toHaveLength(0);
    expect(valid).toEqual([
      {
        groupName: 'АБ2-201',
        surname: 'Иванов',
        name: 'Иван',
        patronymic: 'Иванович',
      },
    ]);
  });

  it('пропускает строки с пустыми полями', () => {
    const { valid, skipped } = parseStudentsSheet([
      HEADER,
      validRow(),
      validRow({ 1: '' }),
      validRow({ 3: '   ' }),
    ]);
    expect(valid).toHaveLength(1);
    expect(skipped.map((s) => s.row)).toEqual([3, 4]);
  });

  it('бросает ошибку при отсутствии колонок', () => {
    expect(() => parseStudentsSheet([['Группа', 'Фамилия']])).toThrow(
      /Отсутствуют колонки/,
    );
  });
});

describe('importStudentsFile / writeStudentsTemplate / exportRowsXlsx', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'vlr-st-'));
    db = createDb(join(dir, 'test.db'));
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('добавляет студентов и считает дубликаты', async () => {
    const file = join(dir, 's.xlsx');
    await writeXlsxFile([
      HEADER,
      validRow(),
      validRow({ 0: 'АБ2-202', 1: 'Петров' }),
    ]).toFile(file);

    const res = await importStudentsFile(file, db);
    expect(res).toEqual({ added: 2, duplicates: 0, skipped: [] });
    expect(listStudents(db)).toHaveLength(2);

    // повторный импорт того же файла — всё дубликаты
    const res2 = await importStudentsFile(file, db);
    expect(res2.added).toBe(0);
    expect(res2.duplicates).toBe(2);
    expect(listStudents(db)).toHaveLength(2);
  });

  it('пропускает невалидные строки', async () => {
    const file = join(dir, 's.xlsx');
    await writeXlsxFile([HEADER, validRow(), validRow({ 2: '' })]).toFile(file);
    const res = await importStudentsFile(file, db);
    expect(res.added).toBe(1);
    expect(res.skipped).toEqual([{ row: 3, reason: expect.any(String) }]);
  });

  it('ошибка при файле без валидных строк', async () => {
    const file = join(dir, 'bad.xlsx');
    await writeXlsxFile([HEADER, validRow({ 1: '' })]).toFile(file);
    await expect(importStudentsFile(file, db)).rejects.toThrow(/нет валидных/);
    expect(listStudents(db)).toHaveLength(0);
  });

  it('шаблон содержит заголовки', async () => {
    const file = join(dir, 'tpl.xlsx');
    await writeStudentsTemplate(file);
    const sheet = await readSheet(file);
    expect(sheet[0].map(String)).toEqual([...HEADER]);
  });

  it('writeStudentsSheet выгружает студентов в формате шаблона', async () => {
    const file = join(dir, 'students-export.xlsx');
    await writeStudentsSheet(file, [
      {
        groupName: 'АБ2-201',
        surname: 'Иванов',
        name: 'Иван',
        patronymic: 'Иванович',
      },
      {
        groupName: 'ВВ3-105',
        surname: 'Петрова',
        name: 'Анна',
        patronymic: 'Сергеевна',
      },
    ]);
    const sheet = await readSheet(file);
    expect(sheet[0].map(String)).toEqual([...HEADER]);
    expect(sheet[1].map(String)).toEqual([
      'АБ2-201',
      'Иванов',
      'Иван',
      'Иванович',
    ]);
    // файл повторно импортируется без потерь
    const { valid, skipped } = parseStudentsSheet(sheet);
    expect(skipped).toHaveLength(0);
    expect(valid).toHaveLength(2);
  });

  it('exportRowsXlsx пишет заголовки и строки', async () => {
    const file = join(dir, 'out.xlsx');
    await exportRowsXlsx(
      file,
      ['a', 'b'],
      [
        [1, 'x'],
        [2, 'y'],
      ],
    );
    const sheet = await readSheet(file);
    expect(sheet[0].map(String)).toEqual(['a', 'b']);
    expect(sheet).toHaveLength(3);
  });
});
