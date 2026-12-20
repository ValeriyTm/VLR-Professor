import { useEffect, useState } from 'react';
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
      .catch(() => toast.error('Не удалось загрузить параметры экзамена'));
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
      toast.error('Число вопросов — целое от 5 до 30');
      return;
    }
    if (
      !Number.isInteger(timeLimitMin) ||
      timeLimitMin < 10 ||
      timeLimitMin > 60
    ) {
      toast.error('Лимит времени — целое от 10 до 60 минут');
      return;
    }
    if (
      !Number.isInteger(practiceQuestionCount) ||
      practiceQuestionCount < 1 ||
      practiceQuestionCount > 30
    ) {
      toast.error('Число вопросов практики — целое от 1 до 30');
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
        toast.success('Параметры экзамена сохранены');
      }
    } catch {
      toast.error('Не удалось сохранить параметры');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Параметры экзамена</CardTitle>
        <CardDescription>
          Число вопросов, лимит времени и число вопросов практики применяются к
          следующему запуску экзамена и практики.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="exam-qcount">Число вопросов на экзамене</Label>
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
          <p className="text-xs text-muted-foreground">Диапазон: 5–30</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="exam-time">Лимит времени, минут</Label>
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
          <p className="text-xs text-muted-foreground">Диапазон: 10–60</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="practice-qcount">Число вопросов практики</Label>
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
            Диапазон: 1–30. Если в главе вопросов меньше — берутся все.
          </p>
        </div>
        <div>
          <Button onClick={save} disabled={busy || !values}>
            Сохранить
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
