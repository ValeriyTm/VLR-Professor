import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  createDb,
  replaceAllQuestions,
  updateQuestion,
  deleteQuestion,
  addQuestions,
  listQuestions,
  listChapters,
  listDisciplines,
  addStudents,
  createStudent,
  updateStudent,
  listGroups,
  listStudents,
  deleteStudent,
  setStudentPasswordHash,
  getExamSettings,
  setExamSettings,
  getAppSetting,
  setAppSetting,
  getUniversityName,
  setUniversityName,
  getGradeThresholds,
  setGradeThresholds,
  insertExamResult,
  listExamResultsByStudent,
  listAllExamResults,
  type Db,
} from '../main/db/repo';
import { examResults } from '../main/db/schema';

const q = (
  over: Partial<Parameters<typeof replaceAllQuestions>[1][number]> = {},
) => ({
  discipline: 'Физика',
  chapter: 'Глава 1',
  text: 'Вопрос?',
  optionA: 'A',
  optionB: 'B',
  optionC: 'C',
  optionD: 'D',
  correctAnswer: 2,
  note: '',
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
    expect(listQuestions(db, { chapter: 'A' })).toHaveLength(1);
    expect(listChapters(db)).toEqual(['A', 'B']);
    replaceAllQuestions(db, [q({ chapter: 'C' })]);
    expect(listQuestions(db)).toHaveLength(1);
    expect(listQuestions(db)[0].chapter).toBe('C');
  });

  it('stores discipline/note and filters+sorts by discipline', () => {
    replaceAllQuestions(db, [
      q({ discipline: 'Биология', chapter: 'Г2', text: 'б1' }),
      q({ discipline: 'Физика', chapter: 'Г2', text: 'ф2' }),
      q({ discipline: 'Физика', chapter: 'Г1', text: 'ф1', note: 'н' }),
      // вопрос без дисциплины (легаси) — не должен попадать в список дисциплин
      q({ discipline: '', chapter: 'Г9', text: 'легаси' }),
    ]);
    const all = listQuestions(db);
    // порядок: discipline asc, chapter asc, id asc
    // (пустая дисциплина легаси-записи сортируется первой)
    expect(all.map((r) => `${r.discipline}|${r.chapter}`)).toEqual([
      '|Г9',
      'Биология|Г2',
      'Физика|Г1',
      'Физика|Г2',
    ]);
    expect(all[2].note).toBe('н');

    expect(listQuestions(db, { discipline: 'Физика' })).toHaveLength(2);
    expect(
      listQuestions(db, { discipline: 'Физика', chapter: 'Г1' }),
    ).toHaveLength(1);
    expect(listQuestions(db, { discipline: 'Химия' })).toHaveLength(0);

    // список глав сужается выбранной дисциплиной
    expect(listChapters(db, 'Физика')).toEqual(['Г1', 'Г2']);
    expect(listChapters(db, 'Биология')).toEqual(['Г2']);
    expect(listChapters(db)).toEqual(['Г1', 'Г2', 'Г9']);

    expect(listDisciplines(db)).toEqual(['Биология', 'Физика']);
  });

  it('updates and deletes a single question', () => {
    replaceAllQuestions(db, [q({ text: 'Старый' }), q({ text: 'Другой' })]);
    const target = listQuestions(db).find((r) => r.text === 'Старый')!;
    const other = listQuestions(db).find((r) => r.text === 'Другой')!;

    expect(
      updateQuestion(db, target.id, {
        ...q({ text: 'Новый', note: 'прим.', image: 'p.png' }),
      }),
    ).toBe(true);
    const updated = listQuestions(db).find((r) => r.id === target.id)!;
    expect(updated.text).toBe('Новый');
    expect(updated.note).toBe('прим.');
    expect(updated.image).toBe('p.png');
    // соседняя запись не тронута
    expect(listQuestions(db).find((r) => r.id === other.id)!.text).toBe(
      'Другой',
    );

    expect(updateQuestion(db, 9999, q())).toBe(false);
    expect(deleteQuestion(db, target.id)).toBe(true);
    expect(listQuestions(db)).toHaveLength(1);
    expect(deleteQuestion(db, 9999)).toBe(false);
  });

  it('rejects invalid question input on update/create', () => {
    replaceAllQuestions(db, [q()]);
    const target = listQuestions(db)[0];
    expect(() =>
      updateQuestion(db, target.id, { ...q(), text: '' }),
    ).toThrow();
    expect(() =>
      addQuestions(db, [{ ...q(), correctAnswer: 9 }]),
    ).toThrow();
  });

  it('adds questions with dedupe against bank and within batch', () => {
    replaceAllQuestions(db, [
      q({ discipline: 'Физика', chapter: 'Г1', text: 'Вопрос 1' }),
    ]);
    const res = addQuestions(
      db,
      [
        // дубликат существующего (регистр/пробелы не важны)
        q({
          discipline: '  физика ',
          chapter: 'г1',
          text: '  вопрос 1 ',
        }),
        // новый вопрос
        q({ discipline: 'Физика', chapter: 'Г1', text: 'Вопрос 2' }),
        // дубликат внутри порции
        q({ discipline: 'Физика', chapter: 'Г1', text: 'Вопрос 2' }),
        // тот же текст, но другая глава — не дубликат
        q({ discipline: 'Физика', chapter: 'Г2', text: 'Вопрос 2' }),
      ],
      { dedupe: true },
    );
    expect(res.added).toBe(2);
    expect(res.duplicates).toBe(2);
    // индексы дубликатов: 0 — совпадение с банком, 2 — дубль внутри порции
    expect(res.duplicateIndexes).toEqual([0, 2]);
    expect(listQuestions(db)).toHaveLength(3);
  });

  it('adds questions without dedupe when option is off', () => {
    replaceAllQuestions(db, [q({ text: 'Один' })]);
    const res = addQuestions(db, [q({ text: 'Один' })]);
    expect(res.added).toBe(1);
    expect(res.duplicates).toBe(0);
    expect(res.duplicateIndexes).toEqual([]);
    expect(listQuestions(db)).toHaveLength(2);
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

  it('creates and updates a student with duplicate control', () => {
    const input = {
      groupName: 'ИВТ-101',
      surname: 'Смирнов',
      name: 'Семён',
      patronymic: 'Семёнович',
    };
    const id = createStudent(db, input);
    expect(id).not.toBeNull();

    // дубликат ФИО+группа — null
    expect(createStudent(db, input)).toBeNull();
    // та же ФИО, другая группа — ок
    expect(createStudent(db, { ...input, groupName: 'ИВТ-102' })).not.toBeNull();

    // update: смена группы на чужую — duplicate
    expect(listStudents(db).some((s) => s.groupName === 'ИВТ-102')).toBe(
      true,
    );
    expect(updateStudent(db, id!, { ...input, groupName: 'ИВТ-102' })).toBe(
      'duplicate',
    );
    // обновление без смены ключевых полей — ok, пароль сохраняется
    setStudentPasswordHash(db, id!, 'salt:hash');
    expect(
      updateStudent(db, id!, { ...input, name: 'Семён Updated' }),
    ).toBe('ok');
    const row = listStudents(db).find((s) => s.id === id)!;
    expect(row.name).toBe('Семён Updated');
    expect(row.passwordHash).toBe('salt:hash');
    // несуществующий id
    expect(updateStudent(db, 9999, input)).toBe('not_found');
  });

  it('lists unique non-empty groups sorted', () => {
    addStudents(db, [
      { groupName: 'Б-21', surname: 'А', name: 'А', patronymic: 'А' },
      { groupName: 'А-11', surname: 'Б', name: 'Б', patronymic: 'Б' },
      { groupName: 'Б-21', surname: 'В', name: 'В', patronymic: 'В' },
    ]);
    expect(listGroups(db)).toEqual(['А-11', 'Б-21']);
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
    expect(getExamSettings(db)?.practiceQuestionCount).toBe(10);
    setExamSettings(db, {
      questionCount: 15,
      timeLimitMin: 45,
      practiceQuestionCount: 8,
    });
    expect(getExamSettings(db)?.questionCount).toBe(15);
    expect(getExamSettings(db)?.practiceQuestionCount).toBe(8);
    expect(() =>
      setExamSettings(db, {
        questionCount: 100,
        timeLimitMin: 45,
        practiceQuestionCount: 10,
      }),
    ).toThrow();
    expect(() =>
      setExamSettings(db, {
        questionCount: 10,
        timeLimitMin: 5,
        practiceQuestionCount: 10,
      }),
    ).toThrow();
    expect(() =>
      setExamSettings(db, {
        questionCount: 10,
        timeLimitMin: 30,
        practiceQuestionCount: 0,
      }),
    ).toThrow();
    expect(() =>
      setExamSettings(db, {
        questionCount: 10,
        timeLimitMin: 30,
        practiceQuestionCount: 31,
      }),
    ).toThrow();
  });

  it('stores and reads university name via app_settings', () => {
    expect(getUniversityName(db)).toBe('');
    expect(setUniversityName(db, 'МГУ')).toBe('МГУ');
    expect(getUniversityName(db)).toBe('МГУ');
    expect(setUniversityName(db, '')).toBe('');
    expect(getUniversityName(db)).toBe('');
    expect(() => setUniversityName(db, 'x'.repeat(201))).toThrow();
    expect(() => setUniversityName(db, 42)).toThrow();
    // generic key-value API
    setAppSetting(db, 'other_key', 'v1');
    expect(getAppSetting(db, 'other_key')).toBe('v1');
    expect(getAppSetting(db, 'missing')).toBe('');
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
      discipline: 'Физика',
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
    expect(results[0].discipline).toBe('Физика');
    expect(listAllExamResults(db)[0].discipline).toBe('Физика');
    // snapshot survives student deletion
    deleteStudent(db, s.id);
    const raw = db.select().from(examResults).all();
    expect(raw[0].surname).toBe('Сидоров');
  });

  it('defaults exam result discipline to empty string', () => {
    addStudents(db, [
      {
        groupName: 'G1',
        surname: 'Козлов',
        name: 'Козьма',
        patronymic: 'Козьмич',
      },
    ]);
    const s = listStudents(db)[0];
    // discipline не передаётся — zod-дефолт ''
    insertExamResult(db, {
      studentId: s.id,
      score: 50,
      grade: '3',
      status: 'failed',
      questionsJson: '[]',
      createdAt: '2026-12-20T00:00:00Z',
    });
    expect(listAllExamResults(db)[0].discipline).toBe('');
  });
});
