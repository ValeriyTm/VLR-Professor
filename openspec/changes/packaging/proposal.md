# Proposal

## Why

MVP реализован (6/6 changes), но распространять его можно только через
`npm start` на машине разработчика. По `docs/requirements.md` §1 приложение
должно поставляться как `.exe`-установщик для Windows 10 Pro x64
(`electron-forge make`). Нужен change, который доводит сборку до рабочего
установщика и проверяет, что упакованное приложение запускается и работает.

## What Changes

- Настроить `packagerConfig` в `forge.config.mts`: имя/идентификатор
  приложения, иконка (`logo.png` → `icon.ico`), отключение лишнего.
- Обеспечить корректную работу нативного модуля `better-sqlite3` внутри
  упакованного приложения (сборка под ABI Electron).
- Решить вопрос `.env` в упакованном режиме: `app.getAppPath()` указывает
  внутрь `app.asar`, куда `.env` положить нельзя — конфиг должен читаться
  из `%APPDATA%/VLR Professor/` (рядом с БД).
- Собрать установщик через `electron-forge make` (MakerSquirrel → `.exe`).
- Проверить установку и smoke-тест: запуск, логин преподавателя/студента,
  прохождение теста, запись в БД.

## Capabilities

### New Capabilities

- `packaging`: сборка установщика Windows из исходников проекта —
  конфигурация Forge, нативные зависимости, расположение `.env` в
  установленной копии, результат `electron-forge make`.

### Modified Capabilities

- `app-shell`: требование «Конфигурация через .env» уточняется — в
  упакованном приложении `.env` читается из каталога данных пользователя
  (`%APPDATA%/VLR Professor/`), а не из корня проекта.

## Impact

- `forge.config.mts`, `package.json` (скрипты/метаданные при необходимости)
- `src/main/main.ts` (путь к `.env` в packaged-режиме)
- Возможное добавление скрипта конвертации `logo.png` → `icon.ico`
- Артефакты сборки: `out/` (в `.gitignore`)

## Out of scope

- Автообновления (Squirrel Update feed), код-подпись, публикация в интернет
- Поддержка macOS/Linux, portable-сборки
- CI/CD пайплайн
