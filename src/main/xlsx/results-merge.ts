import { readSheet } from 'read-excel-file/node';
import { mergeExamResults, type Db, type MergedResultRow } from '../db/repo';
import type { SkippedRow } from './questions';
import type { Language } from '../../shared/i18n';
import { mt } from '../../shared/i18n-dicts';

type CanonicalCol =
  | 'surname'
  | 'name'
  | 'patronymic'
  | 'groupName'
  | 'discipline'
  | 'score'
  | 'grade'
  | 'status'
  | 'questions'
  | 'questionsJson'
  | 'date';

// Принимаемые заголовки — на обоих языках.
const ACCEPTED: Record<CanonicalCol, readonly string[]> = {
  surname: ['Фамилия', 'Surname'],
  name: ['Имя', 'Name'],
  patronymic: ['Отчество', 'Patronymic'],
  groupName: ['Группа', 'Group'],
  discipline: ['Дисциплина', 'Discipline'],
  score: ['Баллы (%)', 'Score (%)'],
  grade: ['Оценка', 'Grade'],
  status: ['Статус', 'Status'],
  questions: ['Вопросы', 'Questions'],
  questionsJson: ['Вопросы (JSON)', 'Questions (JSON)'],
  date: ['Дата', 'Date'],
};

const DISPLAY_NAMES: Record<Language, Record<CanonicalCol, string>> = {
  ru: {
    surname: 'Фамилия',
    name: 'Имя',
    patronymic: 'Отчество',
    groupName: 'Группа',
    discipline: 'Дисциплина',
    score: 'Баллы (%)',
    grade: 'Оценка',
    status: 'Статус',
    questions: 'Вопросы',
    questionsJson: 'Вопросы (JSON)',
    date: 'Дата',
  },
  en: {
    surname: 'Surname',
    name: 'Name',
    patronymic: 'Patronymic',
    groupName: 'Group',
    discipline: 'Discipline',
    score: 'Score (%)',
    grade: 'Grade',
    status: 'Status',
    questions: 'Questions',
    questionsJson: 'Questions (JSON)',
    date: 'Date',
  },
};

const REQUIRED_COLS: CanonicalCol[] = [
  'surname',
  'name',
  'patronymic',
  'groupName',
  'status',
  'date',
];

// Статусы принимаются на обоих языках → внутренние значения.
const STATUS_REVERSE: Record<string, MergedResultRow['status']> = {
  сдан: 'passed',
  'не сдан': 'failed',
  покинул: 'left',
  списывал: 'cheated',
  passed: 'passed',
  failed: 'failed',
  left: 'left',
  cheated: 'cheated',
};

const GRADE_VALUES = new Set(['2', '3', '4', '5']);

export interface ParsedResults {
  valid: Omit<MergedResultRow, 'studentId'>[];
  skipped: SkippedRow[];
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

// «дд.мм.гггг чч:мм» (с опциональными секундами) → Date
function parseDateRu(raw: string): Date | null {
  const m = /^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2})(?::(\d{2}))?$/.exec(
    raw,
  );
  if (!m) return null;
  const d = new Date(
    Number(m[3]),
    Number(m[2]) - 1,
    Number(m[1]),
    Number(m[4]),
    Number(m[5]),
    Number(m[6] ?? 0),
  );
  return Number.isNaN(d.getTime()) ? null : d;
}

// «YYYY-MM-DD HH:mm» (с опциональными секундами) → Date
function parseDateIso(raw: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})(?::(\d{2}))?$/.exec(raw);
  if (!m) return null;
  const d = new Date(
    Number(m[1]),
    Number(m[2]) - 1,
    Number(m[3]),
    Number(m[4]),
    Number(m[5]),
    Number(m[6] ?? 0),
  );
  return Number.isNaN(d.getTime()) ? null : d;
}

function parseDate(raw: string): string | null {
  const d = parseDateRu(raw) ?? parseDateIso(raw);
  return d ? d.toISOString() : null;
}

export function parseResultsSheet(
  rows: unknown[][],
  lang: Language = 'ru',
): ParsedResults {
  const header = (rows[0] ?? []).map(cellToString);
  const findCol = (c: CanonicalCol) => {
    for (const name of ACCEPTED[c]) {
      const i = header.indexOf(name);
      if (i !== -1) return i;
    }
    return -1;
  };
  const missing = REQUIRED_COLS.filter((c) => findCol(c) === -1).map(
    (c) => DISPLAY_NAMES[lang][c],
  );
  if (missing.length > 0) {
    throw new Error(
      mt(lang, 'xlsx.r.notStatsFile', { cols: missing.join(', ') }),
    );
  }
  const col = Object.fromEntries(
    (Object.keys(ACCEPTED) as CanonicalCol[]).map((c) => [c, findCol(c)]),
  ) as Record<CanonicalCol, number>;

  const valid: Omit<MergedResultRow, 'studentId'>[] = [];
  const skipped: SkippedRow[] = [];

  for (let i = 1; i < rows.length; i++) {
    const rowNumber = i + 1;
    const cells = rows[i] ?? [];
    const get = (c: CanonicalCol) =>
      col[c] === -1 ? '' : cellToString(cells[col[c]]);

    const surname = get('surname');
    const name = get('name');
    const patronymic = get('patronymic');
    const groupName = get('groupName');
    const disciplineRaw = get('discipline');
    const discipline =
      disciplineRaw === '—' || disciplineRaw === '-' ? '' : disciplineRaw;
    const scoreRaw = get('score');
    const gradeRaw = get('grade');
    const statusRaw = get('status').toLowerCase();
    const questionsJson = get('questionsJson') || get('questions');
    const createdAt = parseDate(get('date'));

    const fail = (reason: string) => skipped.push({ row: rowNumber, reason });

    if (!surname || !name || !patronymic || !groupName) {
      fail(mt(lang, 'xlsx.r.skipEmptyFio'));
      continue;
    }
    const score = Number(scoreRaw);
    if (
      scoreRaw === '' ||
      !Number.isInteger(score) ||
      score < 0 ||
      score > 100
    ) {
      fail(mt(lang, 'xlsx.r.skipScore'));
      continue;
    }
    const grade = gradeRaw === '' || gradeRaw === '—' ? null : gradeRaw;
    if (grade !== null && !GRADE_VALUES.has(grade)) {
      fail(mt(lang, 'xlsx.r.skipGrade'));
      continue;
    }
    const status = STATUS_REVERSE[statusRaw];
    if (!status) {
      fail(mt(lang, 'xlsx.r.skipStatus', { status: statusRaw }));
      continue;
    }
    if (!createdAt) {
      fail(mt(lang, 'xlsx.r.skipDate'));
      continue;
    }

    valid.push({
      discipline,
      groupName,
      surname,
      name,
      patronymic,
      score,
      grade: grade as MergedResultRow['grade'],
      status,
      questionsJson,
      createdAt,
    });
  }

  return { valid, skipped };
}

export interface ImportStatsResult {
  added: number;
  duplicates: number;
  skipped: number;
}

export async function importStatsFile(
  path: string,
  db: Db,
  lang: Language = 'ru',
): Promise<ImportStatsResult> {
  const sheet = await readSheet(path);
  const { valid, skipped } = parseResultsSheet(sheet, lang);
  if (valid.length === 0) {
    throw new Error(mt(lang, 'xlsx.r.noValidRows'));
  }
  const { added, duplicates } = mergeExamResults(db, valid);
  return { added, duplicates, skipped: skipped.length };
}
