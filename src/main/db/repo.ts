import {
  drizzle,
  type BetterSQLite3Database,
} from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import { eq, asc, and } from 'drizzle-orm';
import { z } from 'zod';
import {
  questions,
  students,
  examSettings,
  gradeThresholds,
  examResults,
  teacherCredentials,
} from './schema';
import { initDatabase } from './init';

const dbSchema = {
  questions,
  students,
  examSettings,
  gradeThresholds,
  examResults,
  teacherCredentials,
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
  chapter: z.string().min(1),
  text: z.string().min(1),
  optionA: z.string().min(1),
  optionB: z.string().min(1),
  optionC: z.string().min(1),
  optionD: z.string().min(1),
  correctAnswer: z.number().int().min(1).max(4),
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

export function listQuestions(db: Db, chapter?: string) {
  if (chapter === undefined) {
    return db
      .select()
      .from(questions)
      .orderBy(asc(questions.chapter), asc(questions.id))
      .all();
  }
  return db
    .select()
    .from(questions)
    .where(eq(questions.chapter, chapter))
    .orderBy(asc(questions.id))
    .all();
}

export function listChapters(db: Db): string[] {
  const rows = db
    .selectDistinct({ chapter: questions.chapter })
    .from(questions)
    .orderBy(asc(questions.chapter))
    .all();
  return rows.map((r) => r.chapter);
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
});

export function getExamSettings(db: Db) {
  return db.select().from(examSettings).where(eq(examSettings.id, 1)).get();
}

export function setExamSettings(db: Db, input: unknown) {
  const v = examSettingsSchema.parse(input);
  db.update(examSettings)
    .set({ questionCount: v.questionCount, timeLimitMin: v.timeLimitMin })
    .where(eq(examSettings.id, 1))
    .run();
  return getExamSettings(db);
}

export const gradeThresholdsSchema = z
  .object({
    grade5Percent: z.number().int().min(0).max(100),
    grade4Percent: z.number().int().min(0).max(100),
    grade3Percent: z.number().int().min(0).max(100),
  })
  .refine(
    (t) =>
      t.grade5Percent > t.grade4Percent && t.grade4Percent > t.grade3Percent,
    {
      message: 'Пороги должны строго убывать: 5 > 4 > 3',
    },
  );

export function getGradeThresholds(db: Db) {
  return db
    .select()
    .from(gradeThresholds)
    .where(eq(gradeThresholds.id, 1))
    .get();
}

export function setGradeThresholds(db: Db, input: unknown) {
  const v = gradeThresholdsSchema.parse(input);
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
  score: z.number().int().min(0).max(100),
  grade: z.enum(['2', '3', '4', '5']).nullable(),
  status: z.enum(['passed', 'failed', 'left', 'cheated']),
  questionsJson: z.string(),
  createdAt: z.string().min(1),
});
export type ExamResultInput = z.infer<typeof examResultInputSchema>;

export function insertExamResult(db: Db, input: ExamResultInput): number {
  const student = getStudent(db, input.studentId);
  if (!student) throw new Error(`Student ${input.studentId} not found`);
  const row = {
    ...input,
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
