import type { IpcMainLike } from './ipc-types';
import {
  questionInputSchema,
  studentInputSchema,
  examResultInputSchema,
  replaceAllQuestions,
  listQuestions,
  listChapters,
  addStudents,
  listStudents,
  getStudent,
  deleteStudent,
  setStudentPasswordHash,
  setExamSettings,
  getExamSettings,
  setGradeThresholds,
  getGradeThresholds,
  insertExamResult,
  listExamResultsByStudent,
  listAllExamResults,
  type Db,
} from '../db/repo';
import { examSettingsSchema, gradeThresholdsSchema } from '../db/repo';
import {
  hashPassword,
  verifyPassword,
  validatePasswordLength,
  verifyTeacherPassword,
  changeTeacherPassword,
} from '../auth/passwords';
import { importQuestionsFile, writeQuestionsTemplate } from '../xlsx/import';
import { importStudentsFile, writeStudentsTemplate } from '../xlsx/students-io';
import { exportRowsXlsx } from '../xlsx/export';
import { z } from 'zod';

export interface FileDialogs {
  pickXlsx(): Promise<string | null>;
  saveXlsx(defaultName: string): Promise<string | null>;
}

export interface IpcDeps {
  db: Db;
  env: { TEACHER_PASSWORD?: string; MASTER_PASSWORD?: string };
  files?: FileDialogs;
}

const studentPasswordSchema = z.object({
  studentId: z.number().int().positive(),
  password: z.string(),
});

const changeTeacherPasswordSchema = z.object({
  current: z.string(),
  next: z.string(),
});

export function registerIpcHandlers(ipc: IpcMainLike, deps: IpcDeps): void {
  const { db, env } = deps;

  ipc.handle('ping', () => 'pong');

  // questions
  ipc.handle('db:questions:replaceAll', (_e, rows: unknown) => {
    replaceAllQuestions(db, z.array(questionInputSchema).parse(rows));
  });
  ipc.handle('db:questions:list', (_e, chapter?: string) =>
    listQuestions(db, chapter),
  );
  ipc.handle('db:questions:chapters', () => listChapters(db));

  // students
  ipc.handle('db:students:add', (_e, rows: unknown) =>
    addStudents(db, z.array(studentInputSchema).parse(rows)),
  );
  ipc.handle('db:students:list', () => listStudents(db));
  ipc.handle('db:students:get', (_e, id: number) => getStudent(db, id));
  ipc.handle('db:students:delete', (_e, id: number) => deleteStudent(db, id));
  ipc.handle(
    'db:students:setPasswordHash',
    (_e, id: number, hash: string | null) =>
      setStudentPasswordHash(db, id, hash),
  );

  // settings
  ipc.handle('db:settings:getExam', () => getExamSettings(db));
  ipc.handle('db:settings:setExam', (_e, input: unknown) =>
    setExamSettings(db, examSettingsSchema.parse(input)),
  );
  ipc.handle('db:settings:getThresholds', () => getGradeThresholds(db));
  ipc.handle('db:settings:setThresholds', (_e, input: unknown) =>
    setGradeThresholds(db, gradeThresholdsSchema.parse(input)),
  );

  // results
  ipc.handle('db:results:add', (_e, input: unknown) =>
    insertExamResult(db, examResultInputSchema.parse(input)),
  );
  ipc.handle('db:results:listByStudent', (_e, studentId: number) =>
    listExamResultsByStudent(db, studentId),
  );
  ipc.handle('db:results:listAll', () => listAllExamResults(db));

  // files & question import
  ipc.handle('files:pickXlsx', () => deps.files?.pickXlsx() ?? null);
  ipc.handle(
    'files:saveXlsx',
    (_e, defaultName: string) =>
      deps.files?.saveXlsx(String(defaultName ?? 'questions.xlsx')) ?? null,
  );
  ipc.handle('questions:importFile', (_e, path: string) =>
    importQuestionsFile(String(path), db),
  );
  ipc.handle('questions:downloadTemplate', (_e, path: string) =>
    writeQuestionsTemplate(String(path)),
  );
  ipc.handle('students:importFile', (_e, path: string) =>
    importStudentsFile(String(path), db),
  );
  ipc.handle('students:downloadTemplate', (_e, path: string) =>
    writeStudentsTemplate(String(path)),
  );
  ipc.handle('results:exportXlsx', async (_e, path: string) => {
    const rows = listAllExamResults(db).map((r) => [
      r.id,
      r.studentId,
      r.groupName,
      r.surname,
      r.name,
      r.patronymic,
      r.score,
      r.grade,
      r.status,
      r.questionsJson,
      r.createdAt,
    ]);
    await exportRowsXlsx(
      String(path),
      [
        'id',
        'student_id',
        'group_name',
        'surname',
        'name',
        'patronymic',
        'score',
        'grade',
        'status',
        'questions_json',
        'created_at',
      ],
      rows,
    );
  });

  // auth
  ipc.handle('auth:verifyTeacherPassword', (_e, input: string) =>
    verifyTeacherPassword(db, env, String(input ?? '')),
  );
  ipc.handle('auth:changeTeacherPassword', (_e, payload: unknown) => {
    const { current, next } = changeTeacherPasswordSchema.parse(payload);
    return changeTeacherPassword(db, env, current, next);
  });
  ipc.handle('auth:setStudentPassword', (_e, payload: unknown) => {
    const { studentId, password } = studentPasswordSchema.parse(payload);
    if (!validatePasswordLength(password)) return false;
    return setStudentPasswordHash(db, studentId, hashPassword(password));
  });
  ipc.handle('auth:verifyStudentPassword', (_e, payload: unknown) => {
    const { studentId, password } = studentPasswordSchema.parse(payload);
    const student = getStudent(db, studentId);
    if (!student) return 'wrong' as const;
    if (!student.passwordHash) return 'no_password' as const;
    return verifyPassword(password, student.passwordHash)
      ? ('ok' as const)
      : ('wrong' as const);
  });
  ipc.handle('auth:resetStudentPassword', (_e, studentId: number) =>
    setStudentPasswordHash(db, studentId, null),
  );
}
