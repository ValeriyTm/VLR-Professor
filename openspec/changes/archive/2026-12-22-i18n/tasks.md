# Tasks

## 1. Инфраструктура i18n

- [x] 1.1 Установить `i18next` + `react-i18next`; создать `src/renderer/src/i18n/` с `index.ts` (init, `initI18n()`, `changeLanguage`) и словарями `locales/ru.ts`, `locales/en.ts` (TS-объекты, `as const`); общий словарь для main — `src/shared/i18n-dicts.ts` — проверка: `npx tsc --noEmit` без ошибок
- [x] 1.2 IPC `settings:getLanguage` (эффективный язык: `app_settings.language` ?? детект `app.getLocale()` → `en*` = `en`, иначе `ru`; невалидное → `ru`) и `settings:setLanguage` (валидация `ru`/`en`, запись в `app_settings`); repo `get/setAppSetting` переиспользуется — проверка: unit-тесты IPC (детект en/ru, fallback, валидация), `npx tsc --noEmit`
- [x] 1.3 preload + типы `AppApi` (`getLanguage`, `setLanguage`); `App.tsx` — `await initI18n()` до первого рендера — проверка: приложение стартует, язык применяется

## 2. Миграция UI на ключи переводов

- [x] 2.1 `Titlebar`, `AboutDialog`, главное меню (`App.tsx`), `TeacherLogin`, `StudentLogin`, `StudentShell`, `TeacherShell` (включая вкладки и «выйти») — все строки через `t()` — проверка: `grep` кириллицы в этих файлах пуст, ручной прогон экранов на RU и EN
- [x] 2.2 Экраны и компоненты студента: `TestScreen`, списки, диалоги результатов, `PracticeScreen`/`ExamScreen` — все строки через `t()`, плюрализация «N студентов/вопросов» через i18next-формы — проверка: прогон практики/экзамена на обоих языках
- [x] 2.3 Компоненты преподавателя: `ImportPanel`, `QuestionsTable`, `StudentsTable`, `StatsPanel`, `UniversityPanel`, `TechInfoPanel`, `ExamParamsPanel`, диалоги создания/редактирования — все строки через `t()` — проверка: прогон всех вкладок на обоих языках
- [x] 2.4 `src/main/i18n.ts` — словарь main-процесса из `shared/i18n-dicts.ts`; локализация текстов ошибок IPC, диалогов файлов и имён файлов по умолчанию по текущему языку (чтение `app_settings.language` ?? детект) — проверка: unit-тест выбора словаря по языку

## 3. xlsx-локализация

- [x] 3.1 `src/main/xlsx/questions.ts`: карта заголовков RU/EN; шаблон и экспорт — по текущему языку; парсер принимает оба набора (нормализация заголовков → канонический ключ) — проверка: unit-тесты парсера на RU/EN/смешанные заголовки, тест шаблона на обоих языках
- [x] 3.2 `src/main/xlsx/students.ts`: то же для `Group/Surname/Name/Patronymic` — проверка: unit-тесты парсера и шаблона
- [x] 3.3 `src/main/xlsx/results-merge.ts` + `export.ts`: двуязычные заголовки статистики, `STATUS_LABELS`/`STATUS_REVERSE` на обоих языках, формат даты по локали (`дд.мм.гггг чч:мм` / `YYYY-MM-DD HH:mm`), парсер дат принимает оба формата — проверка: unit-тесты round-trip экспорт→импорт на обоих языках и кросс-языковой импорт

## 4. Настройки и инсталлятор

- [x] 4.1 Переименовать вкладку «Университет» → «Настройки»; `UniversityPanel` — добавить `LanguageSelector` (RU/EN) с сохранением через `setLanguage` + `i18next.changeLanguage` — проверка: смена языка вживую без перезапуска, значение в БД
- [x] 4.2 `build/installer.nsh`: английская локаль MUI2 + авто-выбор по `HKCU\Control Panel\International\Locale` (en → English, иначе Russian); fallback — русский — проверка: `npm run package`, smoke-тест установщика (если осуществимо в этой сессии; иначе отметить follow-up)

## 5. Проверки

- [x] 5.1 `npx vitest run` — все тесты зелёные (включая новые i18n/xlsx)
- [x] 5.2 `npx tsc --noEmit`, `npx oxlint` — чисто; grep кириллицы в `src/renderer` — только в словарях `locales/`
- [ ] 5.3 Live-проверка с пользователем: первый запуск (детект), смена языка, xlsx-шаблон/импорт на обоих языках
