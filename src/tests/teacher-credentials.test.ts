import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDb } from '../main/db/repo';
import type { Db } from '../main/db/repo';
import {
  verifyTeacherPassword,
  changeTeacherPassword,
  setInitialTeacherPassword,
  MASTER_PASSWORD,
} from '../main/auth/passwords';

function setupPassword(db: Db, pw: string) {
  const res = setInitialTeacherPassword(db, pw);
  if (res.status !== 'ok') throw new Error('setup failed');
}

describe('teacher credentials', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'vlr-tc-'));
    db = createDb(join(dir, 'test.db'));
    setupPassword(db, 'envpass123');
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('пароль из первичной настройки работает', () => {
    expect(verifyTeacherPassword(db, 'envpass123')).toBe(true);
    expect(verifyTeacherPassword(db, 'wrongpass')).toBe(false);
  });

  it('мастер-пароль работает всегда', () => {
    expect(verifyTeacherPassword(db, MASTER_PASSWORD)).toBe(true);
    // даже если пароль преподавателя сменили
    changeTeacherPassword(db, 'envpass123', 'newpass456');
    expect(verifyTeacherPassword(db, MASTER_PASSWORD)).toBe(true);
  });

  it('без заданного пароля вход только по мастер-паролю', () => {
    const dir2 = mkdtempSync(join(tmpdir(), 'vlr-tc2-'));
    const db2 = createDb(join(dir2, 'test.db'));
    try {
      expect(verifyTeacherPassword(db2, 'anything')).toBe(false);
      expect(verifyTeacherPassword(db2, MASTER_PASSWORD)).toBe(true);
    } finally {
      (db2 as unknown as { $client: { close(): void } }).$client.close();
      rmSync(dir2, { recursive: true, force: true });
    }
  });

  it('смена пароля: ok при верном текущем', () => {
    const res = changeTeacherPassword(db, 'envpass123', 'newpass456');
    expect(res.ok).toBe(true);
    expect(verifyTeacherPassword(db, 'newpass456')).toBe(true);
    expect(verifyTeacherPassword(db, 'envpass123')).toBe(false);
  });

  it('смена пароля: отказ при неверном текущем', () => {
    const before = verifyTeacherPassword(db, 'envpass123');
    const res = changeTeacherPassword(db, 'badpass', 'newpass456');
    expect(res.ok).toBe(false);
    expect(verifyTeacherPassword(db, 'envpass123')).toBe(before);
    expect(verifyTeacherPassword(db, 'newpass456')).toBe(false);
  });

  it('смена пароля: мастер-пароль не подходит как текущий', () => {
    const res = changeTeacherPassword(db, MASTER_PASSWORD, 'newpass456');
    expect(res.ok).toBe(false);
  });

  it('смена пароля: отклоняет слишком короткий/длинный новый', () => {
    expect(changeTeacherPassword(db, 'envpass123', 'ab').ok).toBe(false);
    expect(
      changeTeacherPassword(db, 'envpass123', 'x'.repeat(21)).ok,
    ).toBe(false);
    expect(verifyTeacherPassword(db, 'envpass123')).toBe(true);
  });

  it('updated_at обновляется при смене', () => {
    changeTeacherPassword(db, 'envpass123', 'newpass456');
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
