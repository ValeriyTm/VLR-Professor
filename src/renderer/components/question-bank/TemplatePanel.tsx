import { useState } from 'react';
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

export default function TemplatePanel() {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);

  const download = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const path = await window.api.files.saveXlsx('questions-template.xlsx');
      if (!path) return;
      await window.api.questions.downloadTemplate(path);
      toast.success(t('questionsTemplate.saved'));
    } catch {
      toast.error(t('questionsTemplate.saveError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>{t('questionsTemplate.title')}</CardTitle>
        <CardDescription>{t('questionsTemplate.desc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={download} disabled={busy}>
          {busy ? t('common.saving') : t('questionsTemplate.download')}
        </Button>
      </CardContent>
    </Card>
  );
}
