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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/renderer/components/ui/dialog';
import type { QuestionsImportResult } from '@/shared/types';
import CreateQuestionDialog from './CreateQuestionDialog';

export default function ImportPanel({
  onImported,
}: {
  onImported: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [modePrompt, setModePrompt] = useState<string | null>(null);
  const [mode, setMode] = useState<'replace' | 'append'>('replace');
  const [imagesPrompt, setImagesPrompt] = useState<{
    path: string;
    count: number;
  } | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const showResult = (res: QuestionsImportResult) => {
    toast.success(`Загружено вопросов: ${res.loaded}`);
    if (res.mode === 'append' && res.duplicates) {
      toast.info(`Пропущено дубликатов: ${res.duplicates}`);
    }
    if (res.missingImages && res.missingImages.length > 0) {
      toast.warning(`Изображения не найдены: ${res.missingImages.length}`, {
        description: res.missingImages.slice(0, 5).join(', '),
      });
    }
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
  };

  const pickAndImport = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const path = await window.api.files.pickXlsx();
      if (!path) return;
      setModePrompt(path);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка загрузки файла');
    } finally {
      setBusy(false);
    }
  };

  const runImport = async (
    path: string,
    m: 'replace' | 'append',
    imagesDir?: string,
  ) => {
    const res = await window.api.questions.importFile(path, m, imagesDir);
    // в файле есть изображения — сначала поясняющая модалка,
    // затем выбор папки с изображениями
    if ('needsImagesDir' in res) {
      setImagesPrompt({ path, count: res.files.length });
      return;
    }
    showResult(res);
  };

  const confirmMode = async (m: 'replace' | 'append') => {
    const path = modePrompt;
    setModePrompt(null);
    if (!path) return;
    setMode(m);
    setBusy(true);
    try {
      await runImport(path, m);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка загрузки файла');
    } finally {
      setBusy(false);
    }
  };

  const confirmImagesDir = async () => {
    const pending = imagesPrompt;
    setImagesPrompt(null);
    if (!pending) return;
    setBusy(true);
    try {
      const dir = await window.api.files.pickDirectory();
      if (!dir) return;
      await runImport(pending.path, mode, dir);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ошибка загрузки файла');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Загрузка банка вопросов</CardTitle>
        <CardDescription>
          Выберите xlsx-файл с колонками: Глава, Вопрос, A, B, C, D, Правильный
          ответ. После выбора файла нужно будет указать режим: перезаписать
          банк целиком или дозагрузить новые вопросы.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button onClick={pickAndImport} disabled={busy}>
          {busy ? 'Загрузка…' : 'Выбрать файл и загрузить'}
        </Button>
        <Button variant="outline" onClick={() => setCreateOpen(true)}>
          Вручную создать вопрос
        </Button>
      </CardContent>

      <CreateQuestionDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={onImported}
      />

      <Dialog
        open={modePrompt !== null}
        onOpenChange={(open) => {
          if (!open) setModePrompt(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Режим загрузки</DialogTitle>
            <DialogDescription>
              Файл выбран. Как добавить вопросы в банк?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col gap-2 sm:flex-col">
            <Button onClick={() => confirmMode('replace')} disabled={busy}>
              Перезаписать банк
            </Button>
            <Button
              variant="outline"
              onClick={() => confirmMode('append')}
              disabled={busy}
            >
              Дозагрузить к существующим
            </Button>
            <Button
              variant="ghost"
              onClick={() => setModePrompt(null)}
              disabled={busy}
            >
              Отмена
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={imagesPrompt !== null}
        onOpenChange={(open) => {
          if (!open) setImagesPrompt(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Нужны изображения</DialogTitle>
            <DialogDescription>
              В файле указаны изображения для {imagesPrompt?.count ?? 0}{' '}
              вопрос(ов). Сейчас нужно будет выбрать папку, в которой
              лежат эти файлы — программа скопирует их в свои данные.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setImagesPrompt(null)}>
              Отмена
            </Button>
            <Button onClick={confirmImagesDir}>ОК</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
