import { readSheet } from 'read-excel-file/node';
import writeXlsxFile from 'write-excel-file/node';
import { parseStudentsSheet } from './students';
import { STUDENT_XLSX_HEADERS, mt } from '../../shared/i18n-dicts';
import type { Language } from '../../shared/i18n';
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
  lang: Language = 'ru',
): Promise<ImportStudentsResult> {
  const sheet = await readSheet(path);
  const { valid, skipped } = parseStudentsSheet(sheet, lang);
  if (valid.length === 0) {
    throw new Error(mt(lang, 'xlsx.s.noValidRows'));
  }
  const { added, duplicates } = addStudents(db, valid);
  return { added, duplicates, skipped };
}

export async function writeStudentsTemplate(
  path: string,
  lang: Language = 'ru',
): Promise<void> {
  await writeXlsxFile([[...STUDENT_XLSX_HEADERS[lang]]]).toFile(path);
}
