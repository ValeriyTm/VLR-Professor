# Tasks

## 1. Иконка и конфигурация Forge

- [x] 1.1 Добавить dev-зависимость `png-to-ico`, npm-скрипт `icon`,
      генерирующий `build/icon.ico` из `logo.png`; проверить, что файл
      создан и `npm run icon` идемпотентен
- [x] 1.2 Обновить `forge.config.mts`: `packagerConfig.name =
'vlr-professor'`, `icon: 'build/icon.ico'`, `asarUnpack:
['**/*.node']`; проверить `npm run package` завершается без ошибок
      и в `out/` появляется папка приложения с `resources/app.asar`

## 2. .env в packaged-режиме

- [x] 2.1 (test-субагент) Vitest-тест: выбор пути `.env` зависит от
      `app.isPackaged` — dev → `getAppPath()`, packaged →
      `getPath('userData')`; проверить `npx vitest run`
- [x] 2.2 (code-субагент) Вынести выбор пути `.env` в тестируемую
      функцию и использовать её в `main.ts`; проверить тест зелёный
- [x] 2.3 Обновить `.env.example` и добавить в него комментарий про
      расположение `.env` в установленной копии (`%APPDATA%\VLR Professor\`);
      проверить содержимое файла

## 3. Сборка и проверка установщика

- [x] 3.1 `npm run make` — убедиться, что better-sqlite3 пересобран
      под Electron без ручного `electron-rebuild`, а в
      `out/make/squirrel.windows/x64/` появился `.exe`-установщик;
      зафиксировать в design/tasks если потребовался fallback
- [ ] 3.2 Smoke-тест: установить `.exe`, запустить, создать
      `%APPDATA%\VLR Professor\.env` с тестовыми паролями, войти
      преподавателем и студентом, пройти тест — проверить запись в
      `vlr-professor.db`; результат зафиксировать в отчёте
- [ ] 3.3 `npx vitest run`, `npm run lint`, `npm run typecheck` —
      всё зелёное после изменений

## Workflow follow-up

- Archive change после live-проверки установщика пользователем.
