import { readSheet } from 'read-excel-file/node';
import { mergeExamResults, type Db, type MergedResultRow } from '../db/repo';
import type { SkippedRow } from './questions';

const REQUIRED_HEADER = [
  'Фамилия',
  'Имя',
  'Отчество',
  'Группа',
  'Статус',
  'Дата',
] as const;

const STATUS_REVERSE: Record<string, MergedResultRow['status']> = {
  сдан: 'passed',
  'не сдан': 'failed',
  покинул: 'left',
  списывал: 'cheated',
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

// «дд.мм.гггг чч:мм» (с опциональными секундами) → ISO
function parseDateRu(raw: string): string | null {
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
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

export function parseResultsSheet(rows: unknown[][]): ParsedResults {
  const header = (rows[0] ?? []).map(cellToString);
  const missing = REQUIRED_HEADER.filter((col) => !header.includes(col));
  if (missing.length > 0) {
    throw new Error(
      `Файл не является выгрузкой статистики. Отсутствуют колонки: ${missing.join(', ')}`,
    );
  }
  const col = (name: string) => header.indexOf(name);
  const idx = {
    surname: col('Фамилия'),
    name: col('Имя'),
    patronymic: col('Отчество'),
    groupName: col('Группа'),
    discipline: col('Дисциплина'),
    score: col('Баллы (%)'),
    grade: col('Оценка'),
    status: col('Статус'),
    questions: col('Вопросы'),
    questionsJson: col('Вопросы (JSON)'),
    date: col('Дата'),
  };

  const valid: Omit<MergedResultRow, 'studentId'>[] = [];
  const skipped: SkippedRow[] = [];

  for (let i = 1; i < rows.length; i++) {
    const rowNumber = i + 1;
    const cells = rows[i] ?? [];
    const get = (ix: number) => (ix === -1 ? '' : cellToString(cells[ix]));

    const surname = get(idx.surname);
    const name = get(idx.name);
    const patronymic = get(idx.patronymic);
    const groupName = get(idx.groupName);
    const disciplineRaw = get(idx.discipline);
    const discipline = disciplineRaw === '—' ? '' : disciplineRaw;
    const scoreRaw = get(idx.score);
    const gradeRaw = get(idx.grade);
    const statusRaw = get(idx.status).toLowerCase();
    const questionsJson = get(idx.questionsJson) || get(idx.questions);
    const createdAt = parseDateRu(get(idx.date));

    const fail = (reason: string) => skipped.push({ row: rowNumber, reason });

    if (!surname || !name || !patronymic || !groupName) {
      fail('Есть пустые поля ФИО/группы');
      continue;
    }
    const score = Number(scoreRaw);
    if (
      scoreRaw === '' ||
      !Number.isInteger(score) ||
      score < 0 ||
      score > 100
    ) {
      fail('«Баллы (%)» должно быть целым 0–100');
      continue;
    }
    const grade = gradeRaw === '' || gradeRaw === '—' ? null : gradeRaw;
    if (grade !== null && !GRADE_VALUES.has(grade)) {
      fail('«Оценка» должна быть 2–5 или пустой');
      continue;
    }
    const status = STATUS_REVERSE[statusRaw];
    if (!status) {
      fail(`Неизвестный статус «${statusRaw}»`);
      continue;
    }
    if (!createdAt) {
      fail('«Дата» должна быть в формате дд.мм.гггг чч:мм');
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
): Promise<ImportStatsResult> {
  const sheet = await readSheet(path);
  const { valid, skipped } = parseResultsSheet(sheet);
  if (valid.length === 0) {
    throw new Error('В файле нет валидных строк статистики');
  }
  const { added, duplicates } = mergeExamResults(db, valid);
  return { added, duplicates, skipped: skipped.length };
}
