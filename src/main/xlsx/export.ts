import writeXlsxFile from 'write-excel-file/node';

type Cell = string | number | boolean | Date | null;

export async function exportRowsXlsx(
  path: string,
  header: string[],
  rows: Cell[][],
): Promise<void> {
  await writeXlsxFile([[...header], ...rows]).toFile(path);
}

// ---------- форматирование статистики ----------

export const STATUS_LABELS: Record<string, string> = {
  passed: 'сдан',
  failed: 'не сдан',
  left: 'покинул',
  cheated: 'списывал',
};

export function statusLabel(status: string): string {
  return STATUS_LABELS[status] ?? status;
}

export function formatDateRu(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, '0');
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

export function formatQuestionsReadable(json: string): string {
  let data: { questions?: StoredQuestion[] };
  try {
    data = JSON.parse(json);
  } catch {
    return json;
  }
  const qs = data.questions;
  if (!Array.isArray(qs)) return json;
  return qs
    .map((q, i) => {
      const lines = [
        `${i + 1}. ${q.text}`,
        ...q.options.map((o) => `${o.key}: ${o.text}${o.correct ? ' ✓' : ''}`),
        `Правильный ответ: ${q.options.find((o) => o.correct)?.key ?? '—'}`,
        `Ответ студента: ${q.answer ?? '—'}`,
      ];
      return lines.join('\n');
    })
    .join('\n\n');
}
