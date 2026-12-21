import writeXlsxFile from 'write-excel-file/node';
import type { QuestionInput } from '../db/repo';
import type { Language } from '../../shared/i18n';
import { QUESTION_XLSX_HEADERS, mt } from '../../shared/i18n-dicts';

/** Русские заголовки — обратная совместимость для существующих тестов/кода. */
export const QUESTIONS_HEADER = QUESTION_XLSX_HEADERS.ru;

type CanonicalCol =
  | 'discipline'
  | 'chapter'
  | 'text'
  | 'optionA'
  | 'optionB'
  | 'optionC'
  | 'optionD'
  | 'correctAnswer'
  | 'note'
  | 'image';

// Каноническое имя колонки → отображаемое имя в каждом языке
// (для сообщений об отсутствующих колонках).
const DISPLAY_NAMES: Record<Language, Record<CanonicalCol, string>> = {
  ru: {
    discipline: 'Дисциплина',
    chapter: 'Глава',
    text: 'Вопрос',
    optionA: 'A',
    optionB: 'B',
    optionC: 'C',
    optionD: 'D',
    correctAnswer: 'Правильный ответ',
    note: 'Примечание',
    image: 'Изображение',
  },
  en: {
    discipline: 'Discipline',
    chapter: 'Chapter',
    text: 'Question',
    optionA: 'A',
    optionB: 'B',
    optionC: 'C',
    optionD: 'D',
    correctAnswer: 'Correct answer',
    note: 'Note',
    image: 'Image',
  },
};

// Принимаемые заголовки каждой колонки — на обоих языках.
const ACCEPTED: Record<CanonicalCol, readonly string[]> = {
  discipline: ['Дисциплина', 'Discipline'],
  chapter: ['Глава', 'Chapter'],
  text: ['Вопрос', 'Question'],
  optionA: ['A'],
  optionB: ['B'],
  optionC: ['C'],
  optionD: ['D'],
  correctAnswer: ['Правильный ответ', 'Correct answer'],
  note: ['Примечание', 'Note'],
  image: ['Изображение', 'Image'],
};

const REQUIRED_COLS: CanonicalCol[] = [
  'discipline',
  'chapter',
  'text',
  'optionA',
  'optionB',
  'optionC',
  'optionD',
  'correctAnswer',
];

export interface SkippedRow {
  row: number;
  reason: string;
}

export interface ParsedQuestion extends QuestionInput {
  /** Номер строки в листе (1-based, с учётом шапки). */
  row: number;
}

export interface ParsedQuestions {
  valid: ParsedQuestion[];
  skipped: SkippedRow[];
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

export function parseQuestionsSheet(
  rows: unknown[][],
  lang: Language = 'ru',
): ParsedQuestions {
  const header = (rows[0] ?? []).map(cellToString);
  const findCol = (col: CanonicalCol) => {
    for (const name of ACCEPTED[col]) {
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
      mt(lang, 'xlsx.missingColumns', { cols: missing.join(', ') }),
    );
  }
  const col = Object.fromEntries(
    (Object.keys(ACCEPTED) as CanonicalCol[]).map((c) => [c, findCol(c)]),
  ) as Record<CanonicalCol, number>;

  const valid: ParsedQuestion[] = [];
  const skipped: SkippedRow[] = [];

  for (let i = 1; i < rows.length; i++) {
    const rowNumber = i + 1;
    const cells = rows[i] ?? [];
    const get = (c: CanonicalCol) =>
      col[c] === -1 ? '' : cellToString(cells[col[c]]);
    const discipline = get('discipline');
    const chapter = get('chapter');
    const text = get('text');
    const optionA = get('optionA');
    const optionB = get('optionB');
    const optionC = get('optionC');
    const optionD = get('optionD');
    const answerRaw = get('correctAnswer');
    const note = get('note');
    const image = get('image');

    const empty = [
      discipline,
      chapter,
      text,
      optionA,
      optionB,
      optionC,
      optionD,
      answerRaw,
    ].some((v) => v === '');
    const answerNum = Number(answerRaw);
    const badAnswer =
      answerRaw === '' ||
      !Number.isInteger(answerNum) ||
      answerNum < 1 ||
      answerNum > 4;

    if (empty || badAnswer) {
      const reason = badAnswer
        ? mt(lang, 'xlsx.q.skipAnswer')
        : mt(lang, 'xlsx.q.skipEmpty');
      skipped.push({ row: rowNumber, reason });
      continue;
    }

    valid.push({
      discipline,
      chapter,
      text,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer: answerNum,
      note,
      image,
      row: rowNumber,
    });
  }

  return { valid, skipped };
}

/** Записывает вопросы в xlsx в формате шаблона текущего языка. */
export async function writeQuestionsSheet(
  path: string,
  rows: QuestionInput[],
  lang: Language = 'ru',
): Promise<void> {
  const data = rows.map((q) => [
    q.discipline,
    q.chapter,
    q.text,
    q.optionA,
    q.optionB,
    q.optionC,
    q.optionD,
    q.correctAnswer,
    q.note ?? '',
    q.image ?? '',
  ]);
  await writeXlsxFile([[...QUESTION_XLSX_HEADERS[lang]], ...data]).toFile(path);
}
