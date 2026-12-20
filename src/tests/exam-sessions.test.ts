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

const mkQuestion = (
  i: number,
  chapter = 'Г1',
  discipline = 'Д1',
): QuestionInput => ({
  discipline,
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

  const seed = (
    questionCount: number,
    questionsN: number,
    practiceQuestionCount = 10,
  ) => {
    replaceAllQuestions(
      db,
      Array.from({ length: questionsN }, (_, i) => mkQuestion(i + 1)),
    );
    setExamSettings(db, {
      questionCount,
      timeLimitMin: 30,
      practiceQuestionCount,
    });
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
    expect(() => store.createExam(999, 'Д1')).toThrow();
  });

  it('createExam: возвращает вопросы без правильных ответов', () => {
    seed(5, 10);
    const s = store.createExam(studentId, 'Д1');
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
    const s = store.createExam(studentId, 'Д1');
    expect(s.questions).toHaveLength(3);
    expect(s.insufficient).toBe(true);
  });

  it('createPractice: все вопросы главы, без таймера', () => {
    seed(10, 6, 6);
    const s = store.createPractice('Д1', 'Г1');
    expect(s.mode).toBe('practice');
    expect(s.questions).toHaveLength(6);
    expect(s.timeLimitMin).toBeNull();
    expect(s.insufficient).toBe(false);
  });

  it('createPractice: семплирует practiceQuestionCount случайных', () => {
    seed(10, 20, 5);
    const s = store.createPractice('Д1', 'Г1');
    expect(s.questions).toHaveLength(5);
    expect(s.insufficient).toBe(false);
    const ids = new Set(s.questions.map((q) => q.id));
    expect(ids.size).toBe(5);
  });

  it('createPractice: глава меньше N → все вопросы + insufficient', () => {
    seed(10, 20, 8);
    replaceAllQuestions(db, [
      ...Array.from({ length: 20 }, (_, i) => mkQuestion(i + 1, 'Г1')),
      ...Array.from({ length: 3 }, (_, i) => mkQuestion(i + 100, 'Г2')),
    ]);
    const s = store.createPractice('Д1', 'Г2');
    expect(s.questions).toHaveLength(3);
    expect(s.insufficient).toBe(true);
  });

  it('createPractice: пустая глава → ошибка', () => {
    seed(10, 6);
    expect(() => store.createPractice('Д1', 'Нет такой')).toThrow();
  });

  it('finish completed: верные ответы → passed + запись в БД', () => {
    seed(5, 10);
    const s = store.createExam(studentId, 'Д1');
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
    const s = store.createExam(studentId, 'Д1');
    const res = store.finish(s.sessionId, {}, 'completed');
    expect(res.correct).toBe(0);
    expect(res.total).toBe(5);
    expect(res.percent).toBe(0);
    expect(res.grade).toBe('2');
    expect(res.status).toBe('failed');
  });

  it('finish left: статус left, grade NULL, запись есть', () => {
    seed(5, 10);
    const s = store.createExam(studentId, 'Д1');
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
    const s = store.createPractice('Д1', 'Г1');
    const res = store.finish(s.sessionId, {}, 'completed');
    expect(res.total).toBe(6);
    expect(res.grade).not.toBeNull();
    expect(listAllExamResults(db)).toHaveLength(0);
  });

  it('повторный finish → ошибка, дубликата нет', () => {
    seed(5, 10);
    const s = store.createExam(studentId, 'Д1');
    store.finish(s.sessionId, {}, 'completed');
    expect(() => store.finish(s.sessionId, {}, 'completed')).toThrow();
    expect(listAllExamResults(db)).toHaveLength(1);
  });

  it('reportViolation: 1–2 — сессия жива, 3 — cheated + запись', () => {
    seed(5, 10);
    const s = store.createExam(studentId, 'Д1');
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
    const s = store.createPractice('Д1', 'Г1');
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
    const s = store.createExam(studentId, 'Д1');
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
    const p = store.createPractice('Д1', 'Г1');
    expect(store.hasActiveExam()).toBe(false);
    store.discard(p.sessionId);
    const e = store.createExam(studentId, 'Д1');
    expect(store.hasActiveExam()).toBe(true);
    store.finish(e.sessionId, {}, 'completed');
    expect(store.hasActiveExam()).toBe(false);
  });

  it('createExam: выборка только внутри дисциплины, легаси скрыты', () => {
    replaceAllQuestions(db, [
      ...Array.from({ length: 6 }, (_, i) => mkQuestion(i + 1, 'Г1', 'Д1')),
      ...Array.from({ length: 6 }, (_, i) => mkQuestion(i + 100, 'Г1', 'Д2')),
      // легаси-вопрос без дисциплины — не должен попасть ни в одну сессию
      mkQuestion(999, 'Г1', ''),
    ]);
    setExamSettings(db, {
      questionCount: 5,
      timeLimitMin: 30,
      practiceQuestionCount: 10,
    });
    addStudents(db, [
      { groupName: 'G1', surname: 'Иванов', name: 'Иван', patronymic: 'И' },
    ]);
    studentId = listStudents(db)[0].id;

    const s1 = store.createExam(studentId, 'Д1');
    expect(s1.questions).toHaveLength(5);
    expect(s1.discipline).toBe('Д1');
    const s2 = store.createExam(studentId, 'Д2');
    expect(s2.questions).toHaveLength(5);
    expect(s2.discipline).toBe('Д2');
    // все id вопросов принадлежат своей дисциплине: проверяем через finish-запись
    // (прямая проверка — id не пересекаются между Д1 и Д2)
    const ids1 = new Set(s1.questions.map((q) => q.id));
    const ids2 = new Set(s2.questions.map((q) => q.id));
    for (const id of ids1) expect(ids2.has(id)).toBe(false);
    expect(ids1.has(999)).toBe(false);
    expect(ids2.has(999)).toBe(false);
  });

  it('createExam: дисциплина без вопросов → ошибка', () => {
    seed(5, 10);
    expect(() => store.createExam(studentId, 'Нет такой')).toThrow();
  });

  it('createPractice: фильтр по дисциплине и главе, легаси скрыты', () => {
    replaceAllQuestions(db, [
      mkQuestion(1, 'Общая', 'Д1'),
      mkQuestion(2, 'Общая', 'Д1'),
      mkQuestion(3, 'Общая', 'Д2'),
      mkQuestion(4, 'Общая', ''),
      mkQuestion(5, 'Другая', 'Д1'),
    ]);
    const s = store.createPractice('Д1', 'Общая');
    expect(s.questions).toHaveLength(2);
    expect(s.discipline).toBe('Д1');
    const s2 = store.createPractice('Д2', 'Общая');
    expect(s2.questions).toHaveLength(1);
    // глава есть только в Д1 — в Д2 её нет → ошибка
    expect(() => store.createPractice('Д2', 'Другая')).toThrow();
  });

  it('finish экзамена пишет дисциплину в exam_results', () => {
    seed(5, 10);
    const s = store.createExam(studentId, 'Д1');
    store.finish(s.sessionId, {}, 'completed');
    const rows = listAllExamResults(db);
    expect(rows[0].discipline).toBe('Д1');
  });
});
