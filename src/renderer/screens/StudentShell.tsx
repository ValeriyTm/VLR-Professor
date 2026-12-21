import { useState } from 'react';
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
  const { t } = useTranslation();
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
      toast.error(t('studentShell.practiceStartError'));
    }
  };

  const startExam = async (d: string) => {
    try {
      const s = await window.api.exam.create(student.id, d);
      setSession(s);
      setExamStep('ready');
      setView('cabinet');
    } catch {
      toast.error(t('studentShell.examStartError'));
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
          <CardTitle>{t('studentShell.cabinet')}</CardTitle>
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
                {t('studentShell.practice')}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t('studentShell.practiceTip')}</TooltipContent>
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
                {t('studentShell.exam')}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t('studentShell.examTip')}</TooltipContent>
          </Tooltip>
          <Button variant="ghost" onClick={onLogout}>
            {t('studentShell.logout')}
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
            <DialogTitle>{t('studentShell.examReadyTitle')}</DialogTitle>
            <DialogDescription>
              {t('studentShell.examReadyDesc')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => void cancelExam()}>
              {t('common.cancel')}
            </Button>
            <Button onClick={confirmExamStart}>
              {t('studentShell.startExam')}
            </Button>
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
            <DialogTitle>{t('studentShell.insufficientTitle')}</DialogTitle>
            <DialogDescription>
              {t('studentShell.insufficientDesc')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => void cancelExam()}>
              {t('common.cancel')}
            </Button>
            <Button onClick={confirmInsufficient}>
              {t('studentShell.continueAnyway')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
