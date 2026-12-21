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

export default function StudentsTemplatePanel() {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);

  const download = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const path = await window.api.files.saveXlsx('students-template.xlsx');
      if (!path) return;
      await window.api.students.downloadTemplate(path);
      toast.success(t('studentsTemplate.saved'));
    } catch {
      toast.error(t('studentsTemplate.saveError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>{t('studentsTemplate.title')}</CardTitle>
        <CardDescription>{t('studentsTemplate.desc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={download} disabled={busy}>
          {busy ? t('common.saving') : t('studentsTemplate.download')}
        </Button>
      </CardContent>
    </Card>
  );
}
