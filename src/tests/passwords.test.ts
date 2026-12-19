import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  hashPassword,
  verifyPassword,
  validatePasswordLength,
  verifyTeacherPassword,
  MASTER_PASSWORD,
} from '../main/auth/passwords';
import { createDb, type Db } from '../main/db/repo';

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
  const env = { TEACHER_PASSWORD: 'teach123' };
  let dir: string;
  let db: Db;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-pw-'));
    db = createDb(path.join(dir, 'test.db'));
  });

  afterEach(() => {
    (db as unknown as { $client: { close(): void } }).$client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it('accepts teacher password (seeded from env into DB hash)', () => {
    expect(verifyTeacherPassword(db, env, 'teach123')).toBe(true);
  });
  it('accepts master password regardless', () => {
    expect(verifyTeacherPassword(db, env, MASTER_PASSWORD)).toBe(true);
  });
  it('rejects wrong password', () => {
    expect(verifyTeacherPassword(db, env, 'nope')).toBe(false);
    expect(verifyTeacherPassword(db, env, '')).toBe(false);
  });
  it('master password works even with no env vars', () => {
    expect(verifyTeacherPassword(db, {}, MASTER_PASSWORD)).toBe(true);
    expect(verifyTeacherPassword(db, {}, 'x')).toBe(false);
  });
});
