import { useState } from 'react';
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';
import ChapterSelect from '@/renderer/components/student/ChapterSelect';
import DisciplineSelect from '@/renderer/components/student/DisciplineSelect';
import TestScreen from '@/renderer/components/student/TestScreen';
import ResultScreen from '@/renderer/components/student/ResultScreen';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/renderer/components/ui/tooltip';
import type {
  ExamSessionInfo,
  SessionResult,
  StudentRecord,
} from '@/shared/types';

type View = 'cabinet' | 'discipline' | 'chapters' | 'test' | 'result';
type ExamStep = 'idle' | 'ready' | 'insufficient';

function fio(s: StudentRecord): string {
  return `${s.surname} ${s.name} ${s.patronymic}`;
}

export default function StudentShell({
  student,
  onLogout,
}: {
  student: StudentRecord;
  onLogout: () => void;
}) {
  const [view, setView] = useState<View>('cabinet');
  const [mode, setMode] = useState<'exam' | 'practice'>('exam');
  const [session, setSession] = useState<ExamSessionInfo | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [examStep, setExamStep] = useState<ExamStep>('idle');
  const [discipline, setDiscipline] = useState('');

  const startTest = (s: ExamSessionInfo, m: 'exam' | 'practice') => {
    setSession(s);
    setMode(m);
    setView('test');
  };

  const startPractice = async (chapter: string) => {
    try {
      const s = await window.api.exam.createPractice(discipline, chapter);
      startTest(s, 'practice');
    } catch {
      toast.error('Не удалось начать практику');
    }
  };

  const startExam = async (d: string) => {
    try {
      const s = await window.api.exam.create(student.id, d);
      setSession(s);
      setExamStep('ready');
      setView('cabinet');
    } catch {
      toast.error('Не удалось начать экзамен');
    }
  };

  const cancelExam = async () => {
    setExamStep('idle');
    if (session) {
      try {
        await window.api.exam.discard(session.sessionId);
      } catch {
        // сессия могла уже завершиться
      }
      setSession(null);
    }
  };

  const confirmExamStart = () => {
    if (!session) return;
    if (session.insufficient) {
      setExamStep('insufficient');
      return;
    }
    setExamStep('idle');
    startTest(session, 'exam');
  };

  const confirmInsufficient = () => {
    setExamStep('idle');
    if (session) startTest(session, 'exam');
  };

  const onFinished = (res: SessionResult) => {
    setResult(res);
    setView('result');
  };

  const backToCabinet = () => {
    setDiscipline('');
    setView('cabinet');
  };

  const onExitLeft = () => {
    setSession(null);
    backToCabinet();
  };

  if (view === 'discipline') {
    return (
      <DisciplineSelect
        mode={mode}
        onSelect={(d) => {
          setDiscipline(d);
          if (mode === 'practice') {
            setView('chapters');
          } else {
            void startExam(d);
          }
        }}
        onBack={backToCabinet}
      />
    );
  }

  if (view === 'chapters') {
    return (
      <ChapterSelect
        discipline={discipline}
        onSelect={(c) => void startPractice(c)}
        onBack={() => setView('discipline')}
      />
    );
  }

  if (view === 'test' && session) {
    return (
      <TestScreen
        session={session}
        mode={mode}
        studentName={fio(student)}
        onFinished={onFinished}
        onExitLeft={onExitLeft}
      />
    );
  }

  if (view === 'result' && result) {
    return <ResultScreen result={result} mode={mode} onDone={onLogout} />;
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Личный кабинет</CardTitle>
          <CardDescription>{fio(student)}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  setMode('practice');
                  setView('discipline');
                }}
              >
                Практика
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              В режиме практики нет ограничения по времени, а результат нигде не
              сохраняется
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="lg"
                variant="secondary"
                className="w-full"
                onClick={() => {
                  setMode('exam');
                  setView('discipline');
                }}
              >
                Экзамен
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              В режиме экзамена ограниченное время, а результат сохраняется в
              статистике
            </TooltipContent>
          </Tooltip>
          <Button variant="ghost" onClick={onLogout}>
            Выйти из аккаунта
          </Button>
        </CardContent>
      </Card>

      <Dialog
        open={examStep === 'ready'}
        onOpenChange={(o) => {
          if (!o) void cancelExam();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Готовы к экзамену?</DialogTitle>
            <DialogDescription>
              После начала экзамена включится полноэкранный режим и таймер.
              Попытки свернуть или закрыть окно считаются нарушением: три
              нарушения — автоматическое завершение со статусом «списывал».
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => void cancelExam()}>
              Отмена
            </Button>
            <Button onClick={confirmExamStart}>Начать экзамен</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={examStep === 'insufficient'}
        onOpenChange={(o) => {
          if (!o) void cancelExam();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Мало вопросов в банке</DialogTitle>
            <DialogDescription>
              В банке вопросов меньше, чем задано для экзамена — вы получите все
              имеющиеся. Всё равно продолжить?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => void cancelExam()}>
              Отмена
            </Button>
            <Button onClick={confirmInsufficient}>Всё равно продолжить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
