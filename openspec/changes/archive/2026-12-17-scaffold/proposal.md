# Proposal

## Why

Приложение VLR Professor — greenfield-проект: кода ещё нет. Первый change
необходим, чтобы поднять запускаемый каркас (Electron + React + TS),
на котором будут строиться все остальные changes из `docs/roadmap.md`.
Без scaffold невозможно проверить ни один последующий инкремент.

## What Changes

- Инициализация проекта Electron Forge (Vite + TypeScript шаблон) с
  основной структурой `src/main`, `src/preload`, `src/renderer`.
- Настройка UI-стека: Tailwind CSS, shadcn/ui, sonner (уведомления).
- Экран запуска: логотип (`logo.png`) → главное меню с двумя кнопками
  «Студент» и «Преподаватель».
- Каркас навигации: выбор роли определяет дальнейший путь (заглушки-
  экраны для разделов преподавателя и студента до следующих changes).
- IPC-каркас: типизированный preload-мост main ↔ renderer для будущих
  API (БД, файлы, настройки).
- Загрузка `.env` (`TEACHER_PASSWORD`, `MASTER_PASSWORD`) на уровне
  main-процесса.
- Тёмная тема по умолчанию: чёрный фон, белый текст, акценты пурпурный
  и бирюзовый.
- Vitest в проекте для последующих unit-тестов.

## Capabilities

### New Capabilities

- `app-shell`: каркас приложения — окно, экран логотипа, главное меню
  с выбором роли, навигация между разделами, IPC-мост, тема оформления,
  конфигурация через `.env`.

### Modified Capabilities

<!-- Нет — первый change, существующих specs нет. -->

## Impact

- **Код**: создаётся вся структура проекта (Electron Forge scaffold).
- **Зависимости**: electron, electron-forge, vite, react, tailwindcss,
  shadcn/ui-зависимости, sonner, vitest, typescript.
- **Файлы**: `.env.example`, `logo.png` (уже в корне), конфиги
  forge/vite/tailwind.
- **Системы**: нет внешних интеграций; `.env` — единственная
  конфигурация.
- **Out of scope**: БД и Drizzle (change `data-layer`), любая бизнес-
  логика (вопросы, студенты, экзамены), авторизация (пароли проверяются
  в следующих changes), сборка установщика `.exe` (настраивается позже).
