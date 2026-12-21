export type Language = 'ru' | 'en';

export const LANGUAGES = ['ru', 'en'] as const;

export const LANGUAGE_SETTING_KEY = 'language';

export function isLanguage(value: unknown): value is Language {
  return value === 'ru' || value === 'en';
}

/** Детект языка по системной локали ('en-US' → 'en', остальное → 'ru'). */
export function detectLanguage(locale: string | undefined): Language {
  return locale?.toLowerCase().startsWith('en') ? 'en' : 'ru';
}

/**
 * Эффективный язык: сохранённое значение, если валидно;
 * иначе — детект по локали ОС; при отсутствии локали — 'ru'.
 */
export function resolveLanguage(
  stored: string,
  systemLocale?: string,
): Language {
  if (isLanguage(stored)) return stored;
  return detectLanguage(systemLocale);
}
