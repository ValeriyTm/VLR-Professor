import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { registerIpcHandlers } from '../main/ipc';
import type { IpcMainLike } from '../main/ipc/ipc-types';
import { createDb, type Db } from '../main/db/repo';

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
      'files:saveXlsx',
      'questions:importFile',
      'questions:downloadTemplate',
      'students:importFile',
      'students:downloadTemplate',
      'results:exportXlsx',
      'auth:setStudentPassword',
      'auth:verifyStudentPassword',
      'auth:resetStudentPassword',
    ]) {
      expect(handlers.has(ch), `missing channel ${ch}`).toBe(true);
    }
  });

  it('auth:verifyTeacherPassword works through handler', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: { TEACHER_PASSWORD: 't1', MASTER_PASSWORD: 'm1' },
    });
    const verify = handlers.get('auth:verifyTeacherPassword')!;
    expect(await Promise.resolve(verify(null, 't1'))).toBe(true);
    expect(await Promise.resolve(verify(null, 'm1'))).toBe(true);
    expect(await Promise.resolve(verify(null, 'bad'))).toBe(false);
  });

  it('auth:changeTeacherPassword через handler', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: { TEACHER_PASSWORD: 't1', MASTER_PASSWORD: 'm1' },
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
      change(null, { current: 'm1', next: 'other123' }),
    );
    expect(res2).toEqual({ ok: false, reason: 'wrong_current' });
  });

  it('files/questions каналы с замоканными диалогами', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc, {
      db,
      env: {},
      files: {
        pickXlsx: async () => '/tmp/file.xlsx',
        saveXlsx: async () => '/tmp/out.xlsx',
      },
    });
    expect(await Promise.resolve(handlers.get('files:pickXlsx')!(null))).toBe(
      '/tmp/file.xlsx',
    );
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
      ['Г1', 'Вопрос?', 'a', 'b', 'c', 'd', 1],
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
      'id',
      'student_id',
      'group_name',
      'surname',
      'name',
      'patronymic',
      'score',
      'grade',
      'status',
      'questions_json',
      'created_at',
    ]);
    expect(sheet).toHaveLength(1); // только заголовок — результатов нет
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
});
