import type { QuestionInput } from '../db/repo';

export const QUESTIONS_HEADER = [
  'Глава',
  'Вопрос',
  'A',
  'B',
  'C',
  'D',
  'Правильный ответ',
] as const;

export interface SkippedRow {
  row: number;
  reason: string;
}

export interface ParsedQuestions {
  valid: QuestionInput[];
  skipped: SkippedRow[];
}

function cellToString(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

export function parseQuestionsSheet(rows: unknown[][]): ParsedQuestions {
  const header = (rows[0] ?? []).map(cellToString);
  const missing = QUESTIONS_HEADER.filter((col) => !header.includes(col));
  if (missing.length > 0) {
    throw new Error(`Отсутствуют колонки: ${missing.join(', ')}`);
  }
  const idx = QUESTIONS_HEADER.map((col) => header.indexOf(col));

  const valid: QuestionInput[] = [];
  const skipped: SkippedRow[] = [];

  for (let i = 1; i < rows.length; i++) {
    const rowNumber = i + 1;
    const cells = rows[i] ?? [];
    const chapter = cellToString(cells[idx[0]]);
    const text = cellToString(cells[idx[1]]);
    const optionA = cellToString(cells[idx[2]]);
    const optionB = cellToString(cells[idx[3]]);
    const optionC = cellToString(cells[idx[4]]);
    const optionD = cellToString(cells[idx[5]]);
    const answerRaw = cellToString(cells[idx[6]]);

    const empty = [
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
      chapter,
      text,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer: answerNum,
    });
  }

  return { valid, skipped };
}
