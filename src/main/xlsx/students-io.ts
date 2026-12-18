import { readSheet } from 'read-excel-file/node';
import writeXlsxFile from 'write-excel-file/node';
import { parseStudentsSheet, STUDENTS_HEADER } from './students';
import type { SkippedRow } from './questions';
import { addStudents, type Db } from '../db/repo';

export interface ImportStudentsResult {
  added: number;
  duplicates: number;
  skipped: SkippedRow[];
}

export async function importStudentsFile(
  path: string,
  db: Db,
): Promise<ImportStudentsResult> {
  const sheet = await readSheet(path);
  const { valid, skipped } = parseStudentsSheet(sheet);
  if (valid.length === 0) {
    throw new Error('В файле нет валидных строк со студентами');
  }
  const { added, duplicates } = addStudents(db, valid);
  return { added, duplicates, skipped };
}

export async function writeStudentsTemplate(path: string): Promise<void> {
  await writeXlsxFile([[...STUDENTS_HEADER]]).toFile(path);
}
