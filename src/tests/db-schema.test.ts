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
