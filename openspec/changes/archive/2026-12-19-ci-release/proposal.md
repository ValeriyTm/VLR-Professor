# Proposal

## Why

Установщик сейчас собирается только локально (`npm run make`). Чтобы
выкладывать готовый `.exe` для пользователей через GitHub Releases,
нужен автоматический CI: сборка по тегу и публикация артефактов.

## What Changes

- Добавляется GitHub Actions workflow `.github/workflows/release.yml`:
  запуск по push тега `v*`; job на `windows-latest` выполняет
  `npm ci` → `npm run icon` → `npm run make`.
- По успешной сборке workflow создаёт GitHub Release для тега и
  загружает артефакты: `VLR Professor-<version> Setup.exe` (установщик)
  и zip-архив portable-сборки.
- Версия релиза берётся из тега; артефакты именуются версией
  `package.json`.

## Capabilities

### New Capabilities

- `release-pipeline`: автоматизированная сборка и публикация
  дистрибутивов в GitHub Releases по тегу.

### Modified Capabilities

<!-- нет: поведение приложения не меняется -->

## Impact

- Новый файл `.github/workflows/release.yml`; код приложения,
  `forge.config.mts` и спецификации не затрагиваются.
- Зависимости CI: `actions/checkout`, `actions/setup-node`,
  `gh` CLI (встроен в runner, аутентификация через `GITHUB_TOKEN`).
- Артефакты ~160 МБ — в пределах лимитов GitHub.
