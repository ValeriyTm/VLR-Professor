import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createDb, type Db } from '../main/db/repo';
import {
  addStudents,
  listStudents,
  listAllExamResults,
  mergeExamResults,
} from '../main/db/repo';
import { parseResultsSheet } from '../main/xlsx/results-merge';

const HEADER = [
  'ID',
  'ID студента',
  'Группа',
  'Дисциплина',
  'Фамилия',
  'Имя',
  'Отчество',
  'Баллы (%)',
  'Оценка',
  'Статус',
  'Вопросы',
  'Вопросы (JSON)',
  'Дата',
];

const QJSON = JSON.stringify({ questions: [{ id: 1 }] });

function row(over: Record<string, unknown> = {}): unknown[] {
  const base: Record<string, unknown> = {
    ID: 1,
    'ID студента': 5,
    Группа: 'G1',
    Дисциплина: 'Д1',
    Фамилия: 'Иванов',
    Имя: 'Иван',
    Отчество: 'Иванович',
    'Баллы (%)': 80,
    Оценка: '4',
    Статус: 'сдан',
    Вопросы: '1. Текст вопроса',
    'Вопросы (JSON)': QJSON,
    Дата: '18.12.2026 22:35',
  };
  return HEADER.map((h) => ({ ...base, ...over })[h]);
}

describe('parseResultsSheet', () => {
  it('парсит валидную строку выгрузки', () => {
    const { valid, skipped } = parseResultsSheet([HEADER, row()]);
    expect(skipped).toHaveLength(0);
    expect(valid).toHaveLength(1);
    const r = valid[0];
    expect(r.surname).toBe('Иванов');
    expect(r.groupName).toBe('G1');
    expect(r.discipline).toBe('Д1');
    expect(r.score).toBe(80);
    expect(r.grade).toBe('4');
    expect(r.status).toBe('passed');
    expect(r.questionsJson).toBe(QJSON);
    expect(r.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/);
  });

  it('«—» в дисциплине и пустая оценка → дефолты', () => {
    const { valid } = parseResultsSheet([
      HEADER,
      row({ Дисциплина: '—', Оценка: '', Статус: 'покинул' }),
    ]);
    expect(valid[0].discipline).toBe('');
    expect(valid[0].grade).toBeNull();
    expect(valid[0].status).toBe('left');
  });

  it('без колонки «Вопросы (JSON)» берёт «Вопросы» как есть', () => {
    const header = HEADER.filter((h) => h !== 'Вопросы (JSON)');
    const cells = row();
    const filtered = header.map((h) => cells[HEADER.indexOf(h)]);
    const { valid } = parseResultsSheet([header, filtered]);
    expect(valid[0].questionsJson).toBe('1. Текст вопроса');
  });

  it('невалидные строки пропускаются с причинами', () => {
    const { valid, skipped } = parseResultsSheet([
      HEADER,
      row({ Статус: 'непонятно' }),
      row({ Дата: 'не дата' }),
      row({ 'Баллы (%)': 'abc' }),
      row({ Фамилия: '' }),
      row(),
    ]);
    expect(valid).toHaveLength(1);
    expect(skipped).toHaveLength(4);
  });

  it('файл без обязательных колонок → ошибка', () => {
    expect(() =>
      parseResultsSheet([
        ['а', 'б'],
        ['в', 'г'],
      ]),
    ).toThrow();
  });
});

describe('mergeExamResults', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-merge-'));
    db = createDb(path.join(dir, 'test.db'));
    addStudents(db, [
      {
        groupName: 'G1',
        surname: 'Иванов',
        name: 'Иван',
        patronymic: 'Иванович',
      },
    ]);
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('добавляет новые результаты, student_id по ФИО+группа', () => {
    const { valid } = parseResultsSheet([HEADER, row()]);
    const res = mergeExamResults(db, valid);
    expect(res).toEqual({ added: 1, duplicates: 0 });
    const rows = listAllExamResults(db);
    expect(rows).toHaveLength(1);
    expect(rows[0].studentId).toBe(listStudents(db)[0].id);
    expect(rows[0].surname).toBe('Иванов');
    expect(rows[0].discipline).toBe('Д1');
  });

  it('отбрасывает дубликаты против БД и внутри файла', () => {
    const { valid } = parseResultsSheet([
      HEADER,
      row(),
      row({ ID: 2 }),
      // та же строка, но дата с секундами — всё равно дубликат по минуте
      row({ ID: 3, Дата: '18.12.2026 22:35:59' }),
      // другая дата — новая запись
      row({ ID: 4, Дата: '19.12.2026 10:00' }),
    ]);
    const res = mergeExamResults(db, valid);
    expect(res.added).toBe(2);
    expect(res.duplicates).toBe(2);
    expect(listAllExamResults(db)).toHaveLength(2);

    // повторный импорт того же файла — всё дубликаты
    const res2 = mergeExamResults(db, valid);
    expect(res2.added).toBe(0);
    expect(res2.duplicates).toBe(4);
  });

  it('студент не из БД → student_id = 0, snapshot сохраняется', () => {
    const { valid } = parseResultsSheet([
      HEADER,
      row({ Фамилия: 'Петров', Имя: 'Пётр', Отчество: 'Петрович' }),
    ]);
    mergeExamResults(db, valid);
    const rows = listAllExamResults(db);
    expect(rows[0].studentId).toBe(0);
    expect(rows[0].surname).toBe('Петров');
    expect(rows[0].groupName).toBe('G1');
  });
});
