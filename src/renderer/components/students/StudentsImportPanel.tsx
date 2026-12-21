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
import CreateStudentDialog from './CreateStudentDialog';

export default function StudentsImportPanel({
  onImported,
}: {
  onImported: () => void;
}) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const pickAndImport = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const path = await window.api.files.pickXlsx();
      if (!path) return;
      const res = await window.api.students.importFile(path);
      toast.success(
        t('studentsImport.addedDuplicates', {
          added: res.added,
          duplicates: res.duplicates,
        }),
      );
      if (res.skipped.length > 0) {
        const shown = res.skipped
          .slice(0, 5)
          .map((s) => t('common.rowReason', { row: s.row, reason: s.reason }))
          .join('; ');
        const more =
          res.skipped.length > 5
            ? t('common.moreRows', { count: res.skipped.length - 5 })
            : '';
        toast.warning(t('common.skippedRows', { count: res.skipped.length }), {
          description: shown + more,
        });
      }
      onImported();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.fileLoadError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>{t('studentsImport.title')}</CardTitle>
        <CardDescription>{t('studentsImport.desc')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button onClick={pickAndImport} disabled={busy}>
          {busy ? t('common.loading') : t('studentsImport.pickFile')}
        </Button>
        <Button variant="outline" onClick={() => setCreateOpen(true)}>
          {t('studentsImport.createManually')}
        </Button>
      </CardContent>

      <CreateStudentDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={onImported}
      />
    </Card>
  );
}
