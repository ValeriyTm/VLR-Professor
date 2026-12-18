# VLR Professor — AGENTS.md

Десктопное приложение для Windows 10 Pro x64: преподаватель загружает
вопросы и студентов из xlsx, студенты проходят тесты (практика/экзамен)
с записью результатов в SQLite.

## Источники истины

- `docs/requirements.md` — полные требования к MVP (единственный источник)
- `docs/roadmap.md` — декомпозиция на OpenSpec changes, порядок и scope
- `openspec/` — spec-driven workflow (changes, specs, tasks)

## Процесс разработки (OpenSpec + agentic TDD)

1. **Propose**: для каждого change из roadmap генерируются
   `proposal.md`, `design.md`, `specs/`, `tasks.md` в
   `openspec/changes/<slug>/`. Пользователь ревьюит артефакты ДО apply.
2. **Apply**: реализация по `tasks.md` по agentic TDD —
   test-субагент (Vitest) пишет тест → code-субагент реализует →
   review-субагент проверяет. UI-компоненты не покрываются тестами.
3. **Live-проверка**: перед archive change запускается приложение
   (`npm start`), проверяется ключевой сценарий change.
4. **Archive**: `/openspec-archive` переносит дельты specs в
   `openspec/specs/`, change уходит в `changes/archive/`.
5. **Пауза**: допустима после любого archive; состояние — в `openspec/`
   и git. Новая сессия подхватывает с текущего change.

## Стек

- Electron Forge + Vite + TypeScript, React, Tailwind CSS, shadcn/ui, sonner
- better-sqlite3 + Drizzle ORM (БД в `%APPDATA%/VlrProfessor/`)
- Zod, `read-excel-file/node` + `write-excel-file/node`
- Пароли: scrypt (`node:crypto`); `.env`: `TEACHER_PASSWORD`, `MASTER_PASSWORD`
- Тесты: Vitest (логика) + Playwright (точечные E2E)
- UI: чёрный фон, белый текст, акценты пурпурный/бирюзовый; `logo.png` в корне

## Команды

- `npm start` — запуск приложения в dev-режиме (Vite HMR для renderer)
- `npx vitest run` — unit-тесты
- `npx playwright test` — E2E (когда появятся)
- `npm run package` / `make` — сборка установщика (на этапе позже)

## Правила

- Не выходить за scope текущего change (см. `docs/roadmap.md`)
- Требования не дублировать: источник — `docs/requirements.md`,
  рабочие дельты — в `openspec/changes/<slug>/specs/`
- Коммит после каждого archive и на контрольных точках
- Не коммитить `.env`, `node_modules`, `dist`, `*.db`
- UI: только токены из `docs/design-system.md` (без hex/raw-палитр);
  декомпозиция — `components/ui` (shadcn), `components/`, `screens/`
