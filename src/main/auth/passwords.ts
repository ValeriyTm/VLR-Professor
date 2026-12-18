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
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

export function validatePasswordLength(password: string): boolean {
  return password.length >= 3 && password.length <= 20;
}

export function verifyTeacherPassword(
  env: { TEACHER_PASSWORD?: string; MASTER_PASSWORD?: string },
  input: string,
): boolean {
  if (!input) return false;
  if (env.MASTER_PASSWORD && input === env.MASTER_PASSWORD) return true;
  if (env.TEACHER_PASSWORD && input === env.TEACHER_PASSWORD) return true;
  return false;
}
