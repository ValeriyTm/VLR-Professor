export interface QuestionInput {
  chapter: string;
  text: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: number;
}

export interface StudentInput {
  groupName: string;
  surname: string;
  name: string;
  patronymic: string;
}

export interface ExamSettings {
  questionCount: number;
  timeLimitMin: number;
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

export interface StudentRecord extends StudentInput {
  id: number;
  passwordHash: string | null;
}

export interface AppApi {
  ping(): Promise<string>;

  db: {
    questions: {
      replaceAll(rows: QuestionInput[]): Promise<void>;
      list(chapter?: string): Promise<unknown[]>;
      chapters(): Promise<string[]>;
    };
    students: {
      add(rows: StudentInput[]): Promise<{ added: number; duplicates: number }>;
      list(): Promise<StudentRecord[]>;
      get(id: number): Promise<StudentRecord | undefined>;
      delete(id: number): Promise<boolean>;
      setPasswordHash(id: number, hash: string | null): Promise<boolean>;
    };
    settings: {
      getExam(): Promise<ExamSettings | undefined>;
      setExam(input: ExamSettings): Promise<ExamSettings | undefined>;
      getThresholds(): Promise<GradeThresholds | undefined>;
      setThresholds(input: GradeThresholds): Promise<GradeThresholds | undefined>;
    };
    results: {
      add(input: ExamResultInput): Promise<number>;
      listByStudent(studentId: number): Promise<unknown[]>;
      listAll(): Promise<unknown[]>;
    };
  };

  auth: {
    verifyTeacherPassword(input: string): Promise<boolean>;
    setStudentPassword(studentId: number, password: string): Promise<boolean>;
    verifyStudentPassword(
      studentId: number,
      password: string,
    ): Promise<'ok' | 'wrong' | 'no_password'>;
    resetStudentPassword(studentId: number): Promise<boolean>;
  };
}

declare global {
  interface Window {
    api: AppApi;
  }
}

export {};
