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

export default function ChapterSelect({
  discipline,
  onSelect,
  onBack,
}: {
  discipline: string;
  onSelect: (chapter: string) => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const [chapters, setChapters] = useState<string[]>([]);

  useEffect(() => {
    window.api.db.questions
      .chapters(discipline)
      .then(setChapters)
      .catch(() => toast.error(t('chapterSelect.loadError')));
  }, [discipline]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>{t('chapterSelect.title')}</CardTitle>
          <CardDescription>
            {t('chapterSelect.desc', { discipline })}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {chapters.length === 0 && (
            <p className="text-sm text-muted-foreground">
              {t('chapterSelect.empty')}
            </p>
          )}
          {chapters.map((c) => (
            <Button
              key={c}
              variant="outline"
              className="h-auto justify-start whitespace-normal py-3 text-left"
              onClick={() => onSelect(c)}
            >
              {c}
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
