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
import type { GradeThresholds } from '@/shared/types';

const FIELDS: { key: keyof GradeThresholds; labelKey: string }[] = [
  { key: 'grade5Percent', labelKey: 'thresholds.grade5' },
  { key: 'grade4Percent', labelKey: 'thresholds.grade4' },
  { key: 'grade3Percent', labelKey: 'thresholds.grade3' },
];

export default function ThresholdsPanel() {
  const { t } = useTranslation();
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
      .then((th) => {
        if (!th) return;
        setValues(th);
        setDraft({
          grade5Percent: String(th.grade5Percent),
          grade4Percent: String(th.grade4Percent),
          grade3Percent: String(th.grade3Percent),
        });
      })
      .catch(() => toast.error(t('thresholds.loadError')));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const parsed = (): GradeThresholds | null => {
    const nums = FIELDS.map((f) => Number(draft[f.key]));
    if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 100)) {
      toast.error(t('thresholds.errRange'));
      return null;
    }
    const [g5, g4, g3] = nums as [number, number, number];
    if (!(g5 > g4 && g4 > g3)) {
      toast.error(t('thresholds.errOrder'));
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
        toast.success(t('thresholds.saved'));
      }
    } catch {
      toast.error(t('thresholds.saveError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>{t('thresholds.title')}</CardTitle>
        <CardDescription>{t('thresholds.desc')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {FIELDS.map((f) => (
          <div key={f.key} className="flex flex-col gap-1.5">
            <Label htmlFor={`th-${f.key}`}>{t(f.labelKey)}</Label>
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
            {t('common.save')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
