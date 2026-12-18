# Proposal

## Why

Scaffold дал запускаемый каркас, но данных нет. `data-layer` — фундамент
для всех следующих changes: без БД и IPC API нельзя реализовать банк
вопросов, студентов, экзамены. Пароли (scrypt) — часть этого слоя,
т.к. без хранения кредов не работает ни один сценарий входа.

## What Changes

- SQLite-база в `%APPDATA%/VlrProfessor/` (better-sqlite3 + Drizzle ORM).
- Схема БД по `docs/requirements.md` §5: `questions`, `students`,
  `exam_settings`, `grade_thresholds`, `exam_results`.
- Инициализация БД при старте main-процесса: создание файла, таблиц,
  сидинг дефолтных `exam_settings` (10 вопросов / 30 мин) и
  `grade_thresholds` (90/75/60).
- scrypt-хэширование паролей (`node:crypto`): hash/verify, политика
  длины 3–20 (алфавит проверяется на уровне вызывающего кода).
- Типизированный IPC API (`window.api.db.*`, `window.api.auth.*`)
  для renderer: CRUD-операции и проверка паролей.
- Vitest-тесты: схема, CRUD, scrypt round-trip, валидация.

## Capabilities

### New Capabilities

- `database`: хранение данных приложения — расположение файла БД,
  схема таблиц, инициализация/сидинг, операции чтения/записи через
  типизированный API.
- `passwords`: хранение и проверка паролей — scrypt-хэши, мастер-
  и преподавательский пароли из `.env`/БД, политика длины.

### Modified Capabilities

<!-- Нет — новые capabilities, существующие specs не меняются. -->

## Impact

- **Код**: `src/main/db/` (drizzle schema, connection, repositories),
  `src/main/auth/` (scrypt), расширение `src/main/ipc/` и
  `src/shared/types.ts`.
- **Зависимости**: better-sqlite3, drizzle-orm, drizzle-kit (dev);
  `@electron/rebuild` или forge rebuildConfig для нативного модуля.
- **Файлы**: `.env` уже содержит пароли; БД-файл создаётся в
  `%APPDATA%` (не в репо).
- **Системы**: нет внешних интеграций.
- **Out of scope**: UI для студентов/преподавателя, xlsx-парсинг,
  логика экзамена, смена пароля преподавателя через UI, статистика.
