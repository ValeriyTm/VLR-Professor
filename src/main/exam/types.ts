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
