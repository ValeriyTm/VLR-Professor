import writeXlsxFile from 'write-excel-file/node';
import type { StudentInput } from '../db/repo';
import type { Language } from '../../shared/i18n';
import { STUDENT_XLSX_HEADERS, mt } from '../../shared/i18n-dicts';
import type { SkippedRow } from './questions';

/** Русские заголовки — обратная совместимость. */
export const STUDENTS_HEADER = STUDENT_XLSX_HEADERS.ru;

type CanonicalCol = 'groupName' | 'surname' | 'name' | 'patronymic';

const ACCEPTED: Record<CanonicalCol, readonly string[]> = {
  groupName: ['Группа', 'Group'],
  surname: ['Фамилия', 'Surname'],
  name: ['Имя', 'Name'],
  patronymic: ['Отчество', 'Patronymic'],
};

const DISPLAY_NAMES: Record<Language, Record<CanonicalCol, string>> = {
  ru: {
    groupName: 'Группа',
    surname: 'Фамилия',
    name: 'Имя',
    patronymic: 'Отчество',
  },
  en: {
    groupName: 'Group',
    surname: 'Surname',
    name: 'Name',
    patronymic: 'Patronymic',
  },
};

export interface ParsedStudents {
  valid: StudentInput[];
  skipped: SkippedRow[];
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

export function parseStudentsSheet(
  rows: unknown[][],
  lang: Language = 'ru',
): ParsedStudents {
  const header = (rows[0] ?? []).map(cellToString);
  const findCol = (col: CanonicalCol) => {
    for (const name of ACCEPTED[col]) {
      const i = header.indexOf(name);
      if (i !== -1) return i;
    }
    return -1;
  };
  const missing = (Object.keys(ACCEPTED) as CanonicalCol[])
    .filter((c) => findCol(c) === -1)
    .map((c) => DISPLAY_NAMES[lang][c]);
  if (missing.length > 0) {
    throw new Error(
      mt(lang, 'xlsx.missingColumns', { cols: missing.join(', ') }),
    );
  }
  const col = Object.fromEntries(
    (Object.keys(ACCEPTED) as CanonicalCol[]).map((c) => [c, findCol(c)]),
  ) as Record<CanonicalCol, number>;

  const valid: StudentInput[] = [];
  const skipped: SkippedRow[] = [];

  for (let i = 1; i < rows.length; i++) {
    const rowNumber = i + 1;
    const cells = rows[i] ?? [];
    const get = (c: CanonicalCol) => cellToString(cells[col[c]]);
    const groupName = get('groupName');
    const surname = get('surname');
    const name = get('name');
    const patronymic = get('patronymic');

    if (!groupName || !surname || !name || !patronymic) {
      skipped.push({ row: rowNumber, reason: mt(lang, 'xlsx.s.skipEmpty') });
      continue;
    }

    valid.push({ groupName, surname, name, patronymic });
  }

  return { valid, skipped };
}

/** Записывает студентов в xlsx в формате шаблона текущего языка. */
export async function writeStudentsSheet(
  path: string,
  rows: StudentInput[],
  lang: Language = 'ru',
): Promise<void> {
  const data = rows.map((s) => [s.groupName, s.surname, s.name, s.patronymic]);
  await writeXlsxFile([[...STUDENT_XLSX_HEADERS[lang]], ...data]).toFile(path);
}
