import { randomInt } from 'node:crypto';
import type { QuestionRecord } from '../../shared/types';
import type { GradeThresholds } from '../../shared/types';
import type { OptionKey, PublicOption } from './types';

export type Rng = () => number;

const defaultRng: Rng = () => randomInt(0, 0x1_0000_0000) / 0x1_0000_0000;

export function shuffle<T>(items: T[], rng: Rng = defaultRng): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function sampleQuestions<T>(
  items: T[],
  count: number,
  rng: Rng = defaultRng,
): T[] {
  if (items.length === 0) throw new Error('Question bank is empty');
  return shuffle(items, rng).slice(0, Math.min(count, items.length));
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export interface ServerOption {
  key: OptionKey;
  text: string;
  correct: boolean;
}

export interface ServerQuestion {
  id: number;
  chapter: string;
  text: string;
  image: string;
  options: ServerOption[];
}

export function buildServerQuestion(q: QuestionRecord): ServerQuestion {
  const raw = [
    { text: q.optionA, correct: q.correctAnswer === 1 },
    { text: q.optionB, correct: q.correctAnswer === 2 },
    { text: q.optionC, correct: q.correctAnswer === 3 },
    { text: q.optionD, correct: q.correctAnswer === 4 },
  ];
  // перемешиваем порядок вариантов, буквы A–D назначаем по новой позиции
  const shuffled = shuffle(raw);
  return {
    id: q.id,
    chapter: q.chapter,
    text: q.text,
    image: q.image ?? '',
    options: shuffled.map((o, i) => ({
      key: OPTION_KEYS[i],
      text: o.text,
      correct: o.correct,
    })),
  };
}

export function toPublicOptions(options: ServerOption[]): PublicOption[] {
  return options.map(({ key, text }) => ({ key, text }));
}

export function correctKeyOf(q: ServerQuestion): OptionKey {
  const opt = q.options.find((o) => o.correct);
  if (!opt) throw new Error(`Question ${q.id} has no correct option`);
  return opt.key;
}

export function gradeFor(
  percent: number,
  t: GradeThresholds,
): '2' | '3' | '4' | '5' {
  if (percent >= t.grade5Percent) return '5';
  if (percent >= t.grade4Percent) return '4';
  if (percent >= t.grade3Percent) return '3';
  return '2';
}

export function computeScore(
  questions: ServerQuestion[],
  answers: Record<number, OptionKey>,
): { correct: number; total: number; percent: number } {
  const total = questions.length;
  let correct = 0;
  for (const q of questions) {
    const answer = answers[q.id];
    if (answer !== undefined && answer === correctKeyOf(q)) correct += 1;
  }
  const percent = total === 0 ? 0 : Math.ceil((correct / total) * 100);
  return { correct, total, percent };
}
