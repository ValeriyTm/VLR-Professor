import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  createDb,
  replaceAllQuestions,
  listQuestions,
  listChapters,
  addStudents,
  listStudents,
  deleteStudent,
  setStudentPasswordHash,
  getExamSettings,
  setExamSettings,
  getGradeThresholds,
  setGradeThresholds,
  insertExamResult,
  listExamResultsByStudent,
  type Db,
} from '../main/db/repo';
import { examResults } from '../main/db/schema';

const q = (
  over: Partial<Parameters<typeof replaceAllQuestions>[1][number]> = {},
) => ({
  chapter: 'Глава 1',
  text: 'Вопрос?',
  optionA: 'A',
  optionB: 'B',
  optionC: 'C',
  optionD: 'D',
  correctAnswer: 2,
  ...over,
});

describe('db repositories', () => {
  let dir: string;
  let dbPath: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-repo-'));
    dbPath = path.join(dir, 'test.db');
    db = createDb(dbPath);
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('replaces all questions atomically and filters by chapter', () => {
    replaceAllQuestions(db, [q({ chapter: 'A' }), q({ chapter: 'B' })]);
    expect(listQuestions(db)).toHaveLength(2);
    expect(listQuestions(db, 'A')).toHaveLength(1);
    expect(listChapters(db)).toEqual(['A', 'B']);
    replaceAllQuestions(db, [q({ chapter: 'C' })]);
    expect(listQuestions(db)).toHaveLength(1);
    expect(listQuestions(db)[0].chapter).toBe('C');
  });

  it('deduplicates students by ФИО+группа', () => {
    const rows = [
      {
        groupName: 'G1',
        surname: 'Иванов',
        name: 'Иван',
        patronymic: 'Иванович',
      },
      {
        groupName: 'G1',
        surname: 'Иванов',
        name: 'Иван',
        patronymic: 'Иванович',
      },
      {
        groupName: 'G2',
        surname: 'Иванов',
        name: 'Иван',
        patronymic: 'Иванович',
      },
    ];
    const res = addStudents(db, rows);
    expect(res).toEqual({ added: 2, duplicates: 1 });
    expect(listStudents(db)).toHaveLength(2);
  });

  it('deletes students and updates password hash', () => {
    addStudents(db, [
      {
        groupName: 'G1',
        surname: 'Петров',
        name: 'Пётр',
        patronymic: 'Петрович',
      },
    ]);
    const s = listStudents(db)[0];
    expect(setStudentPasswordHash(db, s.id, 'salt:hash')).toBe(true);
    expect(listStudents(db)[0].passwordHash).toBe('salt:hash');
    expect(setStudentPasswordHash(db, s.id, null)).toBe(true);
    expect(deleteStudent(db, s.id)).toBe(true);
    expect(listStudents(db)).toHaveLength(0);
  });

  it('validates exam settings ranges', () => {
    expect(getExamSettings(db)?.questionCount).toBe(10);
    setExamSettings(db, { questionCount: 15, timeLimitMin: 45 });
    expect(getExamSettings(db)?.questionCount).toBe(15);
    expect(() =>
      setExamSettings(db, { questionCount: 100, timeLimitMin: 45 }),
    ).toThrow();
    expect(() =>
      setExamSettings(db, { questionCount: 10, timeLimitMin: 5 }),
    ).toThrow();
  });

  it('validates thresholds strictly descending', () => {
    setGradeThresholds(db, {
      grade5Percent: 80,
      grade4Percent: 60,
      grade3Percent: 40,
    });
    expect(getGradeThresholds(db)?.grade5Percent).toBe(80);
    expect(() =>
      setGradeThresholds(db, {
        grade5Percent: 50,
        grade4Percent: 60,
        grade3Percent: 40,
      }),
    ).toThrow();
  });

  it('stores exam result with student snapshot and lists by student', () => {
    addStudents(db, [
      {
        groupName: 'G1',
        surname: 'Сидоров',
        name: 'Сидор',
        patronymic: 'Сидорович',
      },
    ]);
    const s = listStudents(db)[0];
    const id = insertExamResult(db, {
      studentId: s.id,
      score: 80,
      grade: '4',
      status: 'passed',
      questionsJson: '[]',
      createdAt: '2026-12-18T00:00:00Z',
    });
    expect(id).toBeGreaterThan(0);
    const results = listExamResultsByStudent(db, s.id);
    expect(results).toHaveLength(1);
    expect(results[0].surname).toBe('Сидоров');
    expect(results[0].status).toBe('passed');
    // snapshot survives student deletion
    deleteStudent(db, s.id);
    const raw = db.select().from(examResults).all();
    expect(raw[0].surname).toBe('Сидоров');
  });
});
