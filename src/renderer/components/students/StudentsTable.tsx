import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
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
  const original = editing ? students.find((s) => s.id === editId) : undefined;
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
      toast.error(t('studentsTable.fillAll'));
      return;
    }
    try {
      const res = await window.api.db.students.update(editId, draft);
      if (res === 'duplicate') {
        toast.error(t('studentsTable.duplicate'));
        return;
      }
      if (res === 'not_found') {
        toast.error(t('studentsTable.notFound'));
        exitEdit();
        onChanged();
        return;
      }
      toast.success(t('studentsTable.saved'));
      exitEdit();
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.saveError'));
    }
  };

  const resetPassword = async () => {
    if (!editId) return;
    try {
      const ok = await window.api.auth.resetStudentPassword(editId);
      if (ok) toast.success(t('studentsTable.passwordReset'));
      else toast.error(t('studentsTable.passwordResetError'));
    } catch {
      toast.error(t('studentsTable.passwordResetError'));
    }
  };

  const doDelete = async () => {
    if (!editId || busy) return;
    setBusy(true);
    try {
      const ok = await window.api.db.students.delete(editId);
      if (ok) {
        toast.success(t('studentsTable.deleted'));
        exitEdit();
        onChanged();
      } else {
        toast.error(t('studentsTable.deleteError'));
      }
    } catch {
      toast.error(t('studentsTable.deleteError'));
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
      toast.success(t('studentsTable.exportDone', { count }));
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : t('studentsTable.exportError'),
      );
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted-foreground">
          {t('studentsTable.groupLabel')}
        </span>
        <Select value={group} onValueChange={setGroup}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder={t('common.allGroups')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>{t('common.allGroups')}</SelectItem>
            {groups.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {t('common.studentsCount', { count: filtered.length })}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={exportXlsx}
          disabled={loading}
        >
          {t('common.exportXlsx')}
        </Button>
        {editing && (
          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" onClick={save}>
              {t('common.save')}
            </Button>
            <Button size="sm" variant="outline" onClick={requestCancel}>
              {t('common.cancel')}
            </Button>
            <Button size="sm" variant="outline" onClick={resetPassword}>
              {t('studentsTable.resetPassword')}
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => setConfirm('delete')}
            >
              {t('common.delete')}
            </Button>
          </div>
        )}
      </div>

      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[4%]">
                {t('studentsTable.colNo')}
              </TableHead>
              <TableHead>{t('studentsTable.colFio')}</TableHead>
              <TableHead className="w-48">
                {t('studentsTable.colGroup')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center text-muted-foreground"
                >
                  {t('common.loading')}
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
                    ? t('studentsTable.empty')
                    : t('studentsTable.emptyGroup')}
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
                        <span className="text-muted-foreground">{idx + 1}</span>
                      ) : (
                        <button
                          type="button"
                          title={t('common.edit')}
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
                              placeholder={t('studentsTable.surname')}
                              value={draft.surname}
                              onChange={(e) =>
                                setField('surname', e.target.value)
                              }
                            />
                            <Input
                              className="w-28"
                              placeholder={t('studentsTable.name')}
                              value={draft.name}
                              onChange={(e) => setField('name', e.target.value)}
                            />
                            <Input
                              className="w-36"
                              placeholder={t('studentsTable.patronymic')}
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
              {confirm === 'delete'
                ? t('studentsTable.confirmDeleteTitle')
                : t('studentsTable.confirmCancelTitle')}
            </DialogTitle>
          </DialogHeader>
          <DialogDescription>
            {confirm === 'delete'
              ? t('studentsTable.confirmDeleteText', {
                  name: draft
                    ? fullName({
                        surname: draft.surname,
                        name: draft.name,
                        patronymic: draft.patronymic,
                      })
                    : '',
                })
              : t('studentsTable.confirmCancelText')}
          </DialogDescription>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirm(null)}>
              {t('questionsTable.back')}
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
              {confirm === 'delete' ? t('common.delete') : t('common.cancel')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
