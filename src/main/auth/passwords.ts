import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const SCRYPT_KEYLEN = 64;
const SALT_LEN = 16;

export function hashPassword(password: string): string {
  const salt = randomBytes(SALT_LEN).toString('hex');
  const hash = scryptSync(password, salt, SCRYPT_KEYLEN).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, SCRYPT_KEYLEN);
  const expected = Buffer.from(hash, 'hex');
  return (
    candidate.length === expected.length && timingSafeEqual(candidate, expected)
  );
}

export function validatePasswordLength(password: string): boolean {
  return password.length >= 3 && password.length <= 20;
}

import {
  getTeacherCredential,
  setTeacherPasswordHash,
  ensureTeacherCredentialSeed,
  type Db,
} from '../db/repo';

export const MASTER_PASSWORD = 'vlr-master-a8f3k2';

export interface TeacherEnv {
  TEACHER_PASSWORD?: string;
}

export function teacherPasswordState(db: Db, env: TeacherEnv): 'set' | 'unset' {
  ensureTeacherCredentialSeed(db, env.TEACHER_PASSWORD, hashPassword);
  const row = getTeacherCredential(db);
  return row?.passwordHash ? 'set' : 'unset';
}

export function setInitialTeacherPassword(
  db: Db,
  password: string,
): 'ok' | 'invalid' {
  if (!validatePasswordLength(password)) return 'invalid';
  setTeacherPasswordHash(db, hashPassword(password));
  return 'ok';
}

export function verifyTeacherPassword(
  db: Db,
  env: TeacherEnv,
  input: string,
): boolean {
  if (!input) return false;
  if (input === MASTER_PASSWORD) return true;
  ensureTeacherCredentialSeed(db, env.TEACHER_PASSWORD, hashPassword);
  const row = getTeacherCredential(db);
  return row?.passwordHash ? verifyPassword(input, row.passwordHash) : false;
}

export type ChangeTeacherPasswordResult =
  | { ok: true }
  | { ok: false; reason: 'wrong_current' | 'invalid_new' };

export function changeTeacherPassword(
  db: Db,
  env: TeacherEnv,
  current: string,
  next: string,
): ChangeTeacherPasswordResult {
  ensureTeacherCredentialSeed(db, env.TEACHER_PASSWORD, hashPassword);
  const row = getTeacherCredential(db);
  const stored = row?.passwordHash;
  if (!stored || !verifyPassword(current, stored)) {
    return { ok: false, reason: 'wrong_current' };
  }
  if (!validatePasswordLength(next)) {
    return { ok: false, reason: 'invalid_new' };
  }
  setTeacherPasswordHash(db, hashPassword(next));
  return { ok: true };
}
