import {
  sqliteTable,
  integer,
  text,
  uniqueIndex,
} from 'drizzle-orm/sqlite-core';

export const questions = sqliteTable('questions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  discipline: text('discipline').notNull().default(''),
  chapter: text('chapter').notNull(),
  text: text('text').notNull(),
  note: text('note').notNull().default(''),
  image: text('image').notNull().default(''),
  optionA: text('option_a').notNull(),
  optionB: text('option_b').notNull(),
  optionC: text('option_c').notNull(),
  optionD: text('option_d').notNull(),
  correctAnswer: integer('correct_answer').notNull(),
});

export const students = sqliteTable(
  'students',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    groupName: text('group_name').notNull(),
    surname: text('surname').notNull(),
    name: text('name').notNull(),
    patronymic: text('patronymic').notNull(),
    passwordHash: text('password_hash'),
  },
  (t) => [
    uniqueIndex('students_fio_group_unique').on(
      t.groupName,
      t.surname,
      t.name,
      t.patronymic,
    ),
  ],
);

export const examSettings = sqliteTable('exam_settings', {
  id: integer('id').primaryKey(),
  questionCount: integer('question_count').notNull(),
  timeLimitMin: integer('time_limit_min').notNull(),
  practiceQuestionCount: integer('practice_question_count').notNull(),
});

export const gradeThresholds = sqliteTable('grade_thresholds', {
  id: integer('id').primaryKey(),
  grade5Percent: integer('grade_5_percent').notNull(),
  grade4Percent: integer('grade_4_percent').notNull(),
  grade3Percent: integer('grade_3_percent').notNull(),
});

export const teacherCredentials = sqliteTable('teacher_credentials', {
  id: integer('id').primaryKey(),
  passwordHash: text('password_hash'),
  updatedAt: text('updated_at').notNull(),
});

export const appSettings = sqliteTable('app_settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull().default(''),
});

export const examResults = sqliteTable('exam_results', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  studentId: integer('student_id').notNull(),
  discipline: text('discipline').notNull().default(''),
  groupName: text('group_name').notNull(),
  surname: text('surname').notNull(),
  name: text('name').notNull(),
  patronymic: text('patronymic').notNull(),
  score: integer('score').notNull(),
  grade: text('grade'),
  status: text('status').notNull(),
  questionsJson: text('questions_json').notNull(),
  createdAt: text('created_at').notNull(),
});
