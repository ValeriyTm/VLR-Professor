# Design

## Context

Greenfield Electron-приложение. Выбранный стек зафиксирован в
`docs/requirements.md` и `openspec/config.yaml`: Electron Forge + Vite +
TypeScript, React, Tailwind, shadcn/ui, sonner. Целевая платформа —
Windows 10 Pro x64. Код ещё не существует — закладываем структуру,
которая выдержит последующие changes (БД, IPC API, навигация).

## Goals / Non-Goals

**Goals:**

- Запускаемый Electron-каркас с HMR для renderer (Vite).
- Чёткое разделение main / preload / renderer.
- Типизированный IPC-мост, расширяемый без переписывания.
- Тёмная тема и логотип как часть каркаса.

**Non-Goals:**

- БД, авторизация, бизнес-логика (следующие changes).
- Сборка `.exe`-установщика (отдельная задача позже).
- Автообновления, кросс-платформенность.

## Decisions

- **Electron Forge + Vite plugin** (`@electron-forge/plugin-vite`), а не
  electron-vite: стек зафиксирован требованиями; Forge даёт готовый
  `npm start` и путь к `make` для установщика.
  Альтернатива — electron-vite: легче, но Forge выбран осознанно.
- **Структура**: `src/main` (main-процесс), `src/preload` (contextBridge),
  `src/renderer` (React). Renderer и main общаются только через
  типизированный API в preload (`window.api`), без прямого Node-доступа
  в renderer — стандартная security-модель Electron.
- **IPC-каркас**: единный модуль `src/main/ipc/` с регистрацией
  handlers; `src/shared/types.ts` — общие типы API. На scaffold хватит
  health-check handler (`ping`), реальные API добавят changes
  `data-layer`+.
- **Навигация renderer**: React state-машина (logo → menu → role section)
  без react-router — разделов мало, вложенный роутинг не нужен.
  Альтернатива — react-router: избыточен для 3 экранов.
- **Tailwind + shadcn/ui**: копируемые компоненты shadcn без runtime-
  зависимостей; тема через CSS-переменные (чёрный фон, пурпурный/бирюзовый
  акценты).
- **.env**: `dotenv` в main-процессе при старте; `.env.example` в репо,
  `.env` в `.gitignore`.
- **Vitest**: только node-окружение для main/shared-логики;
  renderer-компоненты не тестируем (по требованиям).
- **better-sqlite3**: НЕ устанавливаем в этом change — нативный модуль
  требует rebuild под Electron, это задача `data-layer`.

## Risks / Trade-offs

- [Нативные модули позже] → better-sqlite3 отложен в `data-layer`,
  там же настроим rebuild (`@electron/rebuild` или Forge rebuild).
- [HMR main-процесса ограничен] → Vite HMR покрывает renderer;
  изменения main/preload требуют перезапуска `npm start` — принято.
- [shadcn/ui требует Tailwind v4 конфиг] → следуем официальной
  инструкции shadcn для Vite+Tailwind при установке.

## Migration Plan

Не применимо — greenfield. Откат = `git revert` / удаление scaffold.
