import {
  LANGUAGE_SETTING_KEY,
  resolveLanguage,
  type Language,
} from '../shared/i18n';
import { getAppSetting, type Db } from './db/repo';

/** Эффективный язык main-процесса: настройка из БД ?? локаль ОС. */
export function currentLanguage(db: Db, systemLocale?: string): Language {
  return resolveLanguage(getAppSetting(db, LANGUAGE_SETTING_KEY), systemLocale);
}
