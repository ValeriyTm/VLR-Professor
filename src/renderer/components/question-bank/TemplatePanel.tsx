import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';

export default function TemplatePanel() {
  const [busy, setBusy] = useState(false);

  const download = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const path = await window.api.files.saveXlsx('questions-template.xlsx');
      if (!path) return;
      await window.api.questions.downloadTemplate(path);
      toast.success('Шаблон сохранён');
    } catch {
      toast.error('Не удалось сохранить шаблон');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Шаблон файла вопросов</CardTitle>
        <CardDescription>
          xlsx-файл с заголовками колонок: Глава, Вопрос, A, B, C, D, Правильный
          ответ (1–4).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={download} disabled={busy}>
          {busy ? 'Сохранение…' : 'Скачать шаблон'}
        </Button>
      </CardContent>
    </Card>
  );
}
