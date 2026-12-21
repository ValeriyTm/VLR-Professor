import {
  drizzle,
  type BetterSQLite3Database,
} from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import { eq, ne, asc, and } from 'drizzle-orm';
import { z } from 'zod';
import {
  questions,
  students,
  examSettings,
  gradeThresholds,
  examResults,
  teacherCredentials,
  appSettings,
} from './schema';
import { initDatabase } from './init';
import type { Language } from '../../shared/i18n';
import { mt } from '../../shared/i18n-dicts';

const dbSchema = {
  questions,
  students,
  examSettings,
  gradeThresholds,
  examResults,
  teacherCredentials,
  appSettings,
};

export type Db = BetterSQLite3Database<typeof dbSchema>;

export function createDb(dbPath: string): Db {
  initDatabase(dbPath);
  const sqlite = new Database(dbPath);
  sqlite.pragma('journal_mode = WAL');
  sqlite.pragma('foreign_keys = ON');
  return drizzle(sqlite, { schema: dbSchema });
}

// ---------- questions ----------

export const questionInputSchema = z.object({
  discipline: z.string().min(1),
  chapter: z.string().min(1),
  text: z.string().min(1),
  optionA: z.string().min(1),
  optionB: z.string().min(1),
  optionC: z.string().min(1),
  optionD: z.string().min(1),
  correctAnswer: z.number().int().min(1).max(4),
  note: z.string().optional(),
  image: z.string().optional(),
});
export type QuestionInput = z.infer<typeof questionInputSchema>;

export function replaceAllQuestions(db: Db, rows: QuestionInput[]): void {
  db.transaction((tx) => {
    tx.delete(questions).run();
    for (const r of rows) {
      tx.insert(questions).values(r).run();
    }
  });
}

export function listQuestions(
  db: Db,
  filters: { chapter?: string; discipline?: string } = {},
) {
  const conditions = [
    filters.chapter === undefined
      ? undefined
      : eq(questions.chapter, filters.chapter),
    filters.discipline === undefined
      ? undefined
      : eq(questions.discipline, filters.discipline),
  ].filter((c) => c !== undefined);
  return db
    .select()
    .from(questions)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(
      asc(questions.discipline),
      asc(questions.chapter),
      asc(questions.id),
    )
    .all();
}

export function updateQuestion(
  db: Db,
  id: number,
  input: QuestionInput,
): boolean {
  const v = questionInputSchema.parse(input);
  const res = db
    .update(questions)
    .set({ ...v, note: v.note ?? '', image: v.image ?? '' })
    .where(eq(questions.id, id))
    .run();
  return res.changes > 0;
}

export function createQuestion(db: Db, input: QuestionInput): number {
  const v = questionInputSchema.parse(input);
  const res = db
    .insert(questions)
    .values({ ...v, note: v.note ?? '', image: v.image ?? '' })
    .run();
  return Number(res.lastInsertRowid);
}

export function deleteQuestion(db: Db, id: number): boolean {
  const res = db.delete(questions).where(eq(questions.id, id)).run();
  return res.changes > 0;
}

function questionDedupeKey(r: {
  discipline: string;
  chapter: string;
  text: string;
}): string {
  const norm = (s: string) => s.trim().toLowerCase();
  return [norm(r.discipline), norm(r.chapter), norm(r.text)].join('|');
}

export function addQuestions(
  db: Db,
  rows: QuestionInput[],
  opts: { dedupe?: boolean } = {},
): { added: number; duplicates: number; duplicateIndexes: number[] } {
  let added = 0;
  let duplicates = 0;
  const duplicateIndexes: number[] = [];
  db.transaction((tx) => {
    const seen = opts.dedupe
      ? new Set(
          tx
            .select({
              discipline: questions.discipline,
              chapter: questions.chapter,
              text: questions.text,
            })
            .from(questions)
            .all()
            .map(questionDedupeKey),
        )
      : null;
    rows.forEach((r, i) => {
      const v = questionInputSchema.parse(r);
      const key = questionDedupeKey(v);
      if (seen?.has(key)) {
        duplicates += 1;
        duplicateIndexes.push(i);
        return;
      }
      seen?.add(key);
      tx.insert(questions).values(v).run();
      added += 1;
    });
  });
  return { added, duplicates, duplicateIndexes };
}

export function listChapters(db: Db, discipline?: string): string[] {
  const rows = db
    .selectDistinct({ chapter: questions.chapter })
    .from(questions)
    .where(
      discipline === undefined
        ? undefined
        : eq(questions.discipline, discipline),
    )
    .orderBy(asc(questions.chapter))
    .all();
  return rows.map((r) => r.chapter);
}

export function listDisciplines(db: Db): string[] {
  const rows = db
    .selectDistinct({ discipline: questions.discipline })
    .from(questions)
    .where(ne(questions.discipline, ''))
    .orderBy(asc(questions.discipline))
    .all();
  return rows.map((r) => r.discipline);
}

// ---------- students ----------

export const studentInputSchema = z.object({
  groupName: z.string().min(1),
  surname: z.string().min(1),
  name: z.string().min(1),
  patronymic: z.string().min(1),
});
export type StudentInput = z.infer<typeof studentInputSchema>;

export function addStudents(
  db: Db,
  rows: StudentInput[],
): { added: number; duplicates: number } {
  let added = 0;
  let duplicates = 0;
  db.transaction((tx) => {
    for (const r of rows) {
      const existing = tx
        .select({ id: students.id })
        .from(students)
        .where(
          and(
            eq(students.groupName, r.groupName),
            eq(students.surname, r.surname),
            eq(students.name, r.name),
            eq(students.patronymic, r.patronymic),
          ),
        )
        .get();
      if (existing) {
        duplicates += 1;
        continue;
      }
      tx.insert(students).values(r).run();
      added += 1;
    }
  });
  return { added, duplicates };
}

function findStudentDuplicate(db: Db, input: StudentInput, excludeId?: number) {
  const conditions = [
    eq(students.groupName, input.groupName),
    eq(students.surname, input.surname),
    eq(students.name, input.name),
    eq(students.patronymic, input.patronymic),
    excludeId === undefined ? undefined : ne(students.id, excludeId),
  ].filter((c) => c !== undefined);
  return db
    .select({ id: students.id })
    .from(students)
    .where(and(...conditions))
    .get();
}

export function createStudent(db: Db, input: StudentInput): number | null {
  const v = studentInputSchema.parse(input);
  if (findStudentDuplicate(db, v)) return null;
  const res = db.insert(students).values(v).run();
  return Number(res.lastInsertRowid);
}

export function updateStudent(
  db: Db,
  id: number,
  input: StudentInput,
): 'ok' | 'duplicate' | 'not_found' {
  const v = studentInputSchema.parse(input);
  const existing = getStudent(db, id);
  if (!existing) return 'not_found';
  if (findStudentDuplicate(db, v, id)) return 'duplicate';
  db.update(students)
    .set({
      groupName: v.groupName,
      surname: v.surname,
      name: v.name,
      patronymic: v.patronymic,
    })
    .where(eq(students.id, id))
    .run();
  return 'ok';
}

export function listGroups(db: Db): string[] {
  const rows = db
    .selectDistinct({ groupName: students.groupName })
    .from(students)
    .where(ne(students.groupName, ''))
    .orderBy(asc(students.groupName))
    .all();
  return rows.map((r) => r.groupName);
}

export function listStudents(db: Db) {
  return db
    .select()
    .from(students)
    .orderBy(asc(students.surname), asc(students.name))
    .all();
}

export function getStudent(db: Db, id: number) {
  return db.select().from(students).where(eq(students.id, id)).get();
}

export function deleteStudent(db: Db, id: number): boolean {
  const res = db.delete(students).where(eq(students.id, id)).run();
  return res.changes > 0;
}

export function setStudentPasswordHash(
  db: Db,
  id: number,
  hash: string | null,
): boolean {
  const res = db
    .update(students)
    .set({ passwordHash: hash })
    .where(eq(students.id, id))
    .run();
  return res.changes > 0;
}

// ---------- settings ----------

export const examSettingsSchema = z.object({
  questionCount: z.number().int().min(5).max(30),
  timeLimitMin: z.number().int().min(10).max(60),
  practiceQuestionCount: z.number().int().min(1).max(30),
});

export function getExamSettings(db: Db) {
  return db.select().from(examSettings).where(eq(examSettings.id, 1)).get();
}

export function setExamSettings(db: Db, input: unknown) {
  const v = examSettingsSchema.parse(input);
  db.update(examSettings)
    .set({
      questionCount: v.questionCount,
      timeLimitMin: v.timeLimitMin,
      practiceQuestionCount: v.practiceQuestionCount,
    })
    .where(eq(examSettings.id, 1))
    .run();
  return getExamSettings(db);
}

export function gradeThresholdsSchema(lang: Language = 'ru') {
  return z
    .object({
      grade5Percent: z.number().int().min(0).max(100),
      grade4Percent: z.number().int().min(0).max(100),
      grade3Percent: z.number().int().min(0).max(100),
    })
    .refine(
      (t) =>
        t.grade5Percent > t.grade4Percent && t.grade4Percent > t.grade3Percent,
      {
        message: mt(lang, 'settings.thresholdsOrder'),
      },
    );
}

export function getGradeThresholds(db: Db) {
  return db
    .select()
    .from(gradeThresholds)
    .where(eq(gradeThresholds.id, 1))
    .get();
}

export function setGradeThresholds(
  db: Db,
  input: unknown,
  lang: Language = 'ru',
) {
  const v = gradeThresholdsSchema(lang).parse(input);
  db.update(gradeThresholds)
    .set({
      grade5Percent: v.grade5Percent,
      grade4Percent: v.grade4Percent,
      grade3Percent: v.grade3Percent,
    })
    .where(eq(gradeThresholds.id, 1))
    .run();
  return getGradeThresholds(db);
}

// ---------- app settings ----------

export function getAppSetting(db: Db, key: string): string {
  return (
    db.select().from(appSettings).where(eq(appSettings.key, key)).get()
      ?.value ?? ''
  );
}

export function setAppSetting(db: Db, key: string, value: string): void {
  db.insert(appSettings)
    .values({ key, value })
    .onConflictDoUpdate({ target: appSettings.key, set: { value } })
    .run();
}

const UNIVERSITY_NAME_KEY = 'university_name';
export const universityNameSchema = z.string().max(200);

export function getUniversityName(db: Db): string {
  return getAppSetting(db, UNIVERSITY_NAME_KEY);
}

export function setUniversityName(db: Db, input: unknown): string {
  const v = universityNameSchema.parse(input);
  setAppSetting(db, UNIVERSITY_NAME_KEY, v);
  return v;
}

// ---------- teacher credentials ----------

export function getTeacherCredential(db: Db) {
  return db
    .select()
    .from(teacherCredentials)
    .where(eq(teacherCredentials.id, 1))
    .get();
}

export function setTeacherPasswordHash(db: Db, hash: string): void {
  db.insert(teacherCredentials)
    .values({ id: 1, passwordHash: hash, updatedAt: new Date().toISOString() })
    .onConflictDoUpdate({
      target: teacherCredentials.id,
      set: { passwordHash: hash, updatedAt: new Date().toISOString() },
    })
    .run();
}

export function ensureTeacherCredentialSeed(
  db: Db,
  envTeacherPassword: string | undefined,
  hashFn: (pw: string) => string,
): void {
  const row = getTeacherCredential(db);
  if (row?.passwordHash) return;
  if (!envTeacherPassword) {
    if (!row) {
      db.insert(teacherCredentials)
        .values({
          id: 1,
          passwordHash: null,
          updatedAt: new Date().toISOString(),
        })
        .run();
    }
    return;
  }
  setTeacherPasswordHash(db, hashFn(envTeacherPassword));
}

// ---------- exam results ----------

export const examResultInputSchema = z.object({
  studentId: z.number().int().positive(),
  discipline: z.string().default(''),
  score: z.number().int().min(0).max(100),
  grade: z.enum(['2', '3', '4', '5']).nullable(),
  status: z.enum(['passed', 'failed', 'left', 'cheated']),
  questionsJson: z.string(),
  createdAt: z.string().min(1),
});
export type ExamResultInput = z.input<typeof examResultInputSchema>;

export function insertExamResult(db: Db, input: ExamResultInput): number {
  const parsed = examResultInputSchema.parse(input);
  const student = getStudent(db, parsed.studentId);
  if (!student) throw new Error(`Student ${parsed.studentId} not found`);
  const row = {
    ...parsed,
    groupName: student.groupName,
    surname: student.surname,
    name: student.name,
    patronymic: student.patronymic,
  };
  const res = db.insert(examResults).values(row).run();
  return Number(res.lastInsertRowid);
}

export function listExamResultsByStudent(db: Db, studentId: number) {
  return db
    .select()
    .from(examResults)
    .where(eq(examResults.studentId, studentId))
    .orderBy(asc(examResults.id))
    .all()
    .reverse();
}

export function listAllExamResults(db: Db) {
  return db.select().from(examResults).orderBy(asc(examResults.id)).all();
}

// ---------- слияние статистики ----------

export interface MergedResultRow {
  studentId: number;
  discipline: string;
  groupName: string;
  surname: string;
  name: string;
  patronymic: string;
  score: number;
  grade: '2' | '3' | '4' | '5' | null;
  status: 'passed' | 'failed' | 'left' | 'cheated';
  questionsJson: string;
  createdAt: string;
}

function resultDedupeKey(r: {
  groupName: string;
  surname: string;
  name: string;
  patronymic: string;
  discipline: string;
  createdAt: string;
}): string {
  return [
    r.surname,
    r.name,
    r.patronymic,
    r.groupName,
    r.discipline,
    r.createdAt.slice(0, 16), // точность до минуты — как в выгрузке
  ].join('|');
}

export function findStudentIdByFio(
  db: Db,
  fio: { groupName: string; surname: string; name: string; patronymic: string },
): number | null {
  const row = db
    .select({ id: students.id })
    .from(students)
    .where(
      and(
        eq(students.groupName, fio.groupName),
        eq(students.surname, fio.surname),
        eq(students.name, fio.name),
        eq(students.patronymic, fio.patronymic),
      ),
    )
    .get();
  return row?.id ?? null;
}

export function mergeExamResults(
  db: Db,
  rows: Omit<MergedResultRow, 'studentId'>[],
): { added: number; duplicates: number } {
  const seen = new Set(listAllExamResults(db).map(resultDedupeKey));
  let added = 0;
  let duplicates = 0;
  db.transaction((tx) => {
    for (const r of rows) {
      const key = resultDedupeKey(r);
      if (seen.has(key)) {
        duplicates += 1;
        continue;
      }
      seen.add(key);
      const studentId = findStudentIdByFio(tx, r) ?? 0;
      tx.insert(examResults)
        .values({ ...r, studentId })
        .run();
      added += 1;
    }
  });
  return { added, duplicates };
}
