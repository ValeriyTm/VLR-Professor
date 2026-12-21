import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/renderer/components/ui/dialog';
import { Input } from '@/renderer/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/renderer/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/renderer/components/ui/table';
import type { StudentInput, StudentRecord } from '@/shared/types';

const ALL = '__all__';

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
  const [groups, setGroups] = useState<string[]>([]);
  const [group, setGroup] = useState<string>(ALL);
  const [loading, setLoading] = useState(true);

  const [editId, setEditId] = useState<number | null>(null);
  const [draft, setDraft] = useState<StudentInput | null>(null);
  const [confirm, setConfirm] = useState<'cancel' | 'delete' | null>(null);
  const [busy, setBusy] = useState(false);

  const reload = () => {
    setLoading(true);
    window.api.db.students
      .list()
      .then(setStudents)
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reload();
    window.api.db.students
      .groups()
      .then(setGroups)
      .catch(() => setGroups([]));
  }, [refreshKey]);

  const editing = editId !== null && draft !== null;
  const original = editing
    ? students.find((s) => s.id === editId)
    : undefined;
  const dirty =
    editing &&
    original !== undefined &&
    JSON.stringify(draft) !==
      JSON.stringify({
        groupName: original.groupName,
        surname: original.surname,
        name: original.name,
        patronymic: original.patronymic,
      });

  const filtered =
    group === ALL ? students : students.filter((s) => s.groupName === group);

  const startEdit = (s: StudentRecord) => {
    if (editId !== null && editId !== s.id && dirty) {
      setConfirm('cancel');
      return;
    }
    setEditId(s.id);
    setDraft({
      groupName: s.groupName,
      surname: s.surname,
      name: s.name,
      patronymic: s.patronymic,
    });
  };

  const exitEdit = () => {
    setEditId(null);
    setDraft(null);
  };

  const requestCancel = () => {
    if (dirty) {
      setConfirm('cancel');
      return;
    }
    exitEdit();
  };

  const setField = <K extends keyof StudentInput>(
    key: K,
    value: StudentInput[K],
  ) => {
    setDraft((d) => (d ? { ...d, [key]: value } : d));
  };

  const draftValid = () => {
    if (!draft) return false;
    return (
      draft.groupName.trim() !== '' &&
      draft.surname.trim() !== '' &&
      draft.name.trim() !== '' &&
      draft.patronymic.trim() !== ''
    );
  };

  const save = async () => {
    if (!draft || !editId) return;
    if (!draftValid()) {
      toast.error('Заполните все поля');
      return;
    }
    try {
      const res = await window.api.db.students.update(editId, draft);
      if (res === 'duplicate') {
        toast.error('Студент с таким ФИО и группой уже есть');
        return;
      }
      if (res === 'not_found') {
        toast.error('Студент не найден');
        exitEdit();
        onChanged();
        return;
      }
      toast.success('Студент сохранён');
      exitEdit();
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка сохранения');
    }
  };

  const resetPassword = async () => {
    if (!editId) return;
    try {
      const ok = await window.api.auth.resetStudentPassword(editId);
      if (ok) toast.success('Пароль сброшен');
      else toast.error('Не удалось сбросить пароль');
    } catch {
      toast.error('Не удалось сбросить пароль');
    }
  };

  const doDelete = async () => {
    if (!editId || busy) return;
    setBusy(true);
    try {
      const ok = await window.api.db.students.delete(editId);
      if (ok) {
        toast.success('Студент удалён');
        exitEdit();
        onChanged();
      } else {
        toast.error('Не удалось удалить студента');
      }
    } catch {
      toast.error('Не удалось удалить студента');
    } finally {
      setBusy(false);
      setConfirm(null);
    }
  };

  const exportXlsx = async () => {
    const path = await window.api.files.saveXlsx('students.xlsx');
    if (!path) return;
    try {
      const count = await window.api.students.exportXlsx(
        path,
        group === ALL ? undefined : group,
      );
      toast.success(`Экспортировано студентов: ${count}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка экспорта');
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted-foreground">Группа:</span>
        <Select value={group} onValueChange={setGroup}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Все группы" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Все группы</SelectItem>
            {groups.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {filtered.length} студентов
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={exportXlsx}
          disabled={loading}
        >
          Экспорт в xlsx
        </Button>
        {editing && (
          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" onClick={save}>
              Сохранить
            </Button>
            <Button size="sm" variant="outline" onClick={requestCancel}>
              Отмена
            </Button>
            <Button size="sm" variant="outline" onClick={resetPassword}>
              Сбросить пароль
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => setConfirm('delete')}
            >
              Удалить
            </Button>
          </div>
        )}
      </div>

      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[4%]">№</TableHead>
              <TableHead>ФИО</TableHead>
              <TableHead className="w-48">Группа</TableHead>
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
            {!loading && filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center text-muted-foreground"
                >
                  {students.length === 0
                    ? 'Список пуст — загрузите xlsx-файл'
                    : 'Нет студентов в выбранной группе'}
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              filtered.map((s, idx) => {
                const isEditing = editId === s.id && draft !== null;
                return (
                  <TableRow key={s.id}>
                    <TableCell>
                      {isEditing ? (
                        <span className="text-muted-foreground">
                          {idx + 1}
                        </span>
                      ) : (
                        <button
                          type="button"
                          title="Редактировать"
                          className="cursor-pointer text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                          onClick={() => startEdit(s)}
                        >
                          {idx + 1}
                        </button>
                      )}
                    </TableCell>
                    {isEditing ? (
                      <>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            <Input
                              className="w-36"
                              placeholder="Фамилия"
                              value={draft.surname}
                              onChange={(e) =>
                                setField('surname', e.target.value)
                              }
                            />
                            <Input
                              className="w-28"
                              placeholder="Имя"
                              value={draft.name}
                              onChange={(e) =>
                                setField('name', e.target.value)
                              }
                            />
                            <Input
                              className="w-36"
                              placeholder="Отчество"
                              value={draft.patronymic}
                              onChange={(e) =>
                                setField('patronymic', e.target.value)
                              }
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Input
                            list="s-edit-groups"
                            value={draft.groupName}
                            onChange={(e) =>
                              setField('groupName', e.target.value)
                            }
                          />
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell>{fullName(s)}</TableCell>
                        <TableCell>{s.groupName}</TableCell>
                      </>
                    )}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </div>

      <datalist id="s-edit-groups">
        {groups.map((g) => (
          <option key={g} value={g} />
        ))}
      </datalist>

      <Dialog
        open={confirm !== null}
        onOpenChange={(o) => !o && setConfirm(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {confirm === 'delete' ? 'Удалить студента?' : 'Отменить изменения?'}
            </DialogTitle>
          </DialogHeader>
          <DialogDescription>
            {confirm === 'delete'
              ? `${draft ? fullName({ surname: draft.surname, name: draft.name, patronymic: draft.patronymic }) : ''} будет удалён из списка. Результаты его экзаменов сохранятся в статистике.`
              : 'Есть несохранённые изменения. Отменить редактирование?'}
          </DialogDescription>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirm(null)}>
              Назад
            </Button>
            <Button
              variant={confirm === 'delete' ? 'destructive' : 'default'}
              onClick={() => {
                if (confirm === 'delete') {
                  void doDelete();
                } else {
                  setConfirm(null);
                  exitEdit();
                }
              }}
              disabled={busy}
            >
              {confirm === 'delete' ? 'Удалить' : 'Отменить'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
