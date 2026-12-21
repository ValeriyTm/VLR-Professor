import type { Language } from './i18n';

/** Заголовки колонок xlsx по языкам (экспорт/шаблоны). */
export const QUESTION_XLSX_HEADERS: Record<Language, readonly string[]> = {
  ru: [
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
  ],
  en: [
    'Discipline',
    'Chapter',
    'Question',
    'A',
    'B',
    'C',
    'D',
    'Correct answer',
    'Note',
    'Image',
  ],
};

export const STUDENT_XLSX_HEADERS: Record<Language, readonly string[]> = {
  ru: ['Группа', 'Фамилия', 'Имя', 'Отчество'],
  en: ['Group', 'Surname', 'Name', 'Patronymic'],
};

export const STATS_XLSX_HEADERS: Record<Language, readonly string[]> = {
  ru: [
    'ID',
    'ID студента',
    'Группа',
    'Дисциплина',
    'Фамилия',
    'Имя',
    'Отчество',
    'Баллы (%)',
    'Оценка',
    'Статус',
    'Вопросы',
    'Вопросы (JSON)',
    'Дата',
  ],
  en: [
    'ID',
    'Student ID',
    'Group',
    'Discipline',
    'Surname',
    'Name',
    'Patronymic',
    'Score (%)',
    'Grade',
    'Status',
    'Questions',
    'Questions (JSON)',
    'Date',
  ],
};

/** Строки main-процесса: ошибки импорта, причины пропуска, статусы. */
export const MAIN_DICT: Record<Language, Record<string, string>> = {
  ru: {
    'xlsx.missingColumns': 'Отсутствуют колонки: {cols}',
    'xlsx.q.noValidRows': 'В файле нет валидных строк с вопросами',
    'xlsx.q.skipEmpty': 'Есть пустые поля',
    'xlsx.q.skipAnswer': '«Правильный ответ» должен быть целым числом 1–4',
    'xlsx.q.skipDuplicate': 'дубликат',

    'xlsx.s.noValidRows': 'В файле нет валидных строк со студентами',
    'xlsx.s.skipEmpty': 'Есть пустые поля',

    'xlsx.r.notStatsFile':
      'Файл не является выгрузкой статистики. Отсутствуют колонки: {cols}',
    'xlsx.r.noValidRows': 'В файле нет валидных строк статистики',
    'xlsx.r.skipEmptyFio': 'Есть пустые поля ФИО/группы',
    'xlsx.r.skipScore': '«Баллы (%)» должно быть целым 0–100',
    'xlsx.r.skipGrade': '«Оценка» должна быть 2–5 или пустой',
    'xlsx.r.skipStatus': 'Неизвестный статус «{status}»',
    'xlsx.r.skipDate':
      '«Дата» должна быть в формате дд.мм.гггг чч:мм или YYYY-MM-DD HH:mm',
    'xlsx.r.status.passed': 'сдан',
    'xlsx.r.status.failed': 'не сдан',
    'xlsx.r.status.left': 'покинул',
    'xlsx.r.status.cheated': 'списывал',
    'xlsx.r.correctAnswer': 'Правильный ответ:',
    'xlsx.r.studentAnswer': 'Ответ студента:',

    'dialog.imagesFilter': 'Изображения',
    'settings.thresholdsOrder': 'Пороги должны строго убывать: 5 > 4 > 3',
  },
  en: {
    'xlsx.missingColumns': 'Missing columns: {cols}',
    'xlsx.q.noValidRows': 'The file has no valid question rows',
    'xlsx.q.skipEmpty': 'Empty fields',
    'xlsx.q.skipAnswer': '"Correct answer" must be an integer 1–4',
    'xlsx.q.skipDuplicate': 'duplicate',

    'xlsx.s.noValidRows': 'The file has no valid student rows',
    'xlsx.s.skipEmpty': 'Empty fields',

    'xlsx.r.notStatsFile':
      'File is not a statistics export. Missing columns: {cols}',
    'xlsx.r.noValidRows': 'The file has no valid statistics rows',
    'xlsx.r.skipEmptyFio': 'Empty name/group fields',
    'xlsx.r.skipScore': '"Score (%)" must be an integer 0–100',
    'xlsx.r.skipGrade': '"Grade" must be 2–5 or empty',
    'xlsx.r.skipStatus': 'Unknown status "{status}"',
    'xlsx.r.skipDate':
      '"Date" must be in DD.MM.YYYY HH:mm or YYYY-MM-DD HH:mm format',
    'xlsx.r.status.passed': 'passed',
    'xlsx.r.status.failed': 'failed',
    'xlsx.r.status.left': 'left',
    'xlsx.r.status.cheated': 'cheated',
    'xlsx.r.correctAnswer': 'Correct answer:',
    'xlsx.r.studentAnswer': 'Student answer:',

    'dialog.imagesFilter': 'Images',
    'settings.thresholdsOrder': 'Thresholds must strictly decrease: 5 > 4 > 3',
  },
};

export type MainDictKey = keyof (typeof MAIN_DICT)['ru'];

export function mt(
  lang: Language,
  key: MainDictKey,
  params?: Record<string, string | number>,
): string {
  let s = MAIN_DICT[lang][key] ?? MAIN_DICT.ru[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      s = s.replaceAll(`{${k}}`, String(v));
    }
  }
  return s;
}
