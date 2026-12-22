import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  hashPassword,
  verifyPassword,
  validatePasswordLength,
  verifyTeacherPassword,
  setInitialTeacherPassword,
  changeTeacherPassword,
  generateMasterPassword,
  MASTER_PASSWORD,
} from '../main/auth/passwords';
import { createDb, getAppSetting, type Db } from '../main/db/repo';

describe('password hashing', () => {
  it('hash -> verify round-trip', () => {
    const hash = hashPassword('secret123');
    expect(verifyPassword('secret123', hash)).toBe(true);
    expect(verifyPassword('wrong', hash)).toBe(false);
  });

  it('produces different hashes for same password (random salt)', () => {
    expect(hashPassword('abc')).not.toBe(hashPassword('abc'));
  });

  it('rejects malformed hash', () => {
    expect(verifyPassword('abc', 'not-a-hash')).toBe(false);
  });
});

describe('validatePasswordLength', () => {
  it('accepts 3..20 chars', () => {
    expect(validatePasswordLength('abc')).toBe(true);
    expect(validatePasswordLength('a'.repeat(20))).toBe(true);
  });
  it('rejects <3 and >20', () => {
    expect(validatePasswordLength('ab')).toBe(false);
    expect(validatePasswordLength('a'.repeat(21))).toBe(false);
    expect(validatePasswordLength('')).toBe(false);
  });
});

describe('verifyTeacherPassword', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-pw-'));
    db = createDb(path.join(dir, 'test.db'));
    const res = setInitialTeacherPassword(db, 'teach123');
    if (res.status !== 'ok') throw new Error('setup failed');
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('accepts teacher password set at initial setup', () => {
    expect(verifyTeacherPassword(db, 'teach123')).toBe(true);
  });
  it('accepts master password regardless', () => {
    expect(verifyTeacherPassword(db, MASTER_PASSWORD)).toBe(true);
  });
  it('rejects wrong password', () => {
    expect(verifyTeacherPassword(db, 'nope')).toBe(false);
    expect(verifyTeacherPassword(db, '')).toBe(false);
  });
  it('master password works even with no password set', () => {
    const dir2 = mkdtempSync(path.join(tmpdir(), 'vlr-pw2-'));
    const db2 = createDb(path.join(dir2, 'test.db'));
    try {
      expect(verifyTeacherPassword(db2, MASTER_PASSWORD)).toBe(true);
      expect(verifyTeacherPassword(db2, 'x')).toBe(false);
    } finally {
      (db2 as unknown as { $client: { close(): void } }).$client.close();
      rmSync(dir2, { recursive: true, force: true });
    }
  });
});

describe('generateMasterPassword', () => {
  it('produces 12-char alphanumeric without ambiguous chars', () => {
    const pw = generateMasterPassword();
    expect(pw).toHaveLength(12);
    expect(pw).toMatch(/^[A-HJ-NP-Za-km-z2-9]+$/);
    expect(pw).not.toMatch(/[0O1lI]/);
  });

  it('produces different values across calls', () => {
    const seen = new Set(
      Array.from({ length: 20 }, () => generateMasterPassword()),
    );
    expect(seen.size).toBe(20);
  });
});

describe('generated master password lifecycle', () => {
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-mp-'));
    db = createDb(path.join(dir, 'test.db'));
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('is generated once at initial setup and grants login', () => {
    const res = setInitialTeacherPassword(db, 'teachpass');
    expect(res.status).toBe('ok');
    if (res.status !== 'ok') return;
    expect(res.masterPassword).toHaveLength(12);
    // вход по мастер-паролю и обычному
    expect(verifyTeacherPassword(db, res.masterPassword)).toBe(true);
    expect(verifyTeacherPassword(db, 'teachpass')).toBe(true);
    expect(verifyTeacherPassword(db, 'wrong')).toBe(false);
    // в БД хранится только хэш, не открытый пароль
    const stored = getAppSetting(db, 'master_password_hash');
    expect(stored).not.toBe(res.masterPassword);
    expect(stored).toContain(':');
  });

  it('survives teacher password change', () => {
    const res = setInitialTeacherPassword(db, 'teachpass');
    if (res.status !== 'ok') throw new Error('setup failed');
    changeTeacherPassword(db, 'teachpass', 'newpass99');
    expect(verifyTeacherPassword(db, res.masterPassword)).toBe(true);
    expect(verifyTeacherPassword(db, 'teachpass')).toBe(false);
    expect(verifyTeacherPassword(db, 'newpass99')).toBe(true);
  });

  it('stores master hash at setup', () => {
    setInitialTeacherPassword(db, 'teachpass');
    expect(getAppSetting(db, 'master_password_hash')).not.toBe('');
  });

  it('rejects invalid initial password without generating master', () => {
    const res = setInitialTeacherPassword(db, 'ab');
    expect(res).toEqual({ status: 'invalid' });
    expect(getAppSetting(db, 'master_password_hash')).toBe('');
  });
});
