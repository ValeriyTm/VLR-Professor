import Database from 'better-sqlite3';

const DDL = `
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  discipline TEXT NOT NULL DEFAULT '',
  chapter TEXT NOT NULL,
  text TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer INTEGER NOT NULL CHECK (correct_answer BETWEEN 1 AND 4)
);

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  group_name TEXT NOT NULL,
  surname TEXT NOT NULL,
  name TEXT NOT NULL,
  patronymic TEXT NOT NULL,
  password_hash TEXT
);
CREATE UNIQUE INDEX IF NOT EXISTS students_fio_group_unique
  ON students (group_name, surname, name, patronymic);

CREATE TABLE IF NOT EXISTS exam_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  question_count INTEGER NOT NULL,
  time_limit_min INTEGER NOT NULL,
  practice_question_count INTEGER NOT NULL DEFAULT 10
);

CREATE TABLE IF NOT EXISTS grade_thresholds (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  grade_5_percent INTEGER NOT NULL,
  grade_4_percent INTEGER NOT NULL,
  grade_3_percent INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS teacher_credentials (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  password_hash TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS exam_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  discipline TEXT NOT NULL DEFAULT '',
  group_name TEXT NOT NULL,
  surname TEXT NOT NULL,
  name TEXT NOT NULL,
  patronymic TEXT NOT NULL,
  score INTEGER NOT NULL,
  grade TEXT,
  status TEXT NOT NULL CHECK (status IN ('passed','failed','left','cheated')),
  questions_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS exam_results_student_idx
  ON exam_results (student_id);
`;

export function initDatabase(dbPath: string): void {
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.exec(DDL);
  // Дополнение существующих БД, созданных до появления колонок
  // discipline/note/image (миграционного фреймворка нет — guarded ALTER).
  const questionCols = new Set(
    (
      db.prepare('PRAGMA table_info(questions)').all() as { name: string }[]
    ).map((c) => c.name),
  );
  if (!questionCols.has('discipline')) {
    db.exec(
      `ALTER TABLE questions ADD COLUMN discipline TEXT NOT NULL DEFAULT ''`,
    );
  }
  if (!questionCols.has('note')) {
    db.exec(`ALTER TABLE questions ADD COLUMN note TEXT NOT NULL DEFAULT ''`);
  }
  if (!questionCols.has('image')) {
    db.exec(`ALTER TABLE questions ADD COLUMN image TEXT NOT NULL DEFAULT ''`);
  }
  const resultCols = new Set(
    (
      db.prepare('PRAGMA table_info(exam_results)').all() as {
        name: string;
      }[]
    ).map((c) => c.name),
  );
  if (!resultCols.has('discipline')) {
    db.exec(
      `ALTER TABLE exam_results ADD COLUMN discipline TEXT NOT NULL DEFAULT ''`,
    );
  }
  const settingsCols = new Set(
    (
      db.prepare('PRAGMA table_info(exam_settings)').all() as {
        name: string;
      }[]
    ).map((c) => c.name),
  );
  if (!settingsCols.has('practice_question_count')) {
    db.exec(
      `ALTER TABLE exam_settings ADD COLUMN practice_question_count INTEGER NOT NULL DEFAULT 10`,
    );
  }
  db.prepare(
    `INSERT OR IGNORE INTO exam_settings
       (id, question_count, time_limit_min, practice_question_count)
     VALUES (1, 10, 30, 10)`,
  ).run();
  db.prepare(
    `INSERT OR IGNORE INTO grade_thresholds
       (id, grade_5_percent, grade_4_percent, grade_3_percent)
     VALUES (1, 90, 75, 60)`,
  ).run();
  db.close();
}
