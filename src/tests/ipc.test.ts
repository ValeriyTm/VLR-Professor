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
    expect(await Promise.resolve(setPw(null, { studentId: id, password: 'ab' }))).toBe(false);
    expect(await Promise.resolve(setPw(null, { studentId: id, password: 'abc' }))).toBe(true);

    const verify = handlers.get('auth:verifyStudentPassword')!;
    expect(await Promise.resolve(verify(null, { studentId: id, password: 'abc' }))).toBe('ok');
    expect(await Promise.resolve(verify(null, { studentId: id, password: 'xxx' }))).toBe('wrong');

    const reset = handlers.get('auth:resetStudentPassword')!;
    await reset(null, id);
    expect(await Promise.resolve(verify(null, { studentId: id, password: 'abc' }))).toBe('no_password');
  });
});
