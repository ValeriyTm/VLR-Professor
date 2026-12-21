import writeXlsxFile from 'write-excel-file/node';
import type { Language } from '../../shared/i18n';
import { mt, type MainDictKey } from '../../shared/i18n-dicts';

type Cell = string | number | boolean | Date | null;

export async function exportRowsXlsx(
  path: string,
  header: string[],
  rows: Cell[][],
): Promise<void> {
  await writeXlsxFile([[...header], ...rows]).toFile(path);
}

// ---------- форматирование статистики ----------

const KNOWN_STATUSES = ['passed', 'failed', 'left', 'cheated'] as const;

export function statusLabel(status: string, lang: Language = 'ru'): string {
  if ((KNOWN_STATUSES as readonly string[]).includes(status)) {
    return mt(lang, `xlsx.r.status.${status}` as MainDictKey);
  }
  return status;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** ru: «дд.мм.гггг чч:мм», en: «YYYY-MM-DD HH:mm» (локальное время). */
export function formatDate(iso: string, lang: Language = 'ru'): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  if (lang === 'en') {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

interface StoredOption {
  key: string;
  text: string;
  correct: boolean;
}
interface StoredQuestion {
  id: number;
  chapter: string;
  text: string;
  options: StoredOption[];
  answer: string | null;
}

export function formatQuestionsReadable(
  json: string,
  lang: Language = 'ru',
): string {
  let data: { questions?: StoredQuestion[] };
  try {
    data = JSON.parse(json);
  } catch {
    return json;
  }
  const qs = data.questions;
  if (!Array.isArray(qs)) return json;
  const correctLabel = mt(lang, 'xlsx.r.correctAnswer');
  const answerLabel = mt(lang, 'xlsx.r.studentAnswer');
  return qs
    .map((q, i) => {
      const lines = [
        `${i + 1}. ${q.text}`,
        ...q.options.map((o) => `${o.key}: ${o.text}${o.correct ? ' ✓' : ''}`),
        `${correctLabel} ${q.options.find((o) => o.correct)?.key ?? '—'}`,
        `${answerLabel} ${q.answer ?? '—'}`,
      ];
      return lines.join('\n');
    })
    .join('\n\n');
}
