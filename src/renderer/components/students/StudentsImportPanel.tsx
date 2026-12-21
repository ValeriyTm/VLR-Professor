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
import CreateStudentDialog from './CreateStudentDialog';

export default function StudentsImportPanel({
  onImported,
}: {
  onImported: () => void;
}) {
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
        `Добавлено: ${res.added}, дубликатов пропущено: ${res.duplicates}`,
      );
      if (res.skipped.length > 0) {
        const shown = res.skipped
          .slice(0, 5)
          .map((s) => `стр. ${s.row}: ${s.reason}`)
          .join('; ');
        const more =
          res.skipped.length > 5 ? ` … и ещё ${res.skipped.length - 5}` : '';
        toast.warning(`Пропущено строк: ${res.skipped.length}`, {
          description: shown + more,
        });
      }
      onImported();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка загрузки файла');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Загрузка списка студентов</CardTitle>
        <CardDescription>
          Выберите xlsx-файл с колонками: Группа, Фамилия, Имя, Отчество. Новые
          записи добавляются, дубликаты (ФИО+группа) пропускаются.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button onClick={pickAndImport} disabled={busy}>
          {busy ? 'Загрузка…' : 'Выбрать файл и загрузить'}
        </Button>
        <Button variant="outline" onClick={() => setCreateOpen(true)}>
          Вручную создать студента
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
