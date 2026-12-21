import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';

export default function DisciplineSelect({
  mode,
  onSelect,
  onBack,
}: {
  mode: 'exam' | 'practice';
  onSelect: (discipline: string) => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.api.db.questions
      .disciplines()
      .then(setDisciplines)
      .catch(() => toast.error(t('disciplineSelect.loadError')))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>
            {mode === 'exam'
              ? t('disciplineSelect.titleExam')
              : t('disciplineSelect.titlePractice')}
          </CardTitle>
          <CardDescription>{t('disciplineSelect.desc')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {loading && (
            <p className="text-sm text-muted-foreground">
              {t('common.loading')}
            </p>
          )}
          {!loading && disciplines.length === 0 && (
            <p className="text-sm text-muted-foreground">
              {t('disciplineSelect.empty')}
            </p>
          )}
          {disciplines.map((d) => (
            <Button
              key={d}
              variant="outline"
              className="h-auto justify-start whitespace-normal py-3 text-left"
              onClick={() => onSelect(d)}
            >
              {d}
            </Button>
          ))}
        </CardContent>
      </Card>
      <Button variant="ghost" onClick={onBack}>
        {t('common.back')}
      </Button>
    </div>
  );
}
