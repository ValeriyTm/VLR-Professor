import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';
import type { ExamSettings } from '@/shared/types';

export default function ExamParamsPanel() {
  const { t } = useTranslation();
  const [values, setValues] = useState<ExamSettings | null>(null);
  const [draft, setDraft] = useState({
    questionCount: '',
    timeLimitMin: '',
    practiceQuestionCount: '',
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.api.db.settings
      .getExam()
      .then((s) => {
        if (!s) return;
        setValues(s);
        setDraft({
          questionCount: String(s.questionCount),
          timeLimitMin: String(s.timeLimitMin),
          practiceQuestionCount: String(s.practiceQuestionCount),
        });
      })
      .catch(() => toast.error(t('examParams.loadError')));
  }, []);

  const save = async () => {
    const questionCount = Number(draft.questionCount);
    const timeLimitMin = Number(draft.timeLimitMin);
    const practiceQuestionCount = Number(draft.practiceQuestionCount);
    if (
      !Number.isInteger(questionCount) ||
      questionCount < 5 ||
      questionCount > 30
    ) {
      toast.error(t('examParams.errQuestionCount'));
      return;
    }
    if (
      !Number.isInteger(timeLimitMin) ||
      timeLimitMin < 10 ||
      timeLimitMin > 60
    ) {
      toast.error(t('examParams.errTimeLimit'));
      return;
    }
    if (
      !Number.isInteger(practiceQuestionCount) ||
      practiceQuestionCount < 1 ||
      practiceQuestionCount > 30
    ) {
      toast.error(t('examParams.errPracticeCount'));
      return;
    }
    setBusy(true);
    try {
      const saved = await window.api.db.settings.setExam({
        questionCount,
        timeLimitMin,
        practiceQuestionCount,
      });
      if (saved) {
        setValues(saved);
        toast.success(t('examParams.saved'));
      }
    } catch {
      toast.error(t('examParams.saveError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>{t('examParams.title')}</CardTitle>
        <CardDescription>{t('examParams.desc')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="exam-qcount">{t('examParams.questionCount')}</Label>
          <Input
            id="exam-qcount"
            type="number"
            min={5}
            max={30}
            value={draft.questionCount}
            onChange={(e) =>
              setDraft((d) => ({ ...d, questionCount: e.target.value }))
            }
          />
          <p className="text-xs text-muted-foreground">
            {t('examParams.range530')}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="exam-time">{t('examParams.timeLimit')}</Label>
          <Input
            id="exam-time"
            type="number"
            min={10}
            max={60}
            value={draft.timeLimitMin}
            onChange={(e) =>
              setDraft((d) => ({ ...d, timeLimitMin: e.target.value }))
            }
          />
          <p className="text-xs text-muted-foreground">
            {t('examParams.range1060')}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="practice-qcount">
            {t('examParams.practiceCount')}
          </Label>
          <Input
            id="practice-qcount"
            type="number"
            min={1}
            max={30}
            value={draft.practiceQuestionCount}
            onChange={(e) =>
              setDraft((d) => ({
                ...d,
                practiceQuestionCount: e.target.value,
              }))
            }
          />
          <p className="text-xs text-muted-foreground">
            {t('examParams.rangePractice')}
          </p>
        </div>
        <div>
          <Button onClick={save} disabled={busy || !values}>
            {t('common.save')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
