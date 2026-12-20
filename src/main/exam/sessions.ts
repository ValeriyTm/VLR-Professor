import { randomUUID } from 'node:crypto';
import {
  getExamSettings,
  getGradeThresholds,
  getStudent,
  insertExamResult,
  listQuestions,
  type Db,
} from '../db/repo';
import {
  buildServerQuestion,
  computeScore,
  gradeFor,
  sampleQuestions,
  toPublicOptions,
  type Rng,
  type ServerQuestion,
} from './engine';
import type {
  ExamMode,
  ExamSessionInfo,
  FinishReason,
  OptionKey,
  PublicQuestion,
  SessionResult,
} from './types';

interface StoredSession {
  id: string;
  mode: ExamMode;
  studentId: number | null;
  discipline: string;
  questions: ServerQuestion[];
  violations: number;
  startedAt: string;
}

export class SessionStore {
  private sessions = new Map<string, StoredSession>();

  constructor(
    private db: Db,
    private rng: Rng = () => Math.random(),
  ) {}

  createExam(studentId: number, discipline: string): ExamSessionInfo {
    const student = getStudent(this.db, studentId);
    if (!student) throw new Error(`Student ${studentId} not found`);
    const settings = getExamSettings(this.db);
    const all = listQuestions(this.db, { discipline });
    if (all.length === 0) {
      throw new Error(`No questions in discipline "${discipline}"`);
    }
    const count = settings?.questionCount ?? 10;
    const sampled = sampleQuestions(all, count, this.rng);
    const questions = sampled.map(buildServerQuestion);
    const insufficient = all.length < count;
    return this.register('exam', studentId, discipline, questions, {
      timeLimitMin: settings?.timeLimitMin ?? 30,
      insufficient,
    });
  }

  createPractice(discipline: string, chapter: string): ExamSessionInfo {
    const all = listQuestions(this.db, { discipline, chapter });
    if (all.length === 0) {
      throw new Error(`No questions in chapter "${chapter}"`);
    }
    const count = getExamSettings(this.db)?.practiceQuestionCount ?? 10;
    const questions = sampleQuestions(all, count, this.rng).map(
      buildServerQuestion,
    );
    return this.register('practice', null, discipline, questions, {
      timeLimitMin: null,
      insufficient: all.length < count,
    });
  }

  reportViolation(
    sessionId: string,
    answers: Record<number, OptionKey> = {},
  ): { violations: number; finished?: SessionResult } {
    const s = this.getActive(sessionId);
    s.violations += 1;
    if (s.violations < 3) return { violations: s.violations };
    const finished = this.finishInternal(sessionId, answers, 'cheated');
    return { violations: s.violations, finished };
  }

  finish(
    sessionId: string,
    answers: Record<number, OptionKey>,
    reason: FinishReason,
  ): SessionResult {
    return this.finishInternal(sessionId, answers, reason);
  }

  discard(sessionId: string): void {
    this.sessions.delete(sessionId);
  }

  hasActiveExam(): boolean {
    for (const s of this.sessions.values()) {
      if (s.mode === 'exam') return true;
    }
    return false;
  }

  private finishInternal(
    sessionId: string,
    answers: Record<number, OptionKey>,
    reason: FinishReason,
  ): SessionResult {
    const s = this.sessions.get(sessionId);
    if (!s) throw new Error(`Session ${sessionId} not found or finished`);
    this.sessions.delete(sessionId);

    const { correct, total, percent } = computeScore(s.questions, answers);
    const thresholds = getGradeThresholds(this.db);
    const grade =
      reason === 'completed' && thresholds
        ? gradeFor(percent, thresholds)
        : '2';
    const status =
      reason === 'completed'
        ? grade !== null && grade >= '3'
          ? 'passed'
          : 'failed'
        : reason;

    if (s.mode === 'exam' && s.studentId !== null) {
      const questionsJson = JSON.stringify({
        questions: s.questions.map((q) => ({
          id: q.id,
          chapter: q.chapter,
          text: q.text,
          options: q.options.map((o) => ({
            key: o.key,
            text: o.text,
            correct: o.correct,
          })),
          answer: answers[q.id] ?? null,
        })),
      });
      insertExamResult(this.db, {
        studentId: s.studentId,
        discipline: s.discipline,
        score: percent,
        grade,
        status,
        questionsJson,
        createdAt: new Date().toISOString(),
      });
    }

    return { correct, total, percent, grade, status };
  }

  private register(
    mode: ExamMode,
    studentId: number | null,
    discipline: string,
    questions: ServerQuestion[],
    extra: { timeLimitMin: number | null; insufficient: boolean },
  ): ExamSessionInfo {
    const id = randomUUID();
    this.sessions.set(id, {
      id,
      mode,
      studentId,
      discipline,
      questions,
      violations: 0,
      startedAt: new Date().toISOString(),
    });
    return {
      sessionId: id,
      mode,
      discipline,
      questions: questions.map((q): PublicQuestion => ({
        id: q.id,
        chapter: q.chapter,
        text: q.text,
        image: q.image || null,
        options: toPublicOptions(q.options),
      })),
      timeLimitMin: extra.timeLimitMin,
      insufficient: extra.insufficient,
    };
  }

  private getActive(sessionId: string): StoredSession {
    const s = this.sessions.get(sessionId);
    if (!s) throw new Error(`Session ${sessionId} not found or finished`);
    return s;
  }
}
