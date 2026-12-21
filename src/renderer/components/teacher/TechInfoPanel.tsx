import { useEffect, useState } from 'react';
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

const RELEASES_URL =
  'https://github.com/ValeriyTm/VLR-Professor/releases';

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
  const [paths, setPaths] = useState<AppPaths | null>(null);

  useEffect(() => {
    window.api.window
      .getPaths()
      .then(setPaths)
      .catch(() => toast.error('Не удалось загрузить пути к данным'));
  }, []);

  const openReleases = async () => {
    const ok = await window.api.window.openExternal(RELEASES_URL);
    if (!ok) toast.error('Не удалось открыть ссылку');
  };

  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Данные приложения</CardTitle>
          <CardDescription>
            База данных и изображения вопросов хранятся в профиле
            пользователя Windows. Быстрый переход к папке: нажмите
            Win+R, вставьте путь и нажмите Enter.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {paths ? (
            <>
              <PathRow
                label="Папка данных"
                value={displayPath(paths.userDataPath, paths.userDataPath)}
              />
              <PathRow
                label="База данных"
                value={displayPath(paths.dbPath, paths.userDataPath)}
              />
              <PathRow
                label="Изображения вопросов"
                value={displayPath(paths.imagesPath, paths.userDataPath)}
              />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Загрузка…</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Переустановка</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>
            Для обновления скачайте новый установщик со страницы релизов и
            запустите его — он перезапишет старую версию, сохранив данные.
          </p>
          <p>
            Если нужно начать с чистого листа, удалите файл базы данных
            vlr-professor.db в папке данных — при следующем запуске она
            создастся заново. Можно также оставить БД как есть.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Обновления</CardTitle>
          <CardDescription>
            Новые версии публикуются на GitHub Releases.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="secondary" onClick={() => void openReleases()}>
            Открыть страницу релизов
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
