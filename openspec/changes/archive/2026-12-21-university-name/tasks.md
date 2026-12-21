# Tasks

## 1. БД и репозиторий

- [x] 1.1 Добавить таблицу `app_settings` (key TEXT PRIMARY KEY, value TEXT) в `schema.ts` (Drizzle) и `init.ts` (CREATE TABLE IF NOT EXISTS) + repo-функции `getAppSetting`/`setAppSetting` и обёртки `getUniversityName`/`setUniversityName` со схемой Zod (`z.string().max(200)`, ключ `'university_name'`) — проверка: юнит-тесты repo на запись/чтение/валидацию/обновление старой БД зелёные
- [x] 1.2 IPC-каналы `db:settings:getUniversityName`/`db:settings:setUniversityName` (Zod-валидация входа), preload-методы и типы `AppApi` — проверка: `npx tsc --noEmit` без ошибок

## 2. UI

- [x] 2.1 Компонент `components/teacher/UniversityPanel.tsx`: Input + «Сохранить», загрузка текущего имени, toast при успехе, лимит 200 символов — проверка: вкладка открывается, значение подгружается
- [x] 2.2 Вкладка «Университет» в `TeacherShell.tsx` (TabsTrigger/TabsContent) — проверка: вкладка видна и переключается
- [x] 2.3 `App.tsx`: на экране `menu` загружать имя через IPC и показывать над кнопками при непустом значении — проверка: после задания имени и возврата в меню имя видно; при пустом — нет

## 3. Проверки

- [x] 3.1 `npx vitest run`, `npx tsc --noEmit`, `npx oxlint` — всё зелёное

## Workflow follow-up

- Live-проверка с пользователем перед archive.
- Архивировать change после подтверждения.
