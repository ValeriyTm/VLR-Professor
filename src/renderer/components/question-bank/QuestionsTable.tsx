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
import type { QuestionRecord } from '@/shared/types';

const ANSWER_LETTERS = ['A', 'B', 'C', 'D'];
const ALL = '__all__';

type ConfirmAction = 'cancel' | 'exit' | 'delete' | null;

export default function QuestionsTable({ refreshKey }: { refreshKey: number }) {
  const { t } = useTranslation();
  const [questions, setQuestions] = useState<QuestionRecord[]>([]);
  const [chapters, setChapters] = useState<string[]>([]);
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [chapter, setChapter] = useState<string>(ALL);
  const [discipline, setDiscipline] = useState<string>(ALL);
  const [loading, setLoading] = useState(true);

  const [editId, setEditId] = useState<number | null>(null);
  const [draft, setDraft] = useState<QuestionRecord | null>(null);
  const [editChapters, setEditChapters] = useState<string[]>([]);
  const [confirm, setConfirm] = useState<ConfirmAction>(null);
  const [pendingEditId, setPendingEditId] = useState<number | null>(null);

  const load = () => {
    setLoading(true);
    window.api.db.questions
      .list(
        chapter === ALL ? undefined : chapter,
        discipline === ALL ? undefined : discipline,
      )
      .then(setQuestions)
      .catch(() => setQuestions([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    window.api.db.questions
      .disciplines()
      .then(setDisciplines)
      .catch(() => setDisciplines([]));
  }, [refreshKey]);

  // список глав зависит от выбранной дисциплины
  useEffect(() => {
    window.api.db.questions
      .chapters(discipline === ALL ? undefined : discipline)
      .then(setChapters)
      .catch(() => setChapters([]));
  }, [discipline, refreshKey]);

  const onDisciplineChange = (value: string) => {
    setDiscipline(value);
    setChapter(ALL);
  };

  useEffect(load, [chapter, discipline, refreshKey]);

  // подсказки глав для редактируемой дисциплины
  useEffect(() => {
    if (!draft) {
      setEditChapters([]);
      return;
    }
    const d = draft.discipline.trim();
    window.api.db.questions
      .chapters(d === '' ? undefined : d)
      .then(setEditChapters)
      .catch(() => setEditChapters([]));
  }, [draft?.discipline]); // eslint-disable-line react-hooks/exhaustive-deps

  const editing = editId !== null && draft !== null;
  const original = editing ? questions.find((q) => q.id === editId) : undefined;
  const dirty =
    editing &&
    original !== undefined &&
    JSON.stringify({ ...draft, id: undefined }) !==
      JSON.stringify({ ...original, id: undefined });

  const startEdit = (q: QuestionRecord) => {
    if (editId !== null && editId !== q.id && dirty) {
      setPendingEditId(q.id);
      setConfirm('exit');
      return;
    }
    setEditId(q.id);
    setDraft({ ...q });
  };

  const exitEdit = () => {
    setEditId(null);
    setDraft(null);
    setPendingEditId(null);
  };

  const requestCancel = () => {
    if (dirty) {
      setConfirm('cancel');
      return;
    }
    exitEdit();
  };

  const runConfirm = () => {
    const action = confirm;
    const targetId = pendingEditId;
    setConfirm(null);
    setPendingEditId(null);
    if (action === 'delete') {
      void doDelete();
      return;
    }
    // 'cancel' | 'exit' — выйти из редактирования
    if (targetId !== null) {
      const q = questions.find((x) => x.id === targetId);
      exitEdit();
      if (q) startEdit(q);
      return;
    }
    exitEdit();
  };

  const setField = <K extends keyof QuestionRecord>(
    key: K,
    value: QuestionRecord[K],
  ) => {
    setDraft((d) => (d ? { ...d, [key]: value } : d));
  };

  const draftValid = () => {
    if (!draft) return false;
    return (
      draft.discipline.trim() !== '' &&
      draft.chapter.trim() !== '' &&
      draft.text.trim() !== '' &&
      draft.optionA.trim() !== '' &&
      draft.optionB.trim() !== '' &&
      draft.optionC.trim() !== '' &&
      draft.optionD.trim() !== '' &&
      draft.correctAnswer >= 1 &&
      draft.correctAnswer <= 4
    );
  };

  const save = async () => {
    if (!draft || !editId) return;
    if (!draftValid()) {
      toast.error(t('questionsTable.requiredFields'));
      return;
    }
    try {
      const ok = await window.api.db.questions.update(editId, draft);
      if (!ok) {
        toast.error(t('questionsTable.notFound'));
        return;
      }
      toast.success(t('questionsTable.saved'));
      exitEdit();
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.saveError'));
    }
  };

  const doDelete = async () => {
    if (!editId) return;
    try {
      const ok = await window.api.db.questions.delete(editId);
      if (!ok) {
        toast.error(t('questionsTable.notFound'));
        return;
      }
      toast.success(t('questionsTable.deleted'));
      exitEdit();
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('common.saveError'));
    }
  };

  const exportXlsx = async () => {
    const path = await window.api.files.saveXlsx('questions.xlsx');
    if (!path) return;
    try {
      const count = await window.api.questions.exportXlsx(
        path,
        chapter === ALL ? undefined : chapter,
        discipline === ALL ? undefined : discipline,
      );
      toast.success(t('questionsTable.exportDone', { count }));
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : t('questionsTable.exportError'),
      );
    }
  };

  const confirmText =
    confirm === 'delete'
      ? t('questionsTable.confirmDeleteText')
      : t('questionsTable.confirmCancelText');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted-foreground">
          {t('questionsTable.disciplineLabel')}
        </span>
        <Select value={discipline} onValueChange={onDisciplineChange}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder={t('common.allDisciplines')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>{t('common.allDisciplines')}</SelectItem>
            {disciplines.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {t('questionsTable.chapterLabel')}
        </span>
        <Select value={chapter} onValueChange={setChapter}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder={t('common.allChapters')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>{t('common.allChapters')}</SelectItem>
            {chapters.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {t('common.questionsCount', { count: questions.length })}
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
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setConfirm('delete')}
            >
              {t('questionsTable.deleteQuestion')}
            </Button>
          </div>
        )}
      </div>

      <div className="max-h-[70vh] overflow-auto rounded-md border border-border">
        <Table containerClassName="overflow-visible" className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[3%] bg-background">
                {t('questionsTable.colNo')}
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                {t('questionsTable.colDiscipline')}
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                {t('questionsTable.colChapter')}
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words bg-background">
                {t('questionsTable.colQuestion')}
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[8%] bg-background">
                {t('questionsTable.colNote')}
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[8%] bg-background">
                {t('questionsTable.colImage')}
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                A
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                B
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                C
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[10%] bg-background">
                D
              </TableHead>
              <TableHead className="sticky top-0 h-auto whitespace-normal break-words w-[5%] bg-background">
                {t('questionsTable.colAnswer')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={11}
                  className="text-center text-muted-foreground"
                >
                  {t('common.loading')}
                </TableCell>
              </TableRow>
            )}
            {!loading && questions.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={11}
                  className="text-center text-muted-foreground"
                >
                  {t('questionsTable.empty')}
                </TableCell>
              </TableRow>
            )}
            {!loading &&
              questions.map((q, idx) => {
                const isEditing = editId === q.id && draft !== null;
                return (
                  <TableRow key={q.id}>
                    <TableCell className="align-top">
                      {isEditing ? (
                        <span className="text-muted-foreground">{idx + 1}</span>
                      ) : (
                        <button
                          type="button"
                          title={t('common.edit')}
                          className="cursor-pointer text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                          onClick={() => startEdit(q)}
                        >
                          {idx + 1}
                        </button>
                      )}
                    </TableCell>
                    {isEditing ? (
                      <>
                        <TableCell className="align-top">
                          <Input
                            list="q-edit-disciplines"
                            value={draft.discipline}
                            onChange={(e) =>
                              setField('discipline', e.target.value)
                            }
                          />
                        </TableCell>
                        <TableCell className="align-top">
                          <Input
                            list="q-edit-chapters"
                            value={draft.chapter}
                            onChange={(e) =>
                              setField('chapter', e.target.value)
                            }
                          />
                        </TableCell>
                        <TableCell className="align-top">
                          <Input
                            value={draft.text}
                            onChange={(e) => setField('text', e.target.value)}
                          />
                        </TableCell>
                        <TableCell className="align-top">
                          <Input
                            value={draft.note}
                            onChange={(e) => setField('note', e.target.value)}
                          />
                        </TableCell>
                        <TableCell className="align-top">
                          <Input
                            value={draft.image}
                            onChange={(e) => setField('image', e.target.value)}
                          />
                        </TableCell>
                        {(
                          ['optionA', 'optionB', 'optionC', 'optionD'] as const
                        ).map((key) => (
                          <TableCell key={key} className="align-top">
                            <Input
                              value={draft[key]}
                              onChange={(e) => setField(key, e.target.value)}
                            />
                          </TableCell>
                        ))}
                        <TableCell className="align-top">
                          <Select
                            value={String(draft.correctAnswer)}
                            onValueChange={(v) =>
                              setField('correctAnswer', Number(v))
                            }
                          >
                            <SelectTrigger className="h-9">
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
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell className="align-top break-words whitespace-normal">
                          {q.discipline}
                        </TableCell>
                        <TableCell className="align-top break-words whitespace-normal">
                          {q.chapter}
                        </TableCell>
                        <TableCell className="align-top break-words whitespace-normal">
                          {q.text}
                        </TableCell>
                        <TableCell className="align-top break-words whitespace-normal text-muted-foreground">
                          {q.note}
                        </TableCell>
                        <TableCell className="align-top break-all whitespace-normal text-muted-foreground">
                          {q.image || '—'}
                        </TableCell>
                        <TableCell className="align-top break-words whitespace-normal">
                          {q.optionA}
                        </TableCell>
                        <TableCell className="align-top break-words whitespace-normal">
                          {q.optionB}
                        </TableCell>
                        <TableCell className="align-top break-words whitespace-normal">
                          {q.optionC}
                        </TableCell>
                        <TableCell className="align-top break-words whitespace-normal">
                          {q.optionD}
                        </TableCell>
                        <TableCell className="align-top font-semibold whitespace-normal">
                          {ANSWER_LETTERS[q.correctAnswer - 1] ??
                            q.correctAnswer}
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </div>

      <datalist id="q-edit-disciplines">
        {disciplines.map((d) => (
          <option key={d} value={d} />
        ))}
      </datalist>
      <datalist id="q-edit-chapters">
        {editChapters.map((c) => (
          <option key={c} value={c} />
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
                ? t('questionsTable.confirmDeleteTitle')
                : t('questionsTable.confirmCancelTitle')}
            </DialogTitle>
            <DialogDescription>{confirmText}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirm(null)}>
              {t('questionsTable.back')}
            </Button>
            <Button
              variant={confirm === 'delete' ? 'destructive' : 'default'}
              onClick={runConfirm}
            >
              {confirm === 'delete'
                ? t('questionsTable.deleteQuestion')
                : t('questionsTable.cancelEdit')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
