import { useTranslation } from 'react-i18next';
import type { SessionResult } from '@/shared/types';
import { Button } from '@/renderer/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';

export default function ResultScreen({
  result,
  mode,
  onDone,
}: {
  result: SessionResult;
  mode: 'exam' | 'practice';
  onDone: () => void;
}) {
  const { t } = useTranslation();
  const statusLabel = {
    passed: t('result.passed'),
    failed: t('result.failed'),
    left: t('result.left'),
    cheated: t('result.cheated'),
  }[result.status];
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>
            {mode === 'exam' ? statusLabel : t('result.practice')}
          </CardTitle>
          <CardDescription>
            {t('result.correctCount', {
              correct: result.correct,
              total: result.total,
            })}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-center text-lg">
          <p>
            {t('result.percent')}{' '}
            <span className="font-semibold">{result.percent}%</span>
          </p>
          {result.grade && (
            <p>
              {t('result.grade')}{' '}
              <span className="font-semibold">{result.grade}</span>
            </p>
          )}
          <div className="pt-4">
            <Button onClick={onDone}>{t('result.exit')}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
