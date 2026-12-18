import { describe, it, expect } from 'vitest';
import {
  hashPassword,
  verifyPassword,
  validatePasswordLength,
  verifyTeacherPassword,
} from '../main/auth/passwords';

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
  const env = { TEACHER_PASSWORD: 'teach123', MASTER_PASSWORD: 'master999' };

  it('accepts teacher password', () => {
    expect(verifyTeacherPassword(env, 'teach123')).toBe(true);
  });
  it('accepts master password regardless', () => {
    expect(verifyTeacherPassword(env, 'master999')).toBe(true);
  });
  it('rejects wrong password', () => {
    expect(verifyTeacherPassword(env, 'nope')).toBe(false);
    expect(verifyTeacherPassword(env, '')).toBe(false);
  });
  it('handles missing env vars', () => {
    expect(verifyTeacherPassword({}, 'x')).toBe(false);
  });
});
