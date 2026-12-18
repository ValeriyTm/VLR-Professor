import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/renderer/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/renderer/components/ui/table';
import type { StudentRecord } from '@/shared/types';

function fullName(s: Pick<StudentRecord, 'surname' | 'name' | 'patronymic'>) {
  return `${s.surname} ${s.name} ${s.patronymic}`;
}

export default function StudentsTable({
  refreshKey,
  onChanged,
}: {
  refreshKey: number;
  onChanged: () => void;
}) {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [toDelete, setToDelete] = useState<StudentRecord | null>(null);
  const [busy, setBusy] = useState(false);

  const reload = () => {
    setLoading(true);
    window.api.db.students
      .list()
      .then(setStudents)
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  };

  useEffect(reload, [refreshKey]);

  const resetPassword = async (s: StudentRecord) => {
    try {
      const ok = await window.api.auth.resetStudentPassword(s.id);
      if (ok) toast.success(`Пароль ${s.surname} сброшен`);
      else toast.error('Не удалось сбросить пароль');
    } catch {
      toast.error('Не удалось сбросить пароль');
    }
  };

  const confirmDelete = async () => {
    if (!toDelete || busy) return;
    setBusy(true);
    try {
      const ok = await window.api.db.students.delete(toDelete.id);
      if (ok) {
        toast.success('Студент удалён');
        setToDelete(null);
        onChanged();
      } else {
        toast.error('Не удалось удалить студента');
      }
    } catch {
      toast.error('Не удалось удалить студента');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <span className="text-sm text-muted-foreground">
        {students.length} студентов
      </span>
      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ФИО</TableHead>
              <TableHead className="w-48">Группа</TableHead>
              <TableHead className="w-64">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center text-muted-foreground"
                >
                  Загрузка…
                </TableCell>
              </TableRow>
            )}
            {!loading && students.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center text-muted-foreground"
                >
                  Список пуст — загрузите xlsx-файл
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              students.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>{fullName(s)}</TableCell>
                  <TableCell>{s.groupName}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => resetPassword(s)}
                      >
                        Сбросить пароль
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setToDelete(s)}
                      >
                        Удалить
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      <Dialog
        open={toDelete !== null}
        onOpenChange={(o) => !o && setToDelete(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Удалить студента?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            {toDelete ? fullName(toDelete) : ''} будет удалён из списка.
            Результаты его экзаменов сохранятся в статистике.
          </p>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setToDelete(null)}>
              Отмена
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={busy}
            >
              Удалить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
