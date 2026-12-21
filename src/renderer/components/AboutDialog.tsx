import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/renderer/components/ui/dialog';
import type { AppInfo } from '@/shared/types';

export default function AboutDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const [info, setInfo] = useState<AppInfo | null>(null);

  useEffect(() => {
    if (open) void window.api?.window.appInfo().then(setInfo);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{t('about.title')}</DialogTitle>
          <DialogDescription className="pt-2 text-foreground">
            <span className="block text-lg font-semibold">
              {info?.name ?? 'VLR Professor'}
            </span>
            <span className="mt-1 block text-sm">
              {t('about.version', { version: info?.version ?? '—' })}
            </span>
            {info?.author?.name && (
              <span className="mt-1 block text-sm text-muted-foreground">
                {t('about.author', { name: info.author.name })}
                {info.author.email ? ` (${info.author.email})` : ''}
              </span>
            )}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
