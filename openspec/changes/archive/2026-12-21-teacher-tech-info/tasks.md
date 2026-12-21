# Tasks

## 1. IPC и типы

- [x] 1.1 `main.ts`: передать `userDataPath`/`dbPath`/`imagesPath` в deps `registerIpcHandlers`; в `ipc/index.ts` — каналы `app:getPaths` (возвращает пути) и `app:openExternal` (`shell.openExternal` с whitelist https + github.com); preload + типы `AppApi` — проверка: `npx tsc --noEmit` без ошибок, unit-тест IPC на оба канала (whitelist отклоняет чужие URL)
- [x] 1.2 Компонент `components/teacher/TechInfoPanel.tsx`: секции «Данные» (userData/db/images пути + подсказка Win+R), «Переустановка», «Обновления» (кнопка → `app.openExternal` на GitHub Releases) — проверка: вкладка открывается, пути отображаются, ссылка открывает браузер
- [x] 1.3 Вкладка «Техническая информация» в `TeacherShell.tsx` — проверка: вкладка видна последней и переключается
- [x] 1.4 `npx vitest run`, `npx tsc --noEmit`, `npx oxlint` — всё зелёное

## Workflow follow-up

- Live-проверка с пользователем перед archive.
- Архивировать change после подтверждения.
