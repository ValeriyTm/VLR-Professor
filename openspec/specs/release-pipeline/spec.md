# release-pipeline Specification

## Purpose

Автоматизированная сборка и публикация дистрибутивов приложения
VLR Professor в GitHub Releases по git-тегу: установщик и portable
zip-архив собираются в CI и прикрепляются к релизу.

## Requirements

### Requirement: Сборка дистрибутива по тегу

При push git-тега вида `v<semver>` (например `v0.1.0`) CI SHALL
автоматически собрать приложение на Windows-раннере: установить
зависимости, сгенерировать иконку из `logo.png` и выполнить
`electron-forge make`, producing Setup.exe-установщик и zip-архив
portable-сборки.

#### Scenario: Push тега запускает сборку

- **WHEN** в репозиторий pushed тег `v0.1.0`
- **THEN** запускается CI-сборка на windows-раннере; по её завершении
  в `out/make/` присутствуют Setup.exe и zip-архив

#### Scenario: Тег без префикса v не запускает релиз

- **WHEN** pushed тег без префикса `v` (например `release-1`)
- **THEN** workflow не запускается

#### Scenario: Ошибка сборки не создаёт релиз

- **WHEN** любой шаг сборки завершается ошибкой
- **THEN** GitHub Release не создаётся, артефакты не загружаются,
  job помечается failed

### Requirement: Публикация артефактов в GitHub Release

После успешной сборки CI SHALL создать GitHub Release для pushed-тега
и прикрепить к нему установщик `VLR Professor-<version> Setup.exe`
и zip-архив portable-сборки. Имя файла установщика SHALL соответствовать
версии `package.json`.

#### Scenario: Release создан с обоими артефактами

- **WHEN** сборка по тегу `v0.1.0` завершилась успешно
- **THEN** существует GitHub Release `v0.1.0`, содержащий
  `VLR Professor-0.1.0 Setup.exe` и zip-архив portable-сборки

#### Scenario: Повторный push того же тега

- **WHEN** тег уже имеет Release
- **THEN** CI не падает: артефакты перезаписываются или релиз
  пропускается без ошибки

### Requirement: Воспроизводимость сборки

Сборка в CI SHALL использовать те же версии инструментов, что и
локальная: Node.js из `.nvmrc`/`package.json` engines (если заданы),
`npm ci` по `package-lock.json`, иконка — из закоммиченного
`logo.png` через `npm run icon`.

#### Scenario: Чистая сборка без локальных артефактов

- **WHEN** CI выполняется на чистом клоне репозитория
- **THEN** сборка завершается успешно без каких-либо файлов,
  не входящих в git (кроме генерируемых `build/icon.ico` и `out/`)
