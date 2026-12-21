import { useEffect, useState } from 'react';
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
import type { AppPaths } from '@/shared/types';

const RELEASES_URL = 'https://github.com/ValeriyTm/VLR-Professor/releases';

function PathRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-muted-foreground">{label}</span>
      <code className="rounded-md border border-border bg-muted px-3 py-2 font-mono text-xs break-all select-all">
        {value}
      </code>
    </div>
  );
}

function displayPath(p: string, userDataPath: string): string {
  // userDataPath = <Roaming>\<AppName>; показываем хвост через %APPDATA%
  const sep = userDataPath.includes('\\') ? '\\' : '/';
  const idx = userDataPath.lastIndexOf(sep);
  const tail = idx >= 0 ? userDataPath.slice(idx) : '';
  if (p === userDataPath) return `%APPDATA%${tail}`;
  if (p.startsWith(userDataPath)) {
    return `%APPDATA%${tail}${p.slice(userDataPath.length)}`;
  }
  return p;
}

export default function TechInfoPanel() {
  const { t } = useTranslation();
  const [paths, setPaths] = useState<AppPaths | null>(null);

  useEffect(() => {
    window.api.window
      .getPaths()
      .then(setPaths)
      .catch(() => toast.error(t('techInfo.loadError')));
  }, []);

  const openReleases = async () => {
    const ok = await window.api.window.openExternal(RELEASES_URL);
    if (!ok) toast.error(t('techInfo.openLinkError'));
  };

  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>{t('techInfo.dataTitle')}</CardTitle>
          <CardDescription>{t('techInfo.dataDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {paths ? (
            <>
              <PathRow
                label={t('techInfo.dataDir')}
                value={displayPath(paths.userDataPath, paths.userDataPath)}
              />
              <PathRow
                label={t('techInfo.database')}
                value={displayPath(paths.dbPath, paths.userDataPath)}
              />
              <PathRow
                label={t('techInfo.images')}
                value={displayPath(paths.imagesPath, paths.userDataPath)}
              />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {t('common.loading')}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('techInfo.reinstallTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>{t('techInfo.reinstallP1')}</p>
          <p>{t('techInfo.reinstallP2')}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('techInfo.updatesTitle')}</CardTitle>
          <CardDescription>{t('techInfo.updatesDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="secondary" onClick={() => void openReleases()}>
            {t('techInfo.openReleases')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
