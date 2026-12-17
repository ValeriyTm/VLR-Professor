import { config } from 'dotenv';

export interface DotenvResult {
  [key: string]: string;
}

export function loadEnvFile(filePath: string): DotenvResult {
  const result = config({ path: filePath, quiet: true });
  return result.parsed ?? {};
}
