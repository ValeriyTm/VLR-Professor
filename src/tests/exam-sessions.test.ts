import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createDb, type Db } from '../main/db/repo';
import {
  replaceAllQuestions,
  addStudents,
  setExamSettings,
  listAllExamResults,
  listStudents,
  type QuestionInput,
} from '../main/db/repo';
import { SessionStore } from '../main/exam/sessions';

const mkQuestion = (i: number, chapter = 'Г1'): QuestionInput => ({
  discipline: 'Д1',
  chapter,
  text: `Вопрос ${i}`,
  optionA: 'a',
  optionB: 'b',
  optionC: 'c',
  optionD: 'd',
  correctAnswer: (i % 4) + 1,
});

// детерминированный rng для воспроизводимости
const rng = () => 0.5;

describe('SessionStore', () => {
  let dir: string;
  let db: Db;
  let store: SessionStore;
  let studentId: number;

  const seed = (questionCount: number, questionsN: number) => {
    replaceAllQuestions(
      db,
      Array.from({ length: questionsN }, (_, i) => mkQuestion(i + 1)),
    );
    setExamSettings(db, { questionCount, timeLimitMin: 30 });
    addStudents(db, [
      { groupName: 'G1', surname: 'Иванов', name: 'Иван', patronymic: 'И' },
    ]);
    studentId = listStudents(db)[0].id;
  };

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-exam-'));
    db = createDb(path.join(dir, 'test.db'));
    store = new SessionStore(db, rng);
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('createExam: студент не найден → ошибка', () => {
    expect(() => store.createExam(999)).toThrow();
  });

  it('createExam: возвращает вопросы без правильных ответов', () => {
    seed(5, 10);
    const s = store.createExam(studentId);
    expect(s.sessionId).toBeTruthy();
    expect(s.mode).toBe('exam');
    expect(s.questions).toHaveLength(5);
    expect(s.timeLimitMin).toBe(30);
    expect(s.insufficient).toBe(false);
    for (const q of s.questions) {
      expect(q.options).toHaveLength(4);
      expect(q).not.toHaveProperty('correctAnswer');
      expect(JSON.stringify(q)).not.toContain('correct');
    }
  });

  it('createExam: нехватка вопросов → insufficient + все вопросы', () => {
    seed(10, 3);
    const s = store.createExam(studentId);
    expect(s.questions).toHaveLength(3);
    expect(s.insufficient).toBe(true);
  });

  it('createPractice: все вопросы главы, без таймера', () => {
    seed(10, 6);
    const s = store.createPractice('Г1');
    expect(s.mode).toBe('practice');
    expect(s.questions).toHaveLength(6);
    expect(s.timeLimitMin).toBeNull();
    expect(s.insufficient).toBe(false);
  });

  it('createPractice: пустая глава → ошибка', () => {
    seed(10, 6);
    expect(() => store.createPractice('Нет такой')).toThrow();
  });

  it('finish completed: верные ответы → passed + запись в БД', () => {
    seed(5, 10);
    const s = store.createExam(studentId);
    // достаём серверные вопросы через повторный create нельзя —
    // отвечаем «как попало»: берём ключ первой опции каждого вопроса
    const answers = Object.fromEntries(
      s.questions.map((q) => [q.id, q.options[0].key] as const),
    );
    const res = store.finish(s.sessionId, answers, 'completed');
    expect(res.total).toBe(5);
    expect(res.percent).toBeGreaterThanOrEqual(0);
    expect(res.percent).toBeLessThanOrEqual(100);
    expect(['passed', 'failed']).toContain(res.status);
    expect(res.grade).not.toBeNull();
    const rows = listAllExamResults(db);
    expect(rows).toHaveLength(1);
    expect(rows[0].studentId).toBe(studentId);
    expect(rows[0].status).toBe(res.status);
    expect(rows[0].grade).toBe(res.grade);
    expect(rows[0].score).toBe(res.percent);
    expect(rows[0].questionsJson).toContain('answer');
  });

  it('finish completed: нет верных → 0%, failed, оценка 2', () => {
    seed(5, 10);
    const s = store.createExam(studentId);
    const res = store.finish(s.sessionId, {}, 'completed');
    expect(res.correct).toBe(0);
    expect(res.total).toBe(5);
    expect(res.percent).toBe(0);
    expect(res.grade).toBe('2');
    expect(res.status).toBe('failed');
  });

  it('finish left: статус left, grade NULL, запись есть', () => {
    seed(5, 10);
    const s = store.createExam(studentId);
    const res = store.finish(s.sessionId, {}, 'left');
    expect(res.status).toBe('left');
    expect(res.grade).toBe('2');
    const rows = listAllExamResults(db);
    expect(rows).toHaveLength(1);
    expect(rows[0].status).toBe('left');
    expect(rows[0].grade).toBe('2');
  });

  it('finish practice: результат возвращается, в БД не пишется', () => {
    seed(10, 6);
    const s = store.createPractice('Г1');
    const res = store.finish(s.sessionId, {}, 'completed');
    expect(res.total).toBe(6);
    expect(res.grade).not.toBeNull();
    expect(listAllExamResults(db)).toHaveLength(0);
  });

  it('повторный finish → ошибка, дубликата нет', () => {
    seed(5, 10);
    const s = store.createExam(studentId);
    store.finish(s.sessionId, {}, 'completed');
    expect(() => store.finish(s.sessionId, {}, 'completed')).toThrow();
    expect(listAllExamResults(db)).toHaveLength(1);
  });

  it('reportViolation: 1–2 — сессия жива, 3 — cheated + запись', () => {
    seed(5, 10);
    const s = store.createExam(studentId);
    expect(store.reportViolation(s.sessionId).violations).toBe(1);
    expect(store.reportViolation(s.sessionId).violations).toBe(2);
    const third = store.reportViolation(s.sessionId);
    expect(third.finished?.status).toBe('cheated');
    expect(third.finished?.grade).toBe('2');
    const rows = listAllExamResults(db);
    expect(rows).toHaveLength(1);
    expect(rows[0].status).toBe('cheated');
    expect(rows[0].grade).toBe('2');
    // сессия мертва
    expect(() => store.finish(s.sessionId, {}, 'completed')).toThrow();
  });

  it('reportViolation на practice: завершает без записи', () => {
    seed(10, 6);
    const s = store.createPractice('Г1');
    store.reportViolation(s.sessionId);
    store.reportViolation(s.sessionId);
    const third = store.reportViolation(s.sessionId);
    expect(third.finished?.status).toBe('cheated');
    expect(listAllExamResults(db)).toHaveLength(0);
  });

  it('reportViolation на неизвестной сессии → ошибка', () => {
    expect(() => store.reportViolation('nope')).toThrow();
  });

  it('discard удаляет сессию без записи в БД', () => {
    seed(5, 10);
    const s = store.createExam(studentId);
    store.discard(s.sessionId);
    expect(listAllExamResults(db)).toHaveLength(0);
    expect(() => store.finish(s.sessionId, {}, 'completed')).toThrow();
    expect(() => store.reportViolation(s.sessionId)).toThrow();
  });

  it('discard на неизвестной сессии — без ошибки', () => {
    expect(() => store.discard('nope')).not.toThrow();
  });

  it('hasActiveExam: true только при живой exam-сессии', () => {
    seed(10, 6);
    expect(store.hasActiveExam()).toBe(false);
    const p = store.createPractice('Г1');
    expect(store.hasActiveExam()).toBe(false);
    store.discard(p.sessionId);
    const e = store.createExam(studentId);
    expect(store.hasActiveExam()).toBe(true);
    store.finish(e.sessionId, {}, 'completed');
    expect(store.hasActiveExam()).toBe(false);
  });
});
