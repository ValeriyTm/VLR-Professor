import writeXlsxFile from 'write-excel-file/node';
import type { StudentInput } from '../db/repo';
import type { SkippedRow } from './questions';

export const STUDENTS_HEADER = [
  'Группа',
  'Фамилия',
  'Имя',
  'Отчество',
] as const;

export interface ParsedStudents {
  valid: StudentInput[];
  skipped: SkippedRow[];
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

export function parseStudentsSheet(rows: unknown[][]): ParsedStudents {
  const header = (rows[0] ?? []).map(cellToString);
  const missing = STUDENTS_HEADER.filter((col) => !header.includes(col));
  if (missing.length > 0) {
    throw new Error(`Отсутствуют колонки: ${missing.join(', ')}`);
  }
  const idx = STUDENTS_HEADER.map((col) => header.indexOf(col));

  const valid: StudentInput[] = [];
  const skipped: SkippedRow[] = [];

  for (let i = 1; i < rows.length; i++) {
    const rowNumber = i + 1;
    const cells = rows[i] ?? [];
    const groupName = cellToString(cells[idx[0]]);
    const surname = cellToString(cells[idx[1]]);
    const name = cellToString(cells[idx[2]]);
    const patronymic = cellToString(cells[idx[3]]);

    if (!groupName || !surname || !name || !patronymic) {
      skipped.push({ row: rowNumber, reason: 'Есть пустые поля' });
      continue;
    }

    valid.push({ groupName, surname, name, patronymic });
  }

  return { valid, skipped };
}

/** Записывает студентов в xlsx в формате шаблона (STUDENTS_HEADER). */
export async function writeStudentsSheet(
  path: string,
  rows: StudentInput[],
): Promise<void> {
  const data = rows.map((s) => [
    s.groupName,
    s.surname,
    s.name,
    s.patronymic,
  ]);
  await writeXlsxFile([[...STUDENTS_HEADER], ...data]).toFile(path);
}
