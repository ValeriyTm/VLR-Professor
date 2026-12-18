import { useEffect, useState } from 'react';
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
  onSelect,
  onBack,
}: {
  onSelect: (chapter: string) => void;
  onBack: () => void;
}) {
  const [chapters, setChapters] = useState<string[]>([]);

  useEffect(() => {
    window.api.db.questions
      .chapters()
      .then(setChapters)
      .catch(() => toast.error('Не удалось загрузить главы'));
  }, []);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Практика — выбор главы</CardTitle>
          <CardDescription>
            Тест включает все вопросы выбранной главы
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {chapters.length === 0 && (
            <p className="text-sm text-muted-foreground">
              В банке вопросов нет глав — загрузите вопросы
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
        ← Назад
      </Button>
    </div>
  );
}
