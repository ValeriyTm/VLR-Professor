import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { envFilePath, loadEnvFile } from '../main/env';

describe('loadEnvFile', () => {
  let dir: string;
  let envPath: string;

  beforeAll(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'vlr-env-'));
    envPath = path.join(dir, '.env');
    writeFileSync(
      envPath,
      'TEACHER_PASSWORD=secret1\nMASTER_PASSWORD=secret2\n',
    );
  });

  afterAll(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('reads variables from a .env file', () => {
    const env = loadEnvFile(envPath);
    expect(env.TEACHER_PASSWORD).toBe('secret1');
    expect(env.MASTER_PASSWORD).toBe('secret2');
  });

  it('returns empty object when file is missing', () => {
    const env = loadEnvFile(path.join(dir, 'nonexistent.env'));
    expect(env).toEqual({});
  });
});

describe('envFilePath', () => {
  const opts = {
    appPath: '/project',
    userDataPath: '/userData',
  };

  it('uses project root in dev mode', () => {
    expect(envFilePath({ ...opts, isPackaged: false })).toBe(
      path.join('/project', '.env'),
    );
  });

  it('uses userData dir in packaged mode', () => {
    expect(envFilePath({ ...opts, isPackaged: true })).toBe(
      path.join('/userData', '.env'),
    );
  });
});
