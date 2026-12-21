import type { IpcMainLike } from './ipc-types';
import {
  questionInputSchema,
  studentInputSchema,
  examResultInputSchema,
  replaceAllQuestions,
  updateQuestion,
  deleteQuestion,
  createQuestion,
  listQuestions,
  listChapters,
  listDisciplines,
  addStudents,
  createStudent,
  updateStudent,
  listGroups,
  listStudents,
  getStudent,
  deleteStudent,
  setStudentPasswordHash,
  setExamSettings,
  getExamSettings,
  setGradeThresholds,
  getGradeThresholds,
  getUniversityName,
  setUniversityName,
  insertExamResult,
  listExamResultsByStudent,
  listAllExamResults,
  type Db,
} from '../db/repo';
import { examSettingsSchema, universityNameSchema } from '../db/repo';
import {
  hashPassword,
  verifyPassword,
  validatePasswordLength,
  verifyTeacherPassword,
  changeTeacherPassword,
  teacherPasswordState,
  setInitialTeacherPassword,
} from '../auth/passwords';
import {
  importQuestionsFile,
  pruneOrphanImages,
  writeQuestionsTemplate,
} from '../xlsx/import';
import { writeQuestionsSheet } from '../xlsx/questions';
import { storeQuestionImage } from '../images';
import { importStudentsFile, writeStudentsTemplate } from '../xlsx/students-io';
import { writeStudentsSheet } from '../xlsx/students';
import { importStatsFile } from '../xlsx/results-merge';
import {
  exportRowsXlsx,
  statusLabel,
  formatDate,
  formatQuestionsReadable,
} from '../xlsx/export';
import { STATS_XLSX_HEADERS } from '../../shared/i18n-dicts';
import { LANGUAGE_SETTING_KEY, resolveLanguage } from '../../shared/i18n';
import { getAppSetting, setAppSetting } from '../db/repo';
import { currentLanguage } from '../i18n';
import { SessionStore } from '../exam/sessions';
import { z } from 'zod';
import type { AppInfo, AppPaths } from '../../shared/types';

export interface FileDialogs {
  pickXlsx(): Promise<string | null>;
  pickDirectory(): Promise<string | null>;
  pickImage(): Promise<string | null>;
  saveXlsx(defaultName: string): Promise<string | null>;
}

export interface WindowLike {
  minimize(): void;
  maximize(): void;
  unmaximize(): void;
  isMaximized(): boolean;
  close(): void;
  setFullScreen(fullscreen: boolean): void;
  isFullScreen(): boolean;
  webContents: {
    reload(): void;
    send(channel: string, ...args: unknown[]): void;
  };
}

export interface IpcDeps {
  db: Db;
  env: { TEACHER_PASSWORD?: string };
  files?: FileDialogs;
  examStore?: SessionStore;
  window?: WindowLike;
  appInfo?: AppInfo;
  imagesDir?: string;
  paths?: AppPaths;
  openExternal?: (url: string) => void;
  /** Локаль ОС для детекта языка при первом запуске. */
  systemLocale?: string;
}

const studentPasswordSchema = z.object({
  studentId: z.number().int().positive(),
  password: z.string(),
});

const changeTeacherPasswordSchema = z.object({
  current: z.string(),
  next: z.string(),
});

const examCreateSchema = z.object({
  studentId: z.number().int().positive(),
  discipline: z.string().min(1),
});

const examCreatePracticeSchema = z.object({
  discipline: z.string().min(1),
  chapter: z.string().min(1),
});

const optionKeySchema = z.enum(['A', 'B', 'C', 'D']);

const examFinishSchema = z.object({
  sessionId: z.string().min(1),
  answers: z.record(z.string(), optionKeySchema),
  reason: z.enum(['completed', 'left', 'cheated']),
});

const examViolationSchema = z.object({
  sessionId: z.string().min(1),
  answers: z.record(z.string(), optionKeySchema).optional(),
});

const examSessionIdSchema = z.object({
  sessionId: z.string().min(1),
});

export function registerIpcHandlers(ipc: IpcMainLike, deps: IpcDeps): void {
  const { db, env } = deps;
  const examStore = deps.examStore ?? new SessionStore(db);

  ipc.handle('ping', () => 'pong');

  // questions
  ipc.handle('db:questions:replaceAll', (_e, rows: unknown) => {
    replaceAllQuestions(db, z.array(questionInputSchema).parse(rows));
  });
  ipc.handle('db:questions:list', (_e, chapter?: string, discipline?: string) =>
    listQuestions(db, { chapter, discipline }),
  );
  ipc.handle('db:questions:chapters', (_e, discipline?: string) =>
    listChapters(db, discipline),
  );
  ipc.handle('db:questions:disciplines', () => listDisciplines(db));
  ipc.handle('db:questions:update', (_e, id: number, input: unknown) => {
    const ok = updateQuestion(db, Number(id), questionInputSchema.parse(input));
    if (ok && deps.imagesDir) pruneOrphanImages(db, deps.imagesDir);
    return ok;
  });
  ipc.handle('db:questions:delete', (_e, id: number) => {
    const ok = deleteQuestion(db, Number(id));
    if (ok && deps.imagesDir) pruneOrphanImages(db, deps.imagesDir);
    return ok;
  });
  ipc.handle('db:questions:create', (_e, input: unknown) =>
    createQuestion(db, questionInputSchema.parse(input)),
  );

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
  ipc.handle('db:students:update', (_e, id: number, input: unknown) =>
    updateStudent(db, Number(id), studentInputSchema.parse(input)),
  );
  ipc.handle('db:students:create', (_e, input: unknown) =>
    createStudent(db, studentInputSchema.parse(input)),
  );
  ipc.handle('db:students:groups', () => listGroups(db));

  // settings
  ipc.handle('db:settings:getExam', () => getExamSettings(db));
  ipc.handle('db:settings:setExam', (_e, input: unknown) =>
    setExamSettings(db, examSettingsSchema.parse(input)),
  );
  ipc.handle('db:settings:getThresholds', () => getGradeThresholds(db));
  ipc.handle('db:settings:setThresholds', (_e, input: unknown) =>
    setGradeThresholds(db, input, currentLanguage(db, deps.systemLocale)),
  );
  ipc.handle('db:settings:getUniversityName', () => getUniversityName(db));
  ipc.handle('db:settings:setUniversityName', (_e, input: unknown) =>
    setUniversityName(db, universityNameSchema.parse(input)),
  );
  ipc.handle('db:settings:getLanguage', () =>
    resolveLanguage(getAppSetting(db, LANGUAGE_SETTING_KEY), deps.systemLocale),
  );
  ipc.handle('db:settings:setLanguage', (_e, input: unknown) => {
    const lang = z.enum(['ru', 'en']).parse(input);
    setAppSetting(db, LANGUAGE_SETTING_KEY, lang);
    return lang;
  });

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
  ipc.handle('files:pickDirectory', () => deps.files?.pickDirectory() ?? null);
  ipc.handle('files:pickImage', async () => {
    const src = await deps.files?.pickImage();
    if (!src || !deps.imagesDir) return null;
    return storeQuestionImage(src, deps.imagesDir);
  });
  ipc.handle(
    'files:saveXlsx',
    (_e, defaultName: string) =>
      deps.files?.saveXlsx(String(defaultName ?? 'questions.xlsx')) ?? null,
  );
  ipc.handle(
    'questions:importFile',
    (_e, path: string, mode?: string, sourceImagesDir?: string) =>
      importQuestionsFile(String(path), db, {
        mode: mode === 'append' ? 'append' : 'replace',
        sourceImagesDir:
          sourceImagesDir === undefined || sourceImagesDir === null
            ? undefined
            : String(sourceImagesDir),
        imagesDir: deps.imagesDir,
        lang: currentLanguage(db, deps.systemLocale),
      }),
  );
  ipc.handle('questions:downloadTemplate', (_e, path: string) =>
    writeQuestionsTemplate(
      String(path),
      currentLanguage(db, deps.systemLocale),
    ),
  );
  ipc.handle(
    'questions:exportXlsx',
    async (_e, path: string, chapter?: string, discipline?: string) => {
      const rows = listQuestions(db, { chapter, discipline });
      await writeQuestionsSheet(
        String(path),
        rows,
        currentLanguage(db, deps.systemLocale),
      );
      return rows.length;
    },
  );
  ipc.handle('students:importFile', (_e, path: string) =>
    importStudentsFile(
      String(path),
      db,
      currentLanguage(db, deps.systemLocale),
    ),
  );
  ipc.handle('students:downloadTemplate', (_e, path: string) =>
    writeStudentsTemplate(String(path), currentLanguage(db, deps.systemLocale)),
  );
  ipc.handle(
    'students:exportXlsx',
    async (_e, path: string, group?: string) => {
      const all = listStudents(db);
      const rows = group ? all.filter((s) => s.groupName === group) : all;
      await writeStudentsSheet(
        String(path),
        rows,
        currentLanguage(db, deps.systemLocale),
      );
      return rows.length;
    },
  );
  ipc.handle('results:exportXlsx', async (_e, path: string) => {
    const lang = currentLanguage(db, deps.systemLocale);
    const rows = listAllExamResults(db).map((r) => [
      r.id,
      r.studentId,
      r.groupName,
      r.discipline || '—',
      r.surname,
      r.name,
      r.patronymic,
      r.score,
      r.grade,
      statusLabel(r.status, lang),
      formatQuestionsReadable(r.questionsJson, lang),
      r.questionsJson,
      formatDate(r.createdAt, lang),
    ]);
    await exportRowsXlsx(String(path), [...STATS_XLSX_HEADERS[lang]], rows);
  });
  ipc.handle('results:importXlsx', (_e, path: string) =>
    importStatsFile(String(path), db, currentLanguage(db, deps.systemLocale)),
  );

  // auth
  ipc.handle('auth:verifyTeacherPassword', (_e, input: string) =>
    verifyTeacherPassword(db, env, String(input ?? '')),
  );
  ipc.handle('auth:teacherPasswordState', () => teacherPasswordState(db, env));
  ipc.handle('auth:setInitialTeacherPassword', (_e, payload: unknown) => {
    const { password } = z.object({ password: z.string() }).parse(payload);
    return setInitialTeacherPassword(db, password);
  });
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

  // exam engine
  ipc.handle('exam:create', (_e, payload: unknown) => {
    const { studentId, discipline } = examCreateSchema.parse(payload);
    return examStore.createExam(studentId, discipline);
  });
  ipc.handle('exam:createPractice', (_e, payload: unknown) => {
    const { discipline, chapter } = examCreatePracticeSchema.parse(payload);
    return examStore.createPractice(discipline, chapter);
  });
  ipc.handle('exam:finish', (_e, payload: unknown) => {
    const { sessionId, answers, reason } = examFinishSchema.parse(payload);
    const numericAnswers = Object.fromEntries(
      Object.entries(answers).map(([k, v]) => [Number(k), v]),
    );
    return examStore.finish(sessionId, numericAnswers, reason);
  });
  ipc.handle('exam:reportViolation', (_e, payload: unknown) => {
    const { sessionId, answers } = examViolationSchema.parse(payload);
    const numericAnswers = Object.fromEntries(
      Object.entries(answers ?? {}).map(([k, v]) => [Number(k), v]),
    );
    return examStore.reportViolation(sessionId, numericAnswers);
  });
  ipc.handle('exam:discard', (_e, payload: unknown) => {
    const { sessionId } = examSessionIdSchema.parse(payload);
    examStore.discard(sessionId);
  });

  // window controls (custom titlebar)
  ipc.handle('window:minimize', () => deps.window?.minimize());
  ipc.handle('window:toggleMaximize', () => {
    const w = deps.window;
    if (!w) return;
    if (w.isMaximized()) w.unmaximize();
    else w.maximize();
  });
  ipc.handle('window:close', () => deps.window?.close());
  ipc.handle('window:reload', () => {
    if (examStore.hasActiveExam()) return;
    deps.window?.webContents.reload();
  });
  ipc.handle('window:toggleFullscreen', () => {
    const w = deps.window;
    if (w) w.setFullScreen(!w.isFullScreen());
  });
  ipc.handle('app:info', () => deps.appInfo ?? null);
  ipc.handle('app:getPaths', () => deps.paths ?? null);
  ipc.handle('app:openExternal', (_e, url: unknown) => {
    const u = String(url ?? '');
    try {
      const parsed = new URL(u);
      if (parsed.protocol !== 'https:' || parsed.hostname !== 'github.com') {
        return false;
      }
    } catch {
      return false;
    }
    deps.openExternal?.(u);
    return true;
  });
}
