import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import Database from 'better-sqlite3';
import { initDatabase } from '../main/db';

describe('initDatabase', () => {
  let dir: string;
  let dbPath: string;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-db-'));
    dbPath = path.join(dir, 'test.db');
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  function tableNames(): string[] {
    const raw = new Database(dbPath, { readonly: true });
    const rows = raw
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name",
      )
      .all() as { name: string }[];
    raw.close();
    return rows.map((r) => r.name);
  }

  it('creates all required tables', () => {
    initDatabase(dbPath);
    const tables = tableNames();
    for (const t of [
      'questions',
      'students',
      'exam_settings',
      'grade_thresholds',
      'exam_results',
      'app_settings',
    ]) {
      expect(tables).toContain(t);
    }
  });

  it('seeds default exam settings and thresholds', () => {
    initDatabase(dbPath);
    const raw = new Database(dbPath, { readonly: true });
    const settings = raw.prepare('SELECT * FROM exam_settings').all();
    const thresholds = raw.prepare('SELECT * FROM grade_thresholds').all();
    raw.close();
    expect(settings).toHaveLength(1);
    expect((settings[0] as { question_count: number }).question_count).toBe(10);
    expect((settings[0] as { time_limit_min: number }).time_limit_min).toBe(30);
    expect(thresholds).toHaveLength(1);
    expect((thresholds[0] as { grade_5_percent: number }).grade_5_percent).toBe(
      90,
    );
  });

  it('seeds practice_question_count and migrates legacy exam_settings', () => {
    // свежая БД: сид содержит practice_question_count = 10
    initDatabase(dbPath);
    const fresh = new Database(dbPath, { readonly: true });
    const row = fresh.prepare('SELECT * FROM exam_settings').get() as Record<
      string,
      number
    >;
    expect(row.practice_question_count).toBe(10);
    fresh.close();

    // имитация БД до появления колонки
    const legacyPath = path.join(dir, 'legacy.db');
    const raw = new Database(legacyPath);
    raw.exec(`
      CREATE TABLE exam_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        question_count INTEGER NOT NULL,
        time_limit_min INTEGER NOT NULL
      );
      INSERT INTO exam_settings (id, question_count, time_limit_min)
      VALUES (1, 15, 45);
    `);
    raw.close();

    initDatabase(legacyPath);

    const check = new Database(legacyPath, { readonly: true });
    const migrated = check
      .prepare('SELECT * FROM exam_settings')
      .get() as Record<string, number>;
    expect(migrated.question_count).toBe(15);
    expect(migrated.time_limit_min).toBe(45);
    expect(migrated.practice_question_count).toBe(10);
    check.close();

    // идемпотентно
    initDatabase(legacyPath);
  });

  it('creates app_settings on a legacy DB without touching data', () => {
    // имитация БД, созданной до появления app_settings
    const raw = new Database(dbPath);
    raw.exec(`
      CREATE TABLE exam_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        question_count INTEGER NOT NULL,
        time_limit_min INTEGER NOT NULL
      );
      INSERT INTO exam_settings (id, question_count, time_limit_min)
      VALUES (1, 15, 45);
    `);
    raw.close();

    initDatabase(dbPath);

    const check = new Database(dbPath, { readonly: true });
    const tables = check
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='app_settings'",
      )
      .all();
    expect(tables).toHaveLength(1);
    const settings = check
      .prepare('SELECT question_count FROM exam_settings')
      .get() as { question_count: number };
    expect(settings.question_count).toBe(15);
    check.close();

    // идемпотентно
    initDatabase(dbPath);
  });

  it('is idempotent and keeps existing settings', () => {
    initDatabase(dbPath);
    const raw = new Database(dbPath);
    raw.prepare('UPDATE exam_settings SET question_count = 20').run();
    raw.close();
    initDatabase(dbPath);
    const check = new Database(dbPath, { readonly: true });
    const row = check
      .prepare('SELECT question_count FROM exam_settings')
      .get() as {
      question_count: number;
    };
    check.close();
    expect(row.question_count).toBe(20);
  });

  it('enforces unique student ФИО+группа', () => {
    initDatabase(dbPath);
    const raw = new Database(dbPath);
    const insert = raw.prepare(
      `INSERT INTO students (group_name, surname, name, patronymic, password_hash)
       VALUES (?, ?, ?, ?, ?)`,
    );
    insert.run('G1', 'Иванов', 'Иван', 'Иванович', null);
    expect(() =>
      insert.run('G1', 'Иванов', 'Иван', 'Иванович', null),
    ).toThrow();
    // same ФИО, different group -> allowed
    insert.run('G2', 'Иванов', 'Иван', 'Иванович', null);
    raw.close();
  });

  it('adds discipline/note to legacy questions table without data loss', () => {
    // имитация БД, созданной до появления новых колонок
    const raw = new Database(dbPath);
    raw.exec(`
      CREATE TABLE questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        chapter TEXT NOT NULL,
        text TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        option_d TEXT NOT NULL,
        correct_answer INTEGER NOT NULL CHECK (correct_answer BETWEEN 1 AND 4)
      );
      INSERT INTO questions (chapter, text, option_a, option_b, option_c, option_d, correct_answer)
      VALUES ('Г1', 'Старый вопрос?', 'a', 'b', 'c', 'd', 1);
    `);
    raw.close();

    initDatabase(dbPath);

    const check = new Database(dbPath, { readonly: true });
    const cols = (
      check.prepare('PRAGMA table_info(questions)').all() as {
        name: string;
      }[]
    ).map((c) => c.name);
    expect(cols).toEqual(expect.arrayContaining(['discipline', 'note']));
    const row = check.prepare('SELECT * FROM questions').get() as Record<
      string,
      unknown
    >;
    expect(row.text).toBe('Старый вопрос?');
    expect(row.discipline).toBe('');
    expect(row.note).toBe('');
    check.close();

    // повторный запуск идемпотентен
    initDatabase(dbPath);
    const check2 = new Database(dbPath, { readonly: true });
    expect(check2.prepare('SELECT COUNT(*) c FROM questions').get()).toEqual({
      c: 1,
    });
    check2.close();
  });

  it('adds discipline to legacy exam_results without data loss', () => {
    // имитация БД до появления exam_results.discipline
    const raw = new Database(dbPath);
    raw.exec(`
      CREATE TABLE exam_results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL,
        group_name TEXT NOT NULL,
        surname TEXT NOT NULL,
        name TEXT NOT NULL,
        patronymic TEXT NOT NULL,
        score INTEGER NOT NULL,
        grade TEXT,
        status TEXT NOT NULL,
        questions_json TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
      INSERT INTO exam_results
        (student_id, group_name, surname, name, patronymic, score, grade, status, questions_json, created_at)
      VALUES (1, 'G1', 'Иванов', 'Иван', 'Иванович', 80, '4', 'passed', '[]', '2026-01-01T00:00:00Z');
    `);
    raw.close();

    initDatabase(dbPath);

    const check = new Database(dbPath, { readonly: true });
    const cols = (
      check.prepare('PRAGMA table_info(exam_results)').all() as {
        name: string;
      }[]
    ).map((c) => c.name);
    expect(cols).toContain('discipline');
    const row = check.prepare('SELECT * FROM exam_results').get() as Record<
      string,
      unknown
    >;
    expect(row.surname).toBe('Иванов');
    expect(row.discipline).toBe('');
    check.close();

    // идемпотентно
    initDatabase(dbPath);
  });

  it('exam_results references students and stores snapshot ФИО', () => {
    initDatabase(dbPath);
    const raw = new Database(dbPath);
    const cols = raw.prepare('PRAGMA table_info(exam_results)').all() as {
      name: string;
    }[];
    const names = cols.map((c) => c.name);
    for (const c of [
      'student_id',
      'score',
      'grade',
      'status',
      'questions_json',
      'created_at',
      'group_name',
      'surname',
      'name',
      'patronymic',
    ]) {
      expect(names).toContain(c);
    }
    raw.close();
  });
});
