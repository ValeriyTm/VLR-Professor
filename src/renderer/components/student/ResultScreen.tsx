import type { SessionResult } from '@/shared/types';
import { Button } from '@/renderer/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';

const STATUS_LABELS: Record<SessionResult['status'], string> = {
  passed: 'Экзамен сдан',
  failed: 'Экзамен не сдан',
  left: 'Экзамен покинут',
  cheated: 'Списывание зафиксировано',
};

export default function ResultScreen({
  result,
  mode,
  onDone,
}: {
  result: SessionResult;
  mode: 'exam' | 'practice';
  onDone: () => void;
}) {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>
            {mode === 'exam'
              ? STATUS_LABELS[result.status]
              : 'Результат практики'}
          </CardTitle>
          <CardDescription>
            Верных ответов: {result.correct} из {result.total}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-center text-lg">
          <p>
            Процент: <span className="font-semibold">{result.percent}%</span>
          </p>
          {result.grade && (
            <p>
              Оценка: <span className="font-semibold">{result.grade}</span>
            </p>
          )}
          <div className="pt-4">
            <Button onClick={onDone}>Выйти</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
