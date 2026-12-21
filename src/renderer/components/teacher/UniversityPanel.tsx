import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';

export default function UniversityPanel() {
  const [name, setName] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.api.db.settings
      .getUniversityName()
      .then(setName)
      .catch(() => toast.error('Не удалось загрузить имя университета'))
      .finally(() => setLoaded(true));
  }, []);

  const save = async () => {
    if (name.length > 200) {
      toast.error('Имя не должно превышать 200 символов');
      return;
    }
    setBusy(true);
    try {
      await window.api.db.settings.setUniversityName(name.trim());
      toast.success('Имя университета сохранено');
    } catch {
      toast.error('Не удалось сохранить имя университета');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Название университета</CardTitle>
        <CardDescription>
          Отображается на стартовом экране над кнопками выбора роли.
          Оставьте пустым, чтобы не показывать.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="university-name">Имя университета</Label>
          <Input
            id="university-name"
            value={name}
            maxLength={200}
            onChange={(e) => setName(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">До 200 символов</p>
        </div>
        <div>
          <Button onClick={save} disabled={busy || !loaded}>
            Сохранить
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
