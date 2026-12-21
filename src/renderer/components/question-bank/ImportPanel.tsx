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
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [modePrompt, setModePrompt] = useState<string | null>(null);
  const [mode, setMode] = useState<'replace' | 'append'>('replace');
  const [imagesPrompt, setImagesPrompt] = useState<{
    path: string;
    count: number;
  } | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const showResult = (res: QuestionsImportResult) => {
    toast.success(t('questionsImport.loaded', { count: res.loaded }));
    if (res.mode === 'append' && res.duplicates) {
      toast.info(
        t('questionsImport.duplicatesSkipped', { count: res.duplicates }),
      );
    }
    if (res.missingImages && res.missingImages.length > 0) {
      toast.warning(
        t('questionsImport.missingImages', { count: res.missingImages.length }),
        {
          description: res.missingImages.slice(0, 5).join(', '),
        },
      );
    }
    if (res.skipped.length > 0) {
      const shown = res.skipped
        .slice(0, 5)
        .map((s) => t('common.', { row: s.row, reason: s.reason }))
        .join('; ');
      const more =
        res.skipped.length > 5
          ? t('common.', { count: res.skipped.length - 5 })
          : '';
      toast.warning(t('common.s', { count: res.skipped.length }), {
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
      toast.error(e instanceof Error ? e.message : t('common.fileLoadError'));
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
      toast.error(e instanceof Error ? e.message : t('common.fileLoadError'));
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
      toast.error(e instanceof Error ? e.message : t('common.fileLoadError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>{t('questionsImport.title')}</CardTitle>
        <CardDescription>{t('questionsImport.desc')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button onClick={pickAndImport} disabled={busy}>
          {busy ? t('common.loading') : t('questionsImport.pickFile')}
        </Button>
        <Button variant="outline" onClick={() => setCreateOpen(true)}>
          {t('questionsImport.createManually')}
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
            <DialogTitle>{t('questionsImport.modeTitle')}</DialogTitle>
            <DialogDescription>
              {t('questionsImport.modeDesc')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col gap-2 sm:flex-col">
            <Button onClick={() => confirmMode('replace')} disabled={busy}>
              {t('questionsImport.replace')}
            </Button>
            <Button
              variant="outline"
              onClick={() => confirmMode('append')}
              disabled={busy}
            >
              {t('questionsImport.append')}
            </Button>
            <Button
              variant="ghost"
              onClick={() => setModePrompt(null)}
              disabled={busy}
            >
              {t('common.cancel')}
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
            <DialogTitle>{t('questionsImport.imagesTitle')}</DialogTitle>
            <DialogDescription>
              {t('questionsImport.imagesDesc', {
                count: imagesPrompt?.count ?? 0,
              })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setImagesPrompt(null)}>
              {t('common.cancel')}
            </Button>
            <Button onClick={confirmImagesDir}>{t('common.ok')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
