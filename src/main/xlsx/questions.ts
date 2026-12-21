import writeXlsxFile from 'write-excel-file/node';
import type { QuestionInput } from '../db/repo';

export const QUESTIONS_HEADER = [
  'Дисциплина',
  'Глава',
  'Вопрос',
  'A',
  'B',
  'C',
  'D',
  'Правильный ответ',
  'Примечание',
  'Изображение',
] as const;

// «Примечание» и «Изображение» — опциональные колонки
const OPTIONAL_HEADER = ['Примечание', 'Изображение'];
const REQUIRED_HEADER = QUESTIONS_HEADER.filter(
  (h) => !OPTIONAL_HEADER.includes(h),
);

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

export function parseQuestionsSheet(rows: unknown[][]): ParsedQuestions {
  const header = (rows[0] ?? []).map(cellToString);
  const missing = REQUIRED_HEADER.filter((col) => !header.includes(col));
  if (missing.length > 0) {
    throw new Error(`Отсутствуют колонки: ${missing.join(', ')}`);
  }
  const idx = REQUIRED_HEADER.map((col) => header.indexOf(col));
  const noteIdx = header.indexOf('Примечание');
  const imageIdx = header.indexOf('Изображение');

  const valid: ParsedQuestion[] = [];
  const skipped: SkippedRow[] = [];

  for (let i = 1; i < rows.length; i++) {
    const rowNumber = i + 1;
    const cells = rows[i] ?? [];
    const discipline = cellToString(cells[idx[0]]);
    const chapter = cellToString(cells[idx[1]]);
    const text = cellToString(cells[idx[2]]);
    const optionA = cellToString(cells[idx[3]]);
    const optionB = cellToString(cells[idx[4]]);
    const optionC = cellToString(cells[idx[5]]);
    const optionD = cellToString(cells[idx[6]]);
    const answerRaw = cellToString(cells[idx[7]]);
    const note = noteIdx === -1 ? '' : cellToString(cells[noteIdx]);
    const image = imageIdx === -1 ? '' : cellToString(cells[imageIdx]);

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
        ? '«Правильный ответ» должен быть целым числом 1–4'
        : 'Есть пустые поля';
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

/** Записывает вопросы в xlsx в формате шаблона (QUESTIONS_HEADER). */
export async function writeQuestionsSheet(
  path: string,
  rows: QuestionInput[],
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
  await writeXlsxFile([[...QUESTIONS_HEADER], ...data]).toFile(path);
}
