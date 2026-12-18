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
import type { GradeThresholds } from '@/shared/types';

const FIELDS: { key: keyof GradeThresholds; label: string }[] = [
  { key: 'grade5Percent', label: 'Оценка 5 — минимум %' },
  { key: 'grade4Percent', label: 'Оценка 4 — минимум %' },
  { key: 'grade3Percent', label: 'Оценка 3 — минимум %' },
];

export default function ThresholdsPanel() {
  const [values, setValues] = useState<GradeThresholds | null>(null);
  const [draft, setDraft] = useState<Record<keyof GradeThresholds, string>>({
    grade5Percent: '',
    grade4Percent: '',
    grade3Percent: '',
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.api.db.settings
      .getThresholds()
      .then((t) => {
        if (!t) return;
        setValues(t);
        setDraft({
          grade5Percent: String(t.grade5Percent),
          grade4Percent: String(t.grade4Percent),
          grade3Percent: String(t.grade3Percent),
        });
      })
      .catch(() => toast.error('Не удалось загрузить пороги'));
  }, []);

  const parsed = (): GradeThresholds | null => {
    const nums = FIELDS.map((f) => Number(draft[f.key]));
    if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 100)) {
      toast.error('Пороги должны быть целыми числами 0–100');
      return null;
    }
    const [g5, g4, g3] = nums as [number, number, number];
    if (!(g5 > g4 && g4 > g3)) {
      toast.error('Пороги должны строго убывать: 5 > 4 > 3');
      return null;
    }
    return { grade5Percent: g5, grade4Percent: g4, grade3Percent: g3 };
  };

  const save = async () => {
    const input = parsed();
    if (!input) return;
    setBusy(true);
    try {
      const saved = await window.api.db.settings.setThresholds(input);
      if (saved) {
        setValues(saved);
        toast.success('Пороги сохранены');
      }
    } catch {
      toast.error('Не удалось сохранить пороги');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Пороги оценок</CardTitle>
        <CardDescription>
          Минимальный процент верных ответов для каждой оценки. Всё ниже порога
          «3» получает оценку «2».
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {FIELDS.map((f) => (
          <div key={f.key} className="flex flex-col gap-1.5">
            <Label htmlFor={`th-${f.key}`}>{f.label}</Label>
            <Input
              id={`th-${f.key}`}
              type="number"
              min={0}
              max={100}
              value={draft[f.key]}
              onChange={(e) =>
                setDraft((d) => ({ ...d, [f.key]: e.target.value }))
              }
            />
          </div>
        ))}
        <div>
          <Button onClick={save} disabled={busy || !values}>
            Сохранить
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
