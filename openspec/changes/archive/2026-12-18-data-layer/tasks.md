# Tasks

## 1. Зависимости и нативный модуль

- [x] 1.1 [code] Установить `better-sqlite3`, `drizzle-orm`, `zod`; dev: `drizzle-kit`, `@electron/rebuild`; проверить: `npm ls` без ошибок.
- [x] 1.2 [code] Настроить rebuild better-sqlite3 под Electron (`@electron/rebuild` или forge rebuildConfig + npm-скрипт); проверить: `npm start` стартует без ошибок нативного модуля, подключение к БД работает.

## 2. Слой базы данных (database)

- [x] 2.1 [test] [test-субагент] Vitest-тесты схемы: создание всех таблиц, уникальность студента (ФИО+группа), FK exam_results→students; проверить: тесты на temp-файле БД зелёные.
- [x] 2.2 [code] Реализовать `src/main/db/schema.ts` (drizzle-таблицы по спеке + снапшот-колонки ФИО в exam_results) и `src/main/db/init.ts` (путь через `app.getPath('userData')`, CREATE TABLE IF NOT EXISTS, сидинг settings/thresholds); проверить: при первом запуске файл и таблицы создаются.
- [x] 2.3 [code] Реализовать repositories: questions (replaceAll транзакцией, list с фильтром по главе), students (add с дедупликацией, list, delete, setPasswordHash), exam_settings/grade_thresholds (get/set с zod-валидацией диапазонов), exam_results (insert со снапшотом ФИО, listByStudent, статистика); проверить: покрыто unit-тестами 2.4.
- [x] 2.4 [test] [test-субагент] Тесты repositories: перезапись вопросов атомарна, дедуп студентов, валидация настроек (5–30, 10–60, пороги по убыванию), запись результата со снапшотом; проверить: `npx vitest run` зелёный.

## 3. Пароли (passwords)

- [x] 3.1 [test] [test-субагент] Тесты scrypt: hash→verify round-trip, разные соли, неверный пароль отклоняется, длина 3–20 валидируется; проверить: тесты зелёные.
- [x] 3.2 [code] Реализовать `src/main/auth/passwords.ts`: `hashPassword`, `verifyPassword`, `validatePasswordLength`, `verifyTeacherPassword(env, input)` (TEACHER_PASSWORD + MASTER_PASSWORD override), формат `salt:hash`; проверить: юнит-тесты 3.1 проходят.
- [x] 3.3 [code] Реализовать операции жизненного цикла пароля студента в IPC-слое: установка при первом входе, проверка, сброс (password_hash=NULL); проверить: тесты + ручная проверка через IPC.

## 4. IPC API

- [x] 4.1 [code] Расширить `src/shared/types.ts`: `window.api.db.*` и `window.api.auth.*` со всеми операциями; проверить: typecheck без ошибок.
- [x] 4.2 [code] Реализовать IPC-handlers в `src/main/ipc/` с zod-валидацией входа и вызовом repositories/auth; проверить: renderer может вызвать каждую операцию через `window.api` (ручная проверка в devtools).

## 5. Интеграционная проверка

- [x] 5.1 [review] Запустить `npm start`: приложение стартует, БД создаётся в `%APPDATA%`, ping + один db-вызов через console; зафиксировать в отчёте ревью.
- [x] 5.2 [code] `npx vitest run` + `npm run typecheck`; проверить: всё зелёное.

## Workflow follow-up

- Перед archive: live-проверка `npm start` и создания БД.
- Синхронизировать requirements.md: путь БД = `%APPDATA%/<productName>` и снапшот-колонки ФИО в exam_results (зафиксировано в design).
- Архивировать после подтверждения пользователя.
