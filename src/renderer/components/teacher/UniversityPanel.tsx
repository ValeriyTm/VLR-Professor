import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Button } from '@/renderer/components/ui/button';
import { Input } from '@/renderer/components/ui/input';
import { Label } from '@/renderer/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/renderer/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/renderer/components/ui/card';
import { setLanguage } from '@/renderer/i18n';
import { isLanguage, type Language } from '@/shared/i18n';

export default function UniversityPanel() {
  const { t, i18n } = useTranslation();
  const [name, setName] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [lang, setLang] = useState<Language>('ru');

  useEffect(() => {
    window.api.db.settings
      .getUniversityName()
      .then(setName)
      .catch(() => toast.error(t('settings.loadUniError')))
      .finally(() => setLoaded(true));
  }, [t]);

  useEffect(() => {
    window.api.db.settings
      .getLanguage()
      .then((l) => setLang(isLanguage(l) ? l : 'ru'))
      .catch(() => {});
  }, []);

  const save = async () => {
    if (name.length > 200) {
      toast.error(t('settings.tooLong'));
      return;
    }
    setBusy(true);
    try {
      await window.api.db.settings.setUniversityName(name.trim());
      toast.success(t('settings.uniSaved'));
    } catch {
      toast.error(t('settings.uniSaveError'));
    } finally {
      setBusy(false);
    }
  };

  const changeLanguage = async (value: string) => {
    if (!isLanguage(value) || value === lang) return;
    const prev = lang;
    setLang(value);
    try {
      await window.api.db.settings.setLanguage(value);
      setLanguage(value);
      void i18n.changeLanguage(value);
      toast.success(t('settings.langSaved'));
    } catch {
      setLang(prev);
      toast.error(t('settings.langSaveError'));
    }
  };

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>{t('settings.universityTitle')}</CardTitle>
          <CardDescription>{t('settings.universityDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="university-name">
              {t('settings.universityName')}
            </Label>
            <Input
              id="university-name"
              value={name}
              maxLength={200}
              onChange={(e) => setName(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              {t('settings.maxChars')}
            </p>
          </div>
          <div>
            <Button onClick={save} disabled={busy || !loaded}>
              {t('common.save')}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('settings.languageTitle')}</CardTitle>
          <CardDescription>{t('settings.languageDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-1.5">
          <Label htmlFor="app-language">{t('settings.languageLabel')}</Label>
          <Select value={lang} onValueChange={(v) => void changeLanguage(v)}>
            <SelectTrigger id="app-language" className="w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ru">{t('settings.langRu')}</SelectItem>
              <SelectItem value="en">{t('settings.langEn')}</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
    </div>
  );
}
