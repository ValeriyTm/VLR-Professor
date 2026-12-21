import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { readSheet } from 'read-excel-file/node';
import {
  detectLanguage,
  resolveLanguage,
  isLanguage,
  LANGUAGE_SETTING_KEY,
} from '../shared/i18n';
import {
  mt,
  QUESTION_XLSX_HEADERS,
  STUDENT_XLSX_HEADERS,
  STATS_XLSX_HEADERS,
} from '../shared/i18n-dicts';
import { currentLanguage } from '../main/i18n';
import { createDb, setAppSetting, type Db } from '../main/db/repo';
import {
  parseQuestionsSheet,
  writeQuestionsSheet,
} from '../main/xlsx/questions';
import { parseStudentsSheet, writeStudentsSheet } from '../main/xlsx/students';
import { parseResultsSheet } from '../main/xlsx/results-merge';
import {
  statusLabel,
  formatDate,
  formatQuestionsReadable,
} from '../main/xlsx/export';
import { registerIpcHandlers } from '../main/ipc';
import type { IpcMainLike } from '../main/ipc/ipc-types';

function createFakeIpc() {
  const handlers = new Map<string, (e: unknown, ...a: unknown[]) => unknown>();
  const ipc: IpcMainLike = {
    handle(channel, listener) {
      handlers.set(channel, listener);
    },
  };
  return { ipc, handlers };
}

describe('shared language helpers', () => {
  it('isLanguage принимает только ru/en', () => {
    expect(isLanguage('ru')).toBe(true);
    expect(isLanguage('en')).toBe(true);
    expect(isLanguage('de')).toBe(false);
    expect(isLanguage('')).toBe(false);
    expect(isLanguage(undefined)).toBe(false);
  });

  it('detectLanguage: en* → en, остальное → ru', () => {
    expect(detectLanguage('en-US')).toBe('en');
    expect(detectLanguage('en')).toBe('en');
    expect(detectLanguage('ru-RU')).toBe('ru');
    expect(detectLanguage('de-DE')).toBe('ru');
    expect(detectLanguage(undefined)).toBe('ru');
  });

  it('resolveLanguage: валидная настройка важнее локали', () => {
    expect(resolveLanguage('en', 'ru-RU')).toBe('en');
    expect(resolveLanguage('ru', 'en-US')).toBe('ru');
    expect(resolveLanguage('de', 'en-US')).toBe('en');
    expect(resolveLanguage('', undefined)).toBe('ru');
  });
});

describe('main i18n', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-i18n-'));
    db = createDb(path.join(dir, 'test.db'));
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('currentLanguage: детект по локали без настройки', () => {
    expect(currentLanguage(db, 'en-US')).toBe('en');
    expect(currentLanguage(db, 'ru-RU')).toBe('ru');
    expect(currentLanguage(db, undefined)).toBe('ru');
  });

  it('currentLanguage: сохранённая настройка побеждает локаль', () => {
    setAppSetting(db, LANGUAGE_SETTING_KEY, 'en');
    expect(currentLanguage(db, 'ru-RU')).toBe('en');
    setAppSetting(db, LANGUAGE_SETTING_KEY, 'ru');
    expect(currentLanguage(db, 'en-US')).toBe('ru');
  });

  it('mt выбирает словарь по языку и подставляет параметры', () => {
    expect(mt('ru', 'xlsx.q.skipEmpty')).toBe('Есть пустые поля');
    expect(mt('en', 'xlsx.q.skipEmpty')).toBe('Empty fields');
    expect(mt('en', 'xlsx.missingColumns', { cols: 'A, B' })).toBe(
      'Missing columns: A, B',
    );
  });

  it('IPC getLanguage/setLanguage: детект, сохранение, валидация', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {}, systemLocale: 'en-US' });

    const get = handlers.get('db:settings:getLanguage');
    const set = handlers.get('db:settings:setLanguage');
    expect(get).toBeDefined();
    expect(set).toBeDefined();

    await expect(Promise.resolve(get!(null))).resolves.toBe('en');
    await expect(Promise.resolve(set!(null, 'ru'))).resolves.toBe('ru');
    await expect(Promise.resolve(get!(null))).resolves.toBe('ru');
    expect(() => set!(null, 'de')).toThrow();
    await expect(Promise.resolve(get!(null))).resolves.toBe('ru');
  });
});

describe('questions xlsx i18n', () => {
  const EN_HEADER = [...QUESTION_XLSX_HEADERS.en];
  const RU_HEADER = [...QUESTION_XLSX_HEADERS.ru];

  const enRow = (): (string | number)[] => [
    'Physics',
    'Chapter 1',
    'Question text?',
    'Option A',
    'Option B',
    'Option C',
    'Option D',
    2,
    '',
    '',
  ];

  it('парсит полностью английские заголовки', () => {
    const { valid, skipped } = parseQuestionsSheet([EN_HEADER, enRow()], 'en');
    expect(skipped).toHaveLength(0);
    expect(valid).toHaveLength(1);
    expect(valid[0].discipline).toBe('Physics');
    expect(valid[0].correctAnswer).toBe(2);
  });

  it('парсит смешанные заголовки (часть RU, часть EN)', () => {
    const mixed = [...EN_HEADER];
    mixed[0] = 'Дисциплина';
    mixed[2] = 'Вопрос';
    const { valid } = parseQuestionsSheet([mixed, enRow()], 'en');
    expect(valid).toHaveLength(1);
  });

  it('сообщение об отсутствующих колонках локализовано', () => {
    expect(() => parseQuestionsSheet([['foo'], ['bar']], 'en')).toThrow(
      /Missing columns/,
    );
    expect(() => parseQuestionsSheet([['foo'], ['bar']], 'ru')).toThrow(
      /Отсутствуют колонки/,
    );
  });

  it('причины пропуска локализованы', () => {
    const bad = [...enRow()];
    bad[7] = 9; // правильный ответ вне 1–4
    const { skipped } = parseQuestionsSheet([EN_HEADER, bad], 'en');
    expect(skipped[0].reason).toMatch(/integer 1–4/);
  });

  it('writeQuestionsSheet + шаблон пишут заголовки текущего языка', async () => {
    let dir = '';
    try {
      dir = mkdtempSync(path.join(tmpdir(), 'vlr-qx-'));
      const q = {
        discipline: 'D',
        chapter: 'C',
        text: 'T',
        optionA: 'a',
        optionB: 'b',
        optionC: 'c',
        optionD: 'd',
        correctAnswer: 1,
      };
      const enPath = path.join(dir, 'en.xlsx');
      await writeQuestionsSheet(enPath, [q], 'en');
      const enSheet = await readSheet(enPath);
      expect(enSheet[0]).toEqual(EN_HEADER);
      // round-trip: EN-файл читается парсером
      const parsed = parseQuestionsSheet(enSheet, 'ru');
      expect(parsed.valid).toHaveLength(1);

      const ruPath = path.join(dir, 'ru.xlsx');
      await writeQuestionsSheet(ruPath, [q], 'ru');
      const ruSheet = await readSheet(ruPath);
      expect(ruSheet[0]).toEqual(RU_HEADER);
    } finally {
      if (dir) rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('students xlsx i18n', () => {
  it('парсит английские заголовки и смешанные', () => {
    const en = ['Group', 'Surname', 'Name', 'Patronymic'];
    const row = ['G1', 'Ivanov', 'Ivan', 'Ivanovich'];
    expect(parseStudentsSheet([en, row], 'en').valid).toHaveLength(1);

    const mixed = ['Группа', 'Surname', 'Name', 'Отчество'];
    expect(parseStudentsSheet([mixed, row], 'ru').valid).toHaveLength(1);
  });

  it('сообщение об отсутствующих колонках локализовано', () => {
    expect(() => parseStudentsSheet([['x']], 'en')).toThrow(/Missing columns/);
    expect(() => parseStudentsSheet([['x']], 'ru')).toThrow(
      /Отсутствуют колонки/,
    );
  });

  it('writeStudentsSheet пишет заголовки текущего языка', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'vlr-sx-'));
    try {
      const s = { groupName: 'G', surname: 'S', name: 'N', patronymic: 'P' };
      const enPath = path.join(dir, 'en.xlsx');
      await writeStudentsSheet(enPath, [s], 'en');
      const enSheet = await readSheet(enPath);
      expect(enSheet[0]).toEqual([...STUDENT_XLSX_HEADERS.en]);
      expect(parseStudentsSheet(enSheet, 'ru').valid).toHaveLength(1);

      const ruPath = path.join(dir, 'ru.xlsx');
      await writeStudentsSheet(ruPath, [s], 'ru');
      const ruSheet = await readSheet(ruPath);
      expect(ruSheet[0]).toEqual([...STUDENT_XLSX_HEADERS.ru]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('stats xlsx i18n', () => {
  const EN_STATS = [...STATS_XLSX_HEADERS.en];
  const RU_STATS = [...STATS_XLSX_HEADERS.ru];

  // Порядок колонок экспорта: ID, Student ID, Group, Discipline, Surname,
  // Name, Patronymic, Score, Grade, Status, Questions, Questions (JSON), Date
  const enStatsRow = (): (string | number)[] => [
    1,
    7,
    'G1',
    'Physics',
    'Ivanov',
    'Ivan',
    'Ivanovich',
    80,
    '4',
    'Passed',
    '',
    '',
    '2024-01-15 10:30',
  ];

  const ruStatsRow = (): (string | number)[] => {
    const r = [...enStatsRow()];
    r[9] = 'Сдан';
    r[12] = '15.01.2024 10:30';
    return r;
  };

  it('парсит английские заголовки и статусы', () => {
    const { valid, skipped } = parseResultsSheet(
      [EN_STATS, enStatsRow()],
      'en',
    );
    expect(skipped).toHaveLength(0);
    expect(valid).toHaveLength(1);
    expect(valid[0].status).toBe('passed');
    expect(valid[0].score).toBe(80);
    expect(valid[0].createdAt).toBeTruthy();
  });

  it('кросс-языковой импорт: EN-файл при lang=ru', () => {
    const { valid } = parseResultsSheet([EN_STATS, enStatsRow()], 'ru');
    expect(valid).toHaveLength(1);
    expect(valid[0].status).toBe('passed');
  });

  it('RU-файл со статусами и датой дд.мм.гггг', () => {
    const { valid } = parseResultsSheet([RU_STATS, ruStatsRow()], 'ru');
    expect(valid).toHaveLength(1);
    expect(valid[0].status).toBe('passed');
  });

  it('statusLabel/formatDate/formatQuestionsReadable по языкам', () => {
    expect(statusLabel('passed', 'ru')).toBe('сдан');
    expect(statusLabel('passed', 'en')).toBe('passed');
    expect(statusLabel('unknown', 'en')).toBe('unknown');

    const iso = '2024-01-15T10:30:00';
    expect(formatDate(iso, 'ru')).toBe('15.01.2024 10:30');
    expect(formatDate(iso, 'en')).toBe('2024-01-15 10:30');

    const json = JSON.stringify({
      questions: [
        {
          id: 1,
          chapter: 'C',
          text: 'Q?',
          options: [
            { key: 'A', text: 'a', correct: true },
            { key: 'B', text: 'b', correct: false },
          ],
          answer: 'B',
        },
      ],
    });
    expect(formatQuestionsReadable(json, 'en')).toContain('Correct answer: A');
    expect(formatQuestionsReadable(json, 'en')).toContain('Student answer: B');
    expect(formatQuestionsReadable(json, 'ru')).toContain(
      'Правильный ответ: A',
    );
  });
});
