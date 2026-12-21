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
import { Label } from '@/renderer/components/ui/label';
import type { StudentInput } from '@/shared/types';

const emptyForm = () => ({
  groupName: '',
  surname: '',
  name: '',
  patronymic: '',
});

export default function CreateStudentDialog({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}) {
  const [form, setForm] = useState(emptyForm);
  const [groups, setGroups] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(emptyForm());
    window.api.db.students
      .groups()
      .then(setGroups)
      .catch(() => setGroups([]));
  }, [open]);

  const set = <K extends keyof ReturnType<typeof emptyForm>>(
    key: K,
    value: ReturnType<typeof emptyForm>[K],
  ) => setForm((f) => ({ ...f, [key]: value }));

  const missingField = (): string | null => {
    if (form.surname.trim() === '') return 'Фамилия';
    if (form.name.trim() === '') return 'Имя';
    if (form.patronymic.trim() === '') return 'Отчество';
    if (form.groupName.trim() === '') return 'Группа';
    return null;
  };

  const submit = async () => {
    const missing = missingField();
    if (missing) {
      toast.error(`Заполните поле «${missing}»`);
      return;
    }
    setBusy(true);
    try {
      const input: StudentInput = {
        groupName: form.groupName.trim(),
        surname: form.surname.trim(),
        name: form.name.trim(),
        patronymic: form.patronymic.trim(),
      };
      const id = await window.api.db.students.create(input);
      if (id === null) {
        toast.error('Студент с таким ФИО и группой уже есть');
        return;
      }
      toast.success('Студент создан');
      onOpenChange(false);
      onCreated();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка создания');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Новый студент</DialogTitle>
          <DialogDescription>
            Заполните ФИО и группу. Группа может быть новой или выбранной
            из существующих.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-3">
          <div className="flex flex-col gap-1">
            <Label htmlFor="s-surname">Фамилия</Label>
            <Input
              id="s-surname"
              value={form.surname}
              onChange={(e) => set('surname', e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="s-name">Имя</Label>
            <Input
              id="s-name"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="s-patronymic">Отчество</Label>
            <Input
              id="s-patronymic"
              value={form.patronymic}
              onChange={(e) => set('patronymic', e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="s-group">Группа</Label>
            <Input
              id="s-group"
              list="s-groups"
              value={form.groupName}
              onChange={(e) => set('groupName', e.target.value)}
            />
            <datalist id="s-groups">
              {groups.map((g) => (
                <option key={g} value={g} />
              ))}
            </datalist>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Отмена
          </Button>
          <Button onClick={submit} disabled={busy}>
            {busy ? 'Сохранение…' : 'Создать'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
