# Design

## Context

Сборка установщика уже работает локально: `npm run icon` генерирует
`build/icon.ico` из `logo.png`, `npm run make` (electron-forge) выдаёт
`out/make/squirrel.windows/x64/VLR Professor-<version> Setup.exe` и
`out/make/zip/win32/x64/VLR Professor-win32-x64-<version>.zip`.
`better-sqlite3` поставляется с N-API prebuild под win32-x64 —
ручная пересборка под Electron не нужна. Спека: `specs/release-pipeline/spec.md`.

## Goals / Non-Goals

- Цель: по push тега `v*` собирать дистрибутив на GitHub-hosted
  windows-раннере и публиковать в GitHub Release.
- Не цели: автообновления (Squirrel delta/RELEASES не используются),
  публикация в другие сторы, macOS/Linux-сборки, code signing
  (SmartScreen-предупреждение допустимо, как и локально).

## Decisions

- **Триггер `push.tags: ['v*']`** — пользователь подтвердил теги;
  ручной `workflow_dispatch` не добавляем (версия и так из тега).
- **`actions/setup-node` с Node 22 + `cache: npm`** — LTS-версия,
  совместимая с Electron Forge; `package-lock.json` даёт
  воспроизводимость через `npm ci`.
- **`npm run icon` в CI** — `logo.png` закоммичен, скрипт
  детерминирован; альтернатива «закоммитить build/icon.ico»
  отвергнута: файл генерируемый, в git ему не место (и он уже
  в .gitignore-подобном build/-контексте — проверить при apply).
- **Публикация через `gh` CLI** (`gh release create` +
  `gh release upload --clobber`) вместо `softprops/action-gh-release`:
  на runners `gh` предустановлен, аутентификация — встроенный
  `GITHUB_TOKEN` с `permissions: contents: write`; минус одна
  third-party зависимость.
- **Идемпотентность**: `gh release create ... || true`, затем
  `gh release upload --clobber` — повторный push тега перезаписывает
  ассеты без падения (см. спеку «Повторный push того же тега»).
- **concurrency group по тегу** — исключает гонку двух сборок одного
  тега (`cancel-in-progress: false`, чтобы не убивать идущую сборку).

## Risks / Trade-offs

- [better-sqlite3 install-script на раннере может уйти в node-gyp,
  если prebuild не подойдёт] → windows-latest имеет VS Build Tools;
  worst case — дольше, но соберётся. Проверяется первым CI-прогоном.
- [Название zip-файла содержит версию] → glob `out/make/zip/win32/x64/*.zip`
  берёт единственный свежий артефакт на чистом клоне.
- [Тег запушен с версией, не совпадающей с package.json] → спекой
  зафиксировано: имя Setup.exe следует за package.json; release title —
  из тега. При apply добавить явную сверку и fail при расхождении?
  — оставлено как Open Question ниже.
- [~310 МБ артефактов (Setup + zip + nupkg не грузим)] → в лимитах
  GitHub; nupkg/RELEASES не загружаем — автообновлений нет.

## Migration Plan

Изменений в коде приложения нет — добавляется один workflow-файл.
Проверка: запушить тестовый тег `v0.1.0` после публикации репозитория,
убедиться, что Release создан с двумя ассетами. Откат — удалить файл.

## Open Questions

- Сверять ли версию тега с `package.json` и падать при расхождении?
  (Решается при apply; спека не фиксирует жёсткое требование.)
