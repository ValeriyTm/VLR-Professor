import type { Language } from './i18n';

export interface QuestionInput {
  discipline: string;
  chapter: string;
  text: string;
  note?: string;
  image?: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: number;
}

export interface QuestionRecord extends QuestionInput {
  id: number;
  note: string;
  image: string;
}

export interface StudentInput {
  groupName: string;
  surname: string;
  name: string;
  patronymic: string;
}

export interface StatsImportResult {
  added: number;
  duplicates: number;
  skipped: number;
}

export interface ExamSettings {
  questionCount: number;
  timeLimitMin: number;
  practiceQuestionCount: number;
}

export interface GradeThresholds {
  grade5Percent: number;
  grade4Percent: number;
  grade3Percent: number;
}

export interface ExamResultInput {
  studentId: number;
  score: number;
  grade: '2' | '3' | '4' | '5' | null;
  status: 'passed' | 'failed' | 'left' | 'cheated';
  questionsJson: string;
  createdAt: string;
}

export interface SkippedRow {
  row: number;
  reason: string;
}

export interface QuestionsImportResult {
  loaded: number;
  skipped: SkippedRow[];
  missingImages?: string[];
  duplicates?: number;
  mode?: 'replace' | 'append';
}

export interface QuestionsImportNeedsImages {
  needsImagesDir: true;
  files: string[];
}

export type QuestionsImportResponse =
  | QuestionsImportResult
  | QuestionsImportNeedsImages;

export interface StudentsImportResult {
  added: number;
  duplicates: number;
  skipped: SkippedRow[];
}

export type ChangeTeacherPasswordResult =
  | { ok: true }
  | { ok: false; reason: 'wrong_current' | 'invalid_new' };

export interface ExamResultRecord {
  id: number;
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

export interface StudentRecord extends StudentInput {
  id: number;
  passwordHash: string | null;
}

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface PublicOption {
  key: OptionKey;
  text: string;
}

export interface PublicQuestion {
  id: number;
  chapter: string;
  text: string;
  image: string | null;
  options: PublicOption[];
}

export type ExamMode = 'exam' | 'practice';
export type FinishReason = 'completed' | 'left' | 'cheated';

export interface ExamSessionInfo {
  sessionId: string;
  mode: ExamMode;
  discipline: string;
  questions: PublicQuestion[];
  timeLimitMin: number | null;
  insufficient: boolean;
}

export interface SessionResult {
  correct: number;
  total: number;
  percent: number;
  grade: '2' | '3' | '4' | '5' | null;
  status: 'passed' | 'failed' | 'left' | 'cheated';
}

export interface ViolationReport {
  violations: number;
  finished?: SessionResult;
}

export interface AppInfo {
  name: string;
  version: string;
  author: { name: string; email: string } | null;
}

export interface WindowState {
  maximized: boolean;
  fullscreen: boolean;
}

export interface AppPaths {
  userDataPath: string;
  dbPath: string;
  imagesPath: string;
}

export interface AppApi {
  ping(): Promise<string>;

  window: {
    minimize(): Promise<void>;
    toggleMaximize(): Promise<void>;
    close(): Promise<void>;
    reload(): Promise<void>;
    toggleFullscreen(): Promise<void>;
    appInfo(): Promise<AppInfo>;
    getPaths(): Promise<AppPaths | null>;
    openExternal(url: string): Promise<boolean>;
    onStateChange(cb: (state: WindowState) => void): () => void;
  };

  db: {
    questions: {
      replaceAll(rows: QuestionInput[]): Promise<void>;
      list(chapter?: string, discipline?: string): Promise<QuestionRecord[]>;
      chapters(discipline?: string): Promise<string[]>;
      disciplines(): Promise<string[]>;
      update(id: number, input: QuestionInput): Promise<boolean>;
      delete(id: number): Promise<boolean>;
      create(input: QuestionInput): Promise<number>;
    };
    students: {
      add(rows: StudentInput[]): Promise<{ added: number; duplicates: number }>;
      list(): Promise<StudentRecord[]>;
      get(id: number): Promise<StudentRecord | undefined>;
      delete(id: number): Promise<boolean>;
      setPasswordHash(id: number, hash: string | null): Promise<boolean>;
      update(
        id: number,
        input: StudentInput,
      ): Promise<'ok' | 'duplicate' | 'not_found'>;
      create(input: StudentInput): Promise<number | null>;
      groups(): Promise<string[]>;
    };
    settings: {
      getExam(): Promise<ExamSettings | undefined>;
      setExam(input: ExamSettings): Promise<ExamSettings | undefined>;
      getThresholds(): Promise<GradeThresholds | undefined>;
      setThresholds(
        input: GradeThresholds,
      ): Promise<GradeThresholds | undefined>;
      getUniversityName(): Promise<string>;
      setUniversityName(name: string): Promise<string>;
      getLanguage(): Promise<Language>;
      setLanguage(lang: Language): Promise<Language>;
    };
    results: {
      add(input: ExamResultInput): Promise<number>;
      listByStudent(studentId: number): Promise<unknown[]>;
      listAll(): Promise<ExamResultRecord[]>;
      exportXlsx(path: string): Promise<void>;
      importXlsx(path: string): Promise<StatsImportResult>;
    };
  };

  files: {
    pickXlsx(): Promise<string | null>;
    pickDirectory(): Promise<string | null>;
    pickImage(): Promise<string | null>;
    saveXlsx(defaultName: string): Promise<string | null>;
  };

  questions: {
    importFile(
      path: string,
      mode?: 'replace' | 'append',
      sourceImagesDir?: string,
    ): Promise<QuestionsImportResponse>;
    downloadTemplate(path: string): Promise<void>;
    exportXlsx(
      path: string,
      chapter?: string,
      discipline?: string,
    ): Promise<number>;
  };

  students: {
    importFile(path: string): Promise<StudentsImportResult>;
    downloadTemplate(path: string): Promise<void>;
    exportXlsx(path: string, group?: string): Promise<number>;
  };

  auth: {
    verifyTeacherPassword(input: string): Promise<boolean>;
    teacherPasswordState(): Promise<'set' | 'unset'>;
    setInitialTeacherPassword(input: {
      password: string;
    }): Promise<
      { status: 'ok'; masterPassword: string } | { status: 'invalid' }
    >;
    changeTeacherPassword(input: {
      current: string;
      next: string;
    }): Promise<ChangeTeacherPasswordResult>;
    setStudentPassword(studentId: number, password: string): Promise<boolean>;
    verifyStudentPassword(
      studentId: number,
      password: string,
    ): Promise<'ok' | 'wrong' | 'no_password'>;
    resetStudentPassword(studentId: number): Promise<boolean>;
  };

  exam: {
    create(studentId: number, discipline: string): Promise<ExamSessionInfo>;
    createPractice(
      discipline: string,
      chapter: string,
    ): Promise<ExamSessionInfo>;
    finish(input: {
      sessionId: string;
      answers: Record<number, OptionKey>;
      reason: FinishReason;
    }): Promise<SessionResult>;
    reportViolation(input: {
      sessionId: string;
      answers?: Record<number, OptionKey>;
    }): Promise<ViolationReport>;
    discard(sessionId: string): Promise<void>;
    onAntiCheatEvent(cb: () => void): () => void;
  };
}

declare global {
  interface Window {
    api: AppApi;
  }
}
