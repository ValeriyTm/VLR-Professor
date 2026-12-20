# Proposal

## Why

Текущий установщик (Squirrel.Windows) не даёт пользователю выбора:
фиксированная директория, нет ярлыка на рабочем столе, нет деинсталлятора
с опциями. Для раздачи преподавателям нужен нормальный мастер установки
(NSIS): выбор папки, ярлык, опция очистки старых данных (БД) при установке
и при удалении — чтобы каждый преподаватель мог начать с чистой базой.

## What Changes

- **BREAKING (для сборки)**: maker `MakerSquirrel` заменяется на
  `electron-forge-maker-nsis` (electron-builder NSIS через Forge makers);
  `MakerZIP` сохраняется. Squirrel-артефакты (nupkg, RELEASES) больше
  не собираются.
- Установщик становится интерактивным мастером (assisted installer):
  выбор директории установки, опция создания ярлыка на рабочем столе.
- На странице установки — опция «Удалить данные предыдущей установки»
  (файлы БД `vlr-professor.db*` и `.env` в `%APPDATA%\VLR Professor\`).
- Деинсталлятор получает страницу с опцией «Удалить данные приложения»
  (та же область файлов).
- Имя файла установщика сохраняется (`VLR Professor-<version> Setup.exe`),
  CI-workflow обновляется под новый путь артефакта в `out/make/`.
- Установка per-user в `%LocalAppData%\Programs\VLR Professor`
  (без прав администратора).

## Capabilities

### New Capabilities

(нет)

### Modified Capabilities

- `packaging`: требования к установщику — Squirrel заменяется NSIS-мастером
  с выбором директории, ярлыком и опциями очистки данных при установке
  и удалении.

## Impact

- `forge.config.mts`: makers Squirrel → NSIS (+ при необходимости
  `electron-builder.yml` с `appId`), `iconUrl` удаляется.
- Новый dev-dependency `electron-forge-maker-nsis` (версия ≥7 дней
  от публикации) и, при необходимости, `electron-builder`/`app-builder-lib`.
- Custom NSIS-скрипт (`build/installer.nsh`): страницы опций очистки БД.
- `.github/workflows/release.yml`: путь к Setup.exe в `out/make/`.
- `%LocalAppData%`-установки Squirrel предыдущих версий не мигрируют —
  старый установщик остаётся отдельной записью в «Приложениях».
- Out of scope: code signing, автообновления, macOS/Linux, per-machine
  установка.
