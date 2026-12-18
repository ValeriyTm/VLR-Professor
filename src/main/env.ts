import path from 'node:path';
import { config } from 'dotenv';

export interface DotenvResult {
  [key: string]: string;
}

export function envFilePath(opts: {
  isPackaged: boolean;
  appPath: string;
  userDataPath: string;
}): string {
  const base = opts.isPackaged ? opts.userDataPath : opts.appPath;
  return path.join(base, '.env');
}

export function loadEnvFile(filePath: string): DotenvResult {
  const result = config({ path: filePath, quiet: true });
  return result.parsed ?? {};
}
