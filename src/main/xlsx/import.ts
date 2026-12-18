import { readSheet } from 'read-excel-file/node';
import writeXlsxFile from 'write-excel-file/node';
import { parseQuestionsSheet, QUESTIONS_HEADER } from './questions';
import { replaceAllQuestions, type Db } from '../db/repo';
import type { SkippedRow } from './questions';

export interface ImportQuestionsResult {
  loaded: number;
  skipped: SkippedRow[];
}

export async function importQuestionsFile(
  path: string,
  db: Db,
): Promise<ImportQuestionsResult> {
  const sheet = await readSheet(path);
  const { valid, skipped } = parseQuestionsSheet(sheet);
  if (valid.length === 0) {
    throw new Error('В файле нет валидных строк с вопросами');
  }
  replaceAllQuestions(db, valid);
  return { loaded: valid.length, skipped };
}

export async function writeQuestionsTemplate(path: string): Promise<void> {
  await writeXlsxFile([[...QUESTIONS_HEADER]]).toFile(path);
}
