import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { ru } from './locales/ru';
import { en } from './locales/en';
import { isLanguage, type Language } from '../../shared/i18n';

void i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
});

/** Переключает язык интерфейса (вызывается после getLanguage/setLanguage). */
export function setLanguage(lang: string): void {
  if (isLanguage(lang)) void i18n.changeLanguage(lang);
}

export function currentLanguage(): Language {
  return isLanguage(i18n.language) ? i18n.language : 'ru';
}

export default i18n;
