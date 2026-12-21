import { useEffect, useState, type ReactNode } from 'react';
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
import { Label } from '@/renderer/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/renderer/components/ui/select';
import type { QuestionInput } from '@/shared/types';

const ANSWER_LETTERS = ['A', 'B', 'C', 'D'];

const emptyForm = () => ({
  discipline: '',
  chapter: '',
  text: '',
  note: '',
  image: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  correctAnswer: 1,
});

export default function CreateQuestionDialog({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}) {
  const { t } = useTranslation();
  const [form, setForm] = useState(emptyForm);
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [chapters, setChapters] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(emptyForm());
    window.api.db.questions
      .disciplines()
      .then(setDisciplines)
      .catch(() => setDisciplines([]));
  }, [open]);

  // Главы-подсказки показываем только для существующей дисциплины;
  // для новой дисциплины главу можно ввести только вручную.
  useEffect(() => {
    const d = form.discipline.trim();
    if (d === '' || !disciplines.includes(d)) {
      setChapters([]);
      return;
    }
    window.api.db.questions
      .chapters(d)
      .then(setChapters)
      .catch(() => setChapters([]));
  }, [form.discipline, disciplines]);

  const set = <K extends keyof ReturnType<typeof emptyForm>>(
    key: K,
    value: ReturnType<typeof emptyForm>[K],
  ) => setForm((f) => ({ ...f, [key]: value }));

  const missingField = (): string | null => {
    if (form.discipline.trim() === '') return t('questionsTable.colDiscipline');
    if (form.chapter.trim() === '') return t('questionsTable.colChapter');
    if (form.text.trim() === '') return t('questionsTable.colQuestion');
    if (form.optionA.trim() === '') return t('createQuestion.optionA');
    if (form.optionB.trim() === '') return t('createQuestion.optionB');
    if (form.optionC.trim() === '') return t('createQuestion.optionC');
    if (form.optionD.trim() === '') return t('createQuestion.optionD');
    return null;
  };

  const pickImage = async () => {
    const name = await window.api.files.pickImage();
    if (name) set('image', name);
  };

  const submit = async () => {
    const missing = missingField();
    if (missing) {
      toast.error(t('createQuestion.fillField', { field: missing }));
      return;
    }
    setBusy(true);
    try {
      const input: QuestionInput = {
        discipline: form.discipline.trim(),
        chapter: form.chapter.trim(),
        text: form.text.trim(),
        note: form.note,
        image: form.image.trim(),
        optionA: form.optionA,
        optionB: form.optionB,
        optionC: form.optionC,
        optionD: form.optionD,
        correctAnswer: form.correctAnswer,
      };
      await window.api.db.questions.create(input);
      toast.success(t('createQuestion.created'));
      onOpenChange(false);
      onCreated();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.createError'));
    } finally {
      setBusy(false);
    }
  };

  const field = (
    label: string,
    key: 'discipline' | 'chapter' | 'text' | 'note' | 'image',
    listId?: string,
    extra?: ReactNode,
  ) => (
    <div className="flex flex-col gap-1">
      <Label htmlFor={`q-${key}`}>{label}</Label>
      <div className="flex gap-2">
        <Input
          id={`q-${key}`}
          list={listId}
          value={form[key]}
          onChange={(e) => set(key, e.target.value)}
        />
        {extra}
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t('createQuestion.title')}</DialogTitle>
          <DialogDescription>{t('createQuestion.desc')}</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {field(t('createQuestion.discipline'), 'discipline', 'q-disciplines')}
          <datalist id="q-disciplines">
            {disciplines.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
          {field(t('createQuestion.chapter'), 'chapter', 'q-chapters')}
          <datalist id="q-chapters">
            {chapters.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <div className="sm:col-span-2">
            {field(t('createQuestion.question'), 'text')}
          </div>
          {field(t('createQuestion.note'), 'note')}
          {field(
            t('createQuestion.image'),
            'image',
            undefined,
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={pickImage}
            >
              {t('createQuestion.file')}
            </Button>,
          )}
          {(['optionA', 'optionB', 'optionC', 'optionD'] as const).map(
            (key, i) => (
              <div key={key} className="flex flex-col gap-1">
                <Label htmlFor={`q-${key}`}>{ANSWER_LETTERS[i]}</Label>
                <Input
                  id={`q-${key}`}
                  value={form[key]}
                  onChange={(e) => set(key, e.target.value)}
                />
              </div>
            ),
          )}
          <div className="flex flex-col gap-1">
            <Label>{t('createQuestion.correctAnswer')}</Label>
            <Select
              value={String(form.correctAnswer)}
              onValueChange={(v) => set('correctAnswer', Number(v))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ANSWER_LETTERS.map((l, i) => (
                  <SelectItem key={l} value={String(i + 1)}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button onClick={submit} disabled={busy}>
            {busy ? t('common.saving') : t('common.create')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
