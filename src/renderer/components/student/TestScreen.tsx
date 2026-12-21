import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/renderer/components/ui/dialog';
import { cn } from '@/renderer/lib/utils';
import type { ExamSessionInfo, OptionKey, SessionResult } from '@/shared/types';

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function TestScreen({
  session,
  mode,
  studentName,
  onFinished,
  onExitLeft,
}: {
  session: ExamSessionInfo;
  mode: 'exam' | 'practice';
  studentName: string;
  onFinished: (result: SessionResult) => void;
  onExitLeft: () => void;
}) {
  const { t } = useTranslation();
  const isExam = mode === 'exam';
  const questions = session.questions;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, OptionKey>>({});
  const [timeLeft, setTimeLeft] = useState(
    () => (session.timeLimitMin ?? 0) * 60,
  );
  const [exitOpen, setExitOpen] = useState(false);
  const [warnCount, setWarnCount] = useState(0);
  const [warnOpen, setWarnOpen] = useState(false);
  const [unansweredOpen, setUnansweredOpen] = useState(false);
  const [brokenImageId, setBrokenImageId] = useState<number | null>(null);
  const finishedRef = useRef(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const finish = useCallback(
    async (
      reason: 'completed' | 'left' | 'cheated',
      result?: SessionResult,
    ) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      try {
        const res =
          result ??
          (await window.api.exam.finish({
            sessionId: session.sessionId,
            answers,
            reason,
          }));
        onFinished(res);
      } catch {
        toast.error(t('test.finishError'));
        finishedRef.current = false;
      }
    },
    [answers, onFinished, session.sessionId, t],
  );

  // таймер (только экзамен)
  useEffect(() => {
    if (!isExam) return;
    const t = setInterval(() => {
      setTimeLeft((v) => {
        if (v <= 1) {
          clearInterval(t);
          void finish('completed');
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [isExam, finish]);

  // полноэкранный режим (только экзамен)
  useEffect(() => {
    if (!isExam) return;
    void document.documentElement.requestFullscreen?.().catch(() => {});
    return () => {
      if (document.fullscreenElement) {
        void document.exitFullscreen?.().catch(() => {});
      }
    };
  }, [isExam]);

  // уведомляем titlebar об активном экзамене (блокировка «Обновить»)
  useEffect(() => {
    if (!isExam) return;
    document.dispatchEvent(
      new CustomEvent('vlr:exam-active', { detail: { active: true } }),
    );
    return () => {
      document.dispatchEvent(
        new CustomEvent('vlr:exam-active', { detail: { active: false } }),
      );
    };
  }, [isExam]);

  // антисписывание (только экзамен)
  useEffect(() => {
    if (!isExam) return;
    let last = 0;
    const report = async () => {
      const now = Date.now();
      if (now - last < 500) return;
      last = now;
      try {
        const res = await window.api.exam.reportViolation({
          sessionId: session.sessionId,
          answers: answersRef.current,
        });
        if (res.finished) {
          void finish('cheated', res.finished);
        } else {
          setWarnCount(res.violations);
          setWarnOpen(true);
        }
      } catch {
        // сессия уже завершена — игнорируем
      }
    };
    const onBlur = () => report();
    const onVis = () => {
      if (document.hidden) void report();
    };
    window.addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onVis);
    const off = window.api.exam.onAntiCheatEvent(() => void report());
    return () => {
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVis);
      off();
    };
  }, [isExam, session.sessionId, finish]);

  const current = questions[index];
  const isLast = index === questions.length - 1;
  const currentAnswer = answers[current?.id];
  const unanswered = questions.filter((q) => answers[q.id] === undefined);

  const selectOption = (key: OptionKey) => {
    setAnswers((a) => ({ ...a, [current.id]: key }));
  };

  const tryFinish = () => {
    if (unanswered.length > 0) {
      setUnansweredOpen(true);
      return;
    }
    void finish('completed');
  };

  const next = () => {
    if (isLast) {
      tryFinish();
      return;
    }
    if (!currentAnswer) return;
    setIndex((i) => i + 1);
  };

  const confirmExit = async () => {
    setExitOpen(false);
    try {
      const res = await window.api.exam.finish({
        sessionId: session.sessionId,
        answers,
        reason: 'left',
      });
      // для 'left' результат не показываем — возвращаемся в ЛК
      void res;
    } catch {
      toast.error(t('test.exitError'));
    }
    onExitLeft();
  };

  if (!current) return null;

  return (
    <div className="flex h-full w-full flex-col">
      <header className="flex items-center justify-between border-b border-border px-6 py-3">
        <div className="flex items-center gap-4">
          {isExam && (
            <span
              className={cn(
                'font-mono text-xl font-bold',
                timeLeft <= 60 && 'text-destructive',
              )}
            >
              {formatTime(timeLeft)}
            </span>
          )}
          <span className="text-sm text-muted-foreground">
            {studentName} · {session.discipline}
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setExitOpen(true)}>
          {isExam ? t('test.exitExam') : t('test.exitTest')}
        </Button>
      </header>

      <div className="flex flex-1 flex-col items-center gap-6 overflow-auto px-6 py-8">
        <div className="flex flex-wrap justify-center gap-2">
          {questions.map((q, i) => {
            const answered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                onClick={() => setIndex(i)}
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded border text-sm transition-colors',
                  i === index && 'border-primary bg-primary/20 font-bold',
                  i !== index &&
                    answered &&
                    'border-primary/60 text-foreground',
                  i !== index &&
                    !answered &&
                    'border-border/50 text-muted-foreground/50',
                )}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        {current.image &&
          (brokenImageId === current.id ? (
            <div className="flex h-64 w-full max-w-3xl items-center justify-center rounded-md border border-border text-sm text-muted-foreground">
              {t('test.imageUnavailable')}
            </div>
          ) : (
            <div className="flex h-64 w-full max-w-3xl items-center justify-center">
              <img
                key={current.id}
                src={`vlr-img://img/${encodeURIComponent(current.image)}`}
                alt=""
                onError={() => setBrokenImageId(current.id)}
                className="relative max-h-full max-w-full rounded-md border border-border object-contain transition-transform duration-200 hover:scale-[1.45] hover:z-10"
              />
            </div>
          ))}

        <p className="max-w-2xl text-center text-lg">
          {index + 1}. {current.text}
        </p>

        <div className="flex w-full max-w-2xl flex-col gap-2">
          {current.options.map((o) => (
            <button
              key={o.key}
              onClick={() => selectOption(o.key)}
              className={cn(
                'rounded-md border px-4 py-3 text-left transition-colors',
                currentAnswer === o.key
                  ? 'border-primary bg-primary/20'
                  : 'border-border hover:border-primary/60',
              )}
            >
              <span className="mr-2 font-semibold">{o.key}.</span>
              {o.text}
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          {!isLast && (
            <Button variant="outline" onClick={() => setIndex((i) => i + 1)}>
              {t('test.skip')}
            </Button>
          )}
          <Button onClick={next} disabled={!isLast && !currentAnswer}>
            {isLast ? t('test.finish') : t('test.next')}
          </Button>
        </div>
      </div>

      <Dialog open={exitOpen} onOpenChange={setExitOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isExam ? t('test.exitTitleExam') : t('test.exitTitleTest')}
            </DialogTitle>
            <DialogDescription>
              {isExam ? t('test.exitDescExam') : t('test.exitDescTest')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setExitOpen(false)}>
              {t('test.stay')}
            </Button>
            <Button variant="destructive" onClick={confirmExit}>
              {t('test.exit')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={unansweredOpen} onOpenChange={setUnansweredOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('test.unansweredTitle')}</DialogTitle>
            <DialogDescription>
              {t('test.unansweredDesc', { count: unanswered.length })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setUnansweredOpen(false)}>
              {t('test.backToQuestions')}
            </Button>
            <Button
              onClick={() => {
                setUnansweredOpen(false);
                void finish('completed');
              }}
            >
              {t('test.finish')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={warnOpen} onOpenChange={setWarnOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('test.violationTitle')}</DialogTitle>
            <DialogDescription>
              {t('test.violationDesc', { count: warnCount })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setWarnOpen(false)}>
              {t('test.understood')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
