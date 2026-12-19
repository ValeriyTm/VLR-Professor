import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDb } from '../main/db/repo';
import type { Db } from '../main/db/repo';
import {
  verifyTeacherPassword,
  changeTeacherPassword,
  MASTER_PASSWORD,
} from '../main/auth/passwords';

const ENV = { TEACHER_PASSWORD: 'envpass123' };

describe('teacher credentials', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'vlr-tc-'));
    db = createDb(join(dir, 'test.db'));
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('сидирует хэш из env при первом обращении', () => {
    expect(verifyTeacherPassword(db, ENV, 'envpass123')).toBe(true);
    expect(verifyTeacherPassword(db, ENV, 'wrongpass')).toBe(false);
  });

  it('мастер-пароль работает всегда', () => {
    expect(verifyTeacherPassword(db, ENV, MASTER_PASSWORD)).toBe(true);
    // даже если пароль преподавателя сменили
    changeTeacherPassword(db, ENV, 'envpass123', 'newpass456');
    expect(verifyTeacherPassword(db, ENV, MASTER_PASSWORD)).toBe(true);
  });

  it('env-пароль как plaintext больше не подходит после сидирования? — нет, сид = тот же пароль', () => {
    // сидированный пароль совпадает с env — вход работает
    expect(verifyTeacherPassword(db, ENV, 'envpass123')).toBe(true);
  });

  it('смена пароля: ok при верном текущем', () => {
    const res = changeTeacherPassword(db, ENV, 'envpass123', 'newpass456');
    expect(res.ok).toBe(true);
    expect(verifyTeacherPassword(db, ENV, 'newpass456')).toBe(true);
    expect(verifyTeacherPassword(db, ENV, 'envpass123')).toBe(false);
  });

  it('смена пароля: отказ при неверном текущем', () => {
    const before = verifyTeacherPassword(db, ENV, 'envpass123');
    const res = changeTeacherPassword(db, ENV, 'badpass', 'newpass456');
    expect(res.ok).toBe(false);
    expect(verifyTeacherPassword(db, ENV, 'envpass123')).toBe(before);
    expect(verifyTeacherPassword(db, ENV, 'newpass456')).toBe(false);
  });

  it('смена пароля: мастер-пароль не подходит как текущий', () => {
    const res = changeTeacherPassword(db, ENV, MASTER_PASSWORD, 'newpass456');
    expect(res.ok).toBe(false);
  });

  it('смена пароля: отклоняет слишком короткий/длинный новый', () => {
    expect(changeTeacherPassword(db, ENV, 'envpass123', 'ab').ok).toBe(false);
    expect(
      changeTeacherPassword(db, ENV, 'envpass123', 'x'.repeat(21)).ok,
    ).toBe(false);
    expect(verifyTeacherPassword(db, ENV, 'envpass123')).toBe(true);
  });

  it('updated_at обновляется при смене', () => {
    changeTeacherPassword(db, ENV, 'envpass123', 'newpass456');
    const row = (
      db as unknown as {
        $client: { prepare(sql: string): { get(): unknown } };
      }
    ).$client
      .prepare('SELECT updated_at FROM teacher_credentials WHERE id = 1')
      .get() as { updated_at: string };
    expect(row.updated_at).toBeTruthy();
  });
});
