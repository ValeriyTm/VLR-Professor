import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { registerIpcHandlers } from '../main/ipc';
import type { IpcMainLike } from '../main/ipc/ipc-types';
import { createDb, type Db } from '../main/db/repo';
import { MASTER_PASSWORD } from '../main/auth/passwords';

function createFakeIpc() {
  const handlers = new Map<string, (e: unknown, ...a: unknown[]) => unknown>();
  const ipc: IpcMainLike = {
    handle(channel, listener) {
      handlers.set(channel, listener);
    },
  };
  return { ipc, handlers };
}

describe('registerIpcHandlers', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-ipc-'));
    db = createDb(path.join(dir, 'test.db'));
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  function setup() {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    return handlers;
  }

  it('registers ping handler', async () => {
    const handlers = setup();
    const ping = handlers.get('ping');
    expect(ping).toBeDefined();
    await expect(Promise.resolve(ping!(null))).resolves.toBe('pong');
  });

  it('registers all db and auth channels', () => {
    const handlers = setup();
    for (const ch of [
      'db:questions:replaceAll',
      'db:questions:list',
      'db:questions:chapters',
      'db:questions:disciplines',
      'db:students:add',
      'db:students:list',
      'db:students:get',
      'db:students:delete',
      'db:students:setPasswordHash',
      'db:settings:getExam',
      'db:settings:setExam',
      'db:settings:getThresholds',
      'db:settings:setThresholds',
      'db:results:add',
      'db:results:listByStudent',
      'db:results:listAll',
      'auth:verifyTeacherPassword',
      'auth:changeTeacherPassword',
      'files:pickXlsx',
      'files:pickDirectory',
      'files:saveXlsx',
      'questions:importFile',
      'questions:downloadTemplate',
      'students:importFile',
      'students:downloadTemplate',
      'results:exportXlsx',
      'results:importXlsx',
      'auth:setStudentPassword',
      'auth:verifyStudentPassword',
      'auth:resetStudentPassword',
      'exam:create',
      'exam:createPractice',
      'exam:finish',
      'exam:reportViolation',
      'exam:discard',
      'window:minimize',
      'window:toggleMaximize',
      'window:close',
      'window:reload',
      'window:toggleFullscreen',
      'app:info',
    ]) {
      expect(handlers.has(ch), `missing channel ${ch}`).toBe(true);
    }
  });

  it('db:settings:setExam round-trip с practiceQuestionCount', async () => {
    const handlers = setup();
    const get = handlers.get('db:settings:getExam')!;
    const set = handlers.get('db:settings:setExam')!;
    const before = (await Promise.resolve(get(null))) as {
      questionCount: number;
      timeLimitMin: number;
      practiceQuestionCount: number;
    };
    expect(before.practiceQuestionCount).toBe(10);
    const saved = (await Promise.resolve(
      set(null, {
        questionCount: 12,
        timeLimitMin: 40,
        practiceQuestionCount: 7,
      }),
    )) as { practiceQuestionCount: number };
    expect(saved.practiceQuestionCount).toBe(7);
    const after = (await Promise.resolve(get(null))) as {
      questionCount: number;
      practiceQuestionCount: number;
    };
    expect(after.questionCount).toBe(12);
    expect(after.practiceQuestionCount).toBe(7);
    // невалидные значения отклоняются
    expect(() =>
      set(null, {
        questionCount: 10,
        timeLimitMin: 30,
        practiceQuestionCount: 0,
      }),
    ).toThrow();
    expect(() =>
      set(null, {
        questionCount: 10,
        timeLimitMin: 30,
        practiceQuestionCount: 31,
      }),
    ).toThrow();
  });

  it('auth:verifyTeacherPassword works through handler', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: { TEACHER_PASSWORD: 't1' },
    });
    const verify = handlers.get('auth:verifyTeacherPassword')!;
    expect(await Promise.resolve(verify(null, 't1'))).toBe(true);
    expect(await Promise.resolve(verify(null, MASTER_PASSWORD))).toBe(true);
    expect(await Promise.resolve(verify(null, 'bad'))).toBe(false);
  });

  it('auth:changeTeacherPassword через handler', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: { TEACHER_PASSWORD: 't1' },
    });
    const change = handlers.get('auth:changeTeacherPassword')!;
    const res = await Promise.resolve(
      change(null, { current: 't1', next: 'newpass1' }),
    );
    expect(res).toEqual({ ok: true });
    const verify = handlers.get('auth:verifyTeacherPassword')!;
    expect(await Promise.resolve(verify(null, 'newpass1'))).toBe(true);
    expect(await Promise.resolve(verify(null, 't1'))).toBe(false);
    // master как текущий — отказ
    const res2 = await Promise.resolve(
      change(null, { current: MASTER_PASSWORD, next: 'other123' }),
    );
    expect(res2).toEqual({ ok: false, reason: 'wrong_current' });
  });

  it('auth:teacherPasswordState → unset при пустом хэше, set после установки', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const state = handlers.get('auth:teacherPasswordState')!;
    expect(await Promise.resolve(state(null))).toBe('unset');

    const setInitial = handlers.get('auth:setInitialTeacherPassword')!;
    const res = await Promise.resolve(
      setInitial(null, { password: 'newpass1' }),
    );
    expect(res).toMatchObject({ status: 'ok' });
    expect(await Promise.resolve(state(null))).toBe('set');
  });

  it('auth:setInitialTeacherPassword отклоняет невалидную длину', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const setInitial = handlers.get('auth:setInitialTeacherPassword')!;
    expect(await Promise.resolve(setInitial(null, { password: 'ab' }))).toEqual(
      { status: 'invalid' },
    );
    expect(
      await Promise.resolve(setInitial(null, { password: 'x'.repeat(21) })),
    ).toEqual({ status: 'invalid' });
    const state = handlers.get('auth:teacherPasswordState')!;
    expect(await Promise.resolve(state(null))).toBe('unset');
  });

  it('files/questions каналы с замоканными диалогами', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: {},
      files: {
        pickXlsx: async () => '/tmp/file.xlsx',
        pickDirectory: async () => '/tmp/imgdir',
        pickImage: async () => '/tmp/pic/pic.png',
        saveXlsx: async () => '/tmp/out.xlsx',
      },
    });
    expect(await Promise.resolve(handlers.get('files:pickXlsx')!(null))).toBe(
      '/tmp/file.xlsx',
    );
    expect(
      await Promise.resolve(handlers.get('files:pickDirectory')!(null)),
    ).toBe('/tmp/imgdir');
    expect(
      await Promise.resolve(handlers.get('files:saveXlsx')!(null, 'tpl.xlsx')),
    ).toBe('/tmp/out.xlsx');
    // без files deps — null
    const { ipc: ipc2, handlers: h2 } = createFakeIpc();
    registerIpcHandlers(ipc2, { db, env: {} });
    expect(await Promise.resolve(h2.get('files:pickXlsx')!(null))).toBeNull();
  });

  it('questions:importFile на реальном xlsx', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const writeXlsxFile = (await import('write-excel-file/node')).default;
    const { QUESTIONS_HEADER } = await import('../main/xlsx/questions');
    const file = path.join(dir, 'q.xlsx');
    await writeXlsxFile([
      [...QUESTIONS_HEADER],
      ['Физика', 'Г1', 'Вопрос?', 'a', 'b', 'c', 'd', 1, ''],
    ]).toFile(file);
    const res = (await Promise.resolve(
      handlers.get('questions:importFile')!(null, file),
    )) as { loaded: number };
    expect(res.loaded).toBe(1);
  });

  it('students:importFile добавляет и считает дубликаты', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const writeXlsxFile = (await import('write-excel-file/node')).default;
    const { STUDENTS_HEADER } = await import('../main/xlsx/students');
    const file = path.join(dir, 's.xlsx');
    await writeXlsxFile([
      [...STUDENTS_HEADER],
      ['Г1', 'Иванов', 'Иван', 'Иванович'],
    ]).toFile(file);
    const res = (await Promise.resolve(
      handlers.get('students:importFile')!(null, file),
    )) as { added: number; duplicates: number };
    expect(res.added).toBe(1);
    // повтор — дубликат
    const res2 = (await Promise.resolve(
      handlers.get('students:importFile')!(null, file),
    )) as { added: number; duplicates: number };
    expect(res2.duplicates).toBe(1);
  });

  it('results:exportXlsx создаёт файл с колонками exam_results', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { readSheet } = await import('read-excel-file/node');
    const file = path.join(dir, 'stats.xlsx');
    await Promise.resolve(handlers.get('results:exportXlsx')!(null, file));
    const sheet = await readSheet(file);
    expect(sheet[0].map(String)).toEqual([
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
    ]);
    expect(sheet).toHaveLength(1); // только заголовок — результатов нет
  });

  it('results:exportXlsx форматирует статус, дату и вопросы', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { replaceAllQuestions, addStudents, listStudents, insertExamResult } =
      await import('../main/db/repo');
    const { readSheet } = await import('read-excel-file/node');
    replaceAllQuestions(db, [
      {
        discipline: 'Д1',
        chapter: 'Г1',
        text: 'Q',
        optionA: 'a',
        optionB: 'b',
        optionC: 'c',
        optionD: 'd',
        correctAnswer: 1,
        note: '',
      },
    ]);
    addStudents(db, [
      { groupName: 'G', surname: 'S', name: 'N', patronymic: 'P' },
    ]);
    const studentId = listStudents(db)[0].id;
    insertExamResult(db, {
      studentId,
      discipline: 'Д1',
      score: 50,
      grade: '3',
      status: 'passed',
      questionsJson: JSON.stringify({
        questions: [
          {
            id: 1,
            chapter: 'Г1',
            text: 'Вопрос один?',
            options: [
              { key: 'A', text: 'a', correct: true },
              { key: 'B', text: 'b', correct: false },
            ],
            answer: 'B',
          },
        ],
      }),
      createdAt: '2026-12-18T22:35:00.000Z',
    });
    const file = path.join(dir, 'stats2.xlsx');
    await Promise.resolve(handlers.get('results:exportXlsx')!(null, file));
    const sheet = await readSheet(file);
    const row = sheet[1].map(String);
    // статус по-русски
    expect(row[9]).toBe('сдан');
    // дата в формате дд.мм.гггг чч:мм
    expect(row[12]).toMatch(/^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}$/);
    // вопросы человекочитаемы
    expect(row[10]).toContain('Вопрос один?');
    expect(row[10]).toContain('A: a ✓');
    expect(row[10]).toContain('Ответ студента: B');
    expect(row[10]).not.toContain('{"questions"');
    // техническая колонка содержит сырой questions_json
    expect(row[11]).toContain('{"questions"');
    expect(row[11]).toContain('Вопрос один?');
  });

  it('results:importXlsx сливает выгрузку с дедупликацией', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { addStudents, listStudents, insertExamResult } =
      await import('../main/db/repo');
    const { listAllExamResults } = await import('../main/db/repo');
    const writeXlsxFile = (await import('write-excel-file/node')).default;

    addStudents(db, [
      { groupName: 'G', surname: 'S', name: 'N', patronymic: 'P' },
    ]);
    const studentId = listStudents(db)[0].id;
    const qjson = JSON.stringify({ questions: [] });
    insertExamResult(db, {
      studentId,
      discipline: 'Д1',
      score: 80,
      grade: '4',
      status: 'passed',
      questionsJson: qjson,
      // локальное время — как при парсинге даты из файла
      createdAt: new Date(2026, 11, 18, 22, 35).toISOString(),
    });

    // файл: 1 дубликат существующей записи + 1 новая + 1 битая строка
    const file = path.join(dir, 'incoming.xlsx');
    await writeXlsxFile([
      [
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
      ],
      [
        99,
        0,
        'G',
        'Д1',
        'S',
        'N',
        'P',
        80,
        '4',
        'сдан',
        'текст',
        qjson,
        '18.12.2026 22:35',
      ],
      [
        100,
        0,
        'G',
        'Д1',
        'S',
        'N',
        'P',
        50,
        '3',
        'не сдан',
        'текст2',
        qjson,
        '19.12.2026 10:00',
      ],
      [99, 0, 'G', '', '', '', '', 10, '', 'сдан', '', '', '19.12.2026 10:00'],
    ]).toFile(file);

    const res = (await Promise.resolve(
      handlers.get('results:importXlsx')!(null, file),
    )) as { added: number; duplicates: number; skipped: number };
    expect(res.added).toBe(1);
    expect(res.duplicates).toBe(1);
    expect(res.skipped).toBe(1);
    expect(listAllExamResults(db)).toHaveLength(2);

    // повторный импорт — всё дубликаты
    const res2 = (await Promise.resolve(
      handlers.get('results:importXlsx')!(null, file),
    )) as { added: number; duplicates: number };
    expect(res2.added).toBe(0);
    expect(res2.duplicates).toBe(2);
  });

  it('results:importXlsx файл старого формата без JSON-колонки', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { listAllExamResults } = await import('../main/db/repo');
    const writeXlsxFile = (await import('write-excel-file/node')).default;

    const file = path.join(dir, 'old.xlsx');
    await writeXlsxFile([
      [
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
        'Дата',
      ],
      [
        1,
        0,
        'G',
        'Д2',
        'Иванов',
        'Иван',
        'Иванович',
        90,
        '5',
        'сдан',
        '1. Вопрос? A: a ✓',
        '20.12.2026 09:15',
      ],
    ]).toFile(file);

    const res = (await Promise.resolve(
      handlers.get('results:importXlsx')!(null, file),
    )) as { added: number; duplicates: number };
    expect(res.added).toBe(1);
    const rows = listAllExamResults(db);
    expect(rows[0].studentId).toBe(0);
    expect(rows[0].questionsJson).toBe('1. Вопрос? A: a ✓');
    expect(rows[0].grade).toBe('5');
  });

  it('results:importXlsx невалидный файл → ошибка, БД не меняется', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { listAllExamResults } = await import('../main/db/repo');
    const writeXlsxFile = (await import('write-excel-file/node')).default;

    const file = path.join(dir, 'bad.xlsx');
    await writeXlsxFile([
      ['а', 'б'],
      ['в', 'г'],
    ]).toFile(file);

    await expect(
      Promise.resolve(handlers.get('results:importXlsx')!(null, file)),
    ).rejects.toThrow();
    expect(listAllExamResults(db)).toHaveLength(0);
  });

  it('auth:setStudentPassword + verifyStudentPassword round-trip', async () => {
    const handlers = setup();
    // add a student via handler
    const add = handlers.get('db:students:add')!;
    await add(null, [
      { groupName: 'G', surname: 'S', name: 'N', patronymic: 'P' },
    ]);
    const list = handlers.get('db:students:list')!;
    const students = (await Promise.resolve(list(null))) as { id: number }[];
    const id = students[0].id;

    const setPw = handlers.get('auth:setStudentPassword')!;
    // too short -> false
    expect(
      await Promise.resolve(setPw(null, { studentId: id, password: 'ab' })),
    ).toBe(false);
    expect(
      await Promise.resolve(setPw(null, { studentId: id, password: 'abc' })),
    ).toBe(true);

    const verify = handlers.get('auth:verifyStudentPassword')!;
    expect(
      await Promise.resolve(verify(null, { studentId: id, password: 'abc' })),
    ).toBe('ok');
    expect(
      await Promise.resolve(verify(null, { studentId: id, password: 'xxx' })),
    ).toBe('wrong');

    const reset = handlers.get('auth:resetStudentPassword')!;
    await reset(null, id);
    expect(
      await Promise.resolve(verify(null, { studentId: id, password: 'abc' })),
    ).toBe('no_password');
  });

  it('exam: create → finish сквозной сценарий с записью в БД', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { replaceAllQuestions, addStudents, setExamSettings } =
      await import('../main/db/repo');
    const { listAllExamResults, listStudents } =
      await import('../main/db/repo');
    replaceAllQuestions(
      db,
      Array.from({ length: 10 }, (_, i) => ({
        discipline: 'Д1',
        chapter: 'Г1',
        text: `Q${i}`,
        optionA: 'a',
        optionB: 'b',
        optionC: 'c',
        optionD: 'd',
        correctAnswer: 1,
        note: '',
      })),
    );
    setExamSettings(db, {
      questionCount: 5,
      timeLimitMin: 30,
      practiceQuestionCount: 10,
    });
    addStudents(db, [
      { groupName: 'G', surname: 'S', name: 'N', patronymic: 'P' },
    ]);
    const studentId = listStudents(db)[0].id;

    const create = handlers.get('exam:create')!;
    const session = (await Promise.resolve(
      create(null, { studentId, discipline: 'Д1' }),
    )) as {
      sessionId: string;
      questions: { id: number; options: { key: string }[] }[];
      timeLimitMin: number;
      insufficient: boolean;
    };
    expect(session.questions).toHaveLength(5);
    expect(session.timeLimitMin).toBe(30);
    expect(session.insufficient).toBe(false);
    // в публичных вопросах нет правильных ответов
    expect(JSON.stringify(session.questions)).not.toContain('correct');

    const answers = Object.fromEntries(
      session.questions.map((q) => [String(q.id), q.options[0].key]),
    );
    const finish = handlers.get('exam:finish')!;
    const res = (await Promise.resolve(
      finish(null, {
        sessionId: session.sessionId,
        answers,
        reason: 'completed',
      }),
    )) as { total: number; status: string };
    expect(res.total).toBe(5);
    expect(['passed', 'failed']).toContain(res.status);
    expect(listAllExamResults(db)).toHaveLength(1);

    // повторный finish — ошибка
    await expect(
      Promise.resolve().then(() =>
        finish(null, {
          sessionId: session.sessionId,
          answers,
          reason: 'completed',
        }),
      ),
    ).rejects.toThrow();
  });

  it('exam:reportViolation 3 раза завершает сессию cheated', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { replaceAllQuestions, addStudents } =
      await import('../main/db/repo');
    const { listStudents, listAllExamResults } =
      await import('../main/db/repo');
    replaceAllQuestions(
      db,
      Array.from({ length: 10 }, (_, i) => ({
        discipline: 'Д1',
        chapter: 'Г1',
        text: `Q${i}`,
        optionA: 'a',
        optionB: 'b',
        optionC: 'c',
        optionD: 'd',
        correctAnswer: 1,
        note: '',
      })),
    );
    addStudents(db, [
      { groupName: 'G', surname: 'S', name: 'N', patronymic: 'P' },
    ]);
    const studentId = listStudents(db)[0].id;

    const create = handlers.get('exam:create')!;
    const session = (await Promise.resolve(
      create(null, { studentId, discipline: 'Д1' }),
    )) as {
      sessionId: string;
    };
    const violation = handlers.get('exam:reportViolation')!;
    await Promise.resolve(violation(null, { sessionId: session.sessionId }));
    await Promise.resolve(violation(null, { sessionId: session.sessionId }));
    const third = (await Promise.resolve(
      violation(null, { sessionId: session.sessionId }),
    )) as { finished?: { status: string } };
    expect(third.finished?.status).toBe('cheated');
    expect(listAllExamResults(db)[0].status).toBe('cheated');
  });

  it('exam:createPractice и валидация входа', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { replaceAllQuestions } = await import('../main/db/repo');
    replaceAllQuestions(db, [
      {
        discipline: 'Д1',
        chapter: 'Глава X',
        text: 'Q',
        optionA: 'a',
        optionB: 'b',
        optionC: 'c',
        optionD: 'd',
        correctAnswer: 2,
        note: '',
      },
    ]);
    const createP = handlers.get('exam:createPractice')!;
    const s = (await Promise.resolve(
      createP(null, { discipline: 'Д1', chapter: 'Глава X' }),
    )) as { questions: unknown[]; timeLimitMin: number | null };
    expect(s.questions).toHaveLength(1);
    expect(s.timeLimitMin).toBeNull();
    // невалидный payload → ошибка zod
    await expect(
      Promise.resolve().then(() =>
        createP(null, { discipline: '', chapter: '' }),
      ),
    ).rejects.toThrow();
  });

  it('exam:discard удаляет сессию без записи', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    const { replaceAllQuestions, addStudents, listStudents } =
      await import('../main/db/repo');
    const { listAllExamResults } = await import('../main/db/repo');
    replaceAllQuestions(
      db,
      Array.from({ length: 10 }, (_, i) => ({
        discipline: 'Д1',
        chapter: 'Г1',
        text: `Q${i}`,
        optionA: 'a',
        optionB: 'b',
        optionC: 'c',
        optionD: 'd',
        correctAnswer: 1,
        note: '',
      })),
    );
    addStudents(db, [
      { groupName: 'G', surname: 'S', name: 'N', patronymic: 'P' },
    ]);
    const studentId = listStudents(db)[0].id;
    const create = handlers.get('exam:create')!;
    const session = (await Promise.resolve(
      create(null, { studentId, discipline: 'Д1' }),
    )) as {
      sessionId: string;
    };
    const discard = handlers.get('exam:discard')!;
    await Promise.resolve(discard(null, { sessionId: session.sessionId }));
    expect(listAllExamResults(db)).toHaveLength(0);
    const finish = handlers.get('exam:finish')!;
    await expect(
      Promise.resolve().then(() =>
        finish(null, {
          sessionId: session.sessionId,
          answers: {},
          reason: 'completed',
        }),
      ),
    ).rejects.toThrow();
  });
});

describe('window controls IPC', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-win-'));
    db = createDb(path.join(dir, 'test.db'));
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  function fakeWindow(maximized = false, fullscreen = false) {
    const calls: string[] = [];
    return {
      calls,
      window: {
        minimize: () => calls.push('minimize'),
        maximize: () => calls.push('maximize'),
        unmaximize: () => calls.push('unmaximize'),
        isMaximized: () => maximized,
        close: () => calls.push('close'),
        setFullScreen: (f: boolean) => calls.push(`setFullScreen:${f}`),
        isFullScreen: () => fullscreen,
        webContents: {
          reload: () => calls.push('reload'),
          send: () => {},
        },
      },
    };
  }

  function setupWithWindow(win: ReturnType<typeof fakeWindow>['window']) {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: {},
      window: win,
      appInfo: {
        name: 'VLR Professor',
        version: '0.1.0',
        author: { name: 'Valeriy', email: 'tamvalera@gmail.com' },
      },
    });
    return handlers;
  }

  it('window:minimize/toggleMaximize/close/reload/toggleFullscreen', async () => {
    const fw = fakeWindow();
    const h = setupWithWindow(fw.window);
    await Promise.resolve(h.get('window:minimize')!(null));
    await Promise.resolve(h.get('window:toggleMaximize')!(null));
    await Promise.resolve(h.get('window:close')!(null));
    await Promise.resolve(h.get('window:reload')!(null));
    await Promise.resolve(h.get('window:toggleFullscreen')!(null));
    expect(fw.calls).toEqual([
      'minimize',
      'maximize',
      'close',
      'reload',
      'setFullScreen:true',
    ]);
  });

  it('toggleMaximize разворачивает/восстанавливает по isMaximized', async () => {
    const fw = fakeWindow(true);
    const h = setupWithWindow(fw.window);
    await Promise.resolve(h.get('window:toggleMaximize')!(null));
    expect(fw.calls).toEqual(['unmaximize']);
  });

  it('toggleFullscreen выключает при активном fullscreen', async () => {
    const fw = fakeWindow(false, true);
    const h = setupWithWindow(fw.window);
    await Promise.resolve(h.get('window:toggleFullscreen')!(null));
    expect(fw.calls).toEqual(['setFullScreen:false']);
  });

  it('app:info возвращает метаданные приложения', async () => {
    const fw = fakeWindow();
    const h = setupWithWindow(fw.window);
    const info = await Promise.resolve(h.get('app:info')!(null));
    expect(info).toEqual({
      name: 'VLR Professor',
      version: '0.1.0',
      author: { name: 'Valeriy', email: 'tamvalera@gmail.com' },
    });
  });

  it('window:* без window-зависимости не падают', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    await Promise.resolve(handlers.get('window:minimize')!(null));
    await Promise.resolve(handlers.get('window:close')!(null));
  });

  it('app:getPaths возвращает пути или null', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, { db, env: {} });
    expect(await Promise.resolve(handlers.get('app:getPaths')!(null))).toBe(
      null,
    );

    const { ipc: ipc2, handlers: h2 } = createFakeIpc();
    registerIpcHandlers(ipc2, {
      db,
      env: {},
      paths: {
        userDataPath: '/ud',
        dbPath: '/ud/vlr-professor.db',
        imagesPath: '/ud/images',
      },
    });
    expect(await Promise.resolve(h2.get('app:getPaths')!(null))).toEqual({
      userDataPath: '/ud',
      dbPath: '/ud/vlr-professor.db',
      imagesPath: '/ud/images',
    });
  });

  it('app:openExternal пропускает только https github.com', async () => {
    const opened: string[] = [];
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: {},
      openExternal: (u) => opened.push(u),
    });
    const h = handlers.get('app:openExternal')!;
    expect(
      await Promise.resolve(
        h(null, 'https://github.com/ValeriyTm/VLR-Professor/releases'),
      ),
    ).toBe(true);
    expect(opened).toEqual([
      'https://github.com/ValeriyTm/VLR-Professor/releases',
    ]);
    for (const bad of [
      'http://github.com/x',
      'https://evil.com/x',
      'https://github.com.evil.com/x',
      'file:///c:/x',
      'notaurl',
      '',
    ]) {
      expect(await Promise.resolve(h(null, bad))).toBe(false);
    }
    expect(opened).toHaveLength(1);
  });
});
