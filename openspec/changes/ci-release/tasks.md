# Tasks

## 1. Workflow-файл

- [x] 1.1 Создать `.github/workflows/release.yml`: триггер
      `push.tags: ['v*']`, `permissions: contents: write`,
      `concurrency` по `github.ref`; проверить `yaml`-валидность
      (например, прогоном workflow-lint или визуально + `openspec validate`)
- [x] 1.2 Job `build`: `windows-latest`, `actions/checkout@v4`,
      `actions/setup-node@v4` (Node 22, `cache: npm`), `npm ci`,
      `npm run icon`, `npm run make`; проверить синтаксис и порядок шагов
- [x] 1.3 Шаг публикации: `gh release create "$GITHUB_REF_NAME"`
      (с `--generate-notes`, идемпотентно через `|| true`), затем
      `gh release upload --clobber` для `out/make/squirrel.windows/x64/*Setup.exe`
      и `out/make/zip/win32/x64/*.zip`; проверить glob-пути по
      локальной структуре `out/make/`
- [x] 1.4 Добавить `iconUrl: 'https://raw.githubusercontent.com/ValeriyTm/VLR-Professor/main/build/icon.ico'`
      в `MakerSquirrel` (forge.config.mts) — иконка в «Приложениях»
      для ARP; `build/icon.ico` уже закоммичен; проверить,
      что URL отдаёт `Content-Type: image/x-icon` (или octet-stream —
      Squirrel принимает любой HTTP(S) ответ)
- [x] 1.5 (опционально, по желанию при apply) Проверка соответствия
      версии тега `vX.Y.Z` и `package.json` → fail job при расхождении;
      проверить unit-подобным прогоном скрипта

## 2. Проверка

- [x] 2.1 Локальный dry-run логики шагов: выполнить
      `npm ci && npm run icon && npm run make` в чистом клоне
      (или `git worktree`) и убедиться, что артефакты появляются
      по ожидаемым glob-путям
- [ ] 2.2 После публикации репозитория на GitHub: запушить тестовый
      тег `v0.1.0`, дождаться зелёного workflow и проверить, что
      Release содержит `VLR Professor-0.1.0 Setup.exe` и zip;
      повторный push тега не падает

## Workflow follow-up

- После успешного релиза: проверить, что иконка появилась в
  «Приложениях и возможностях» (ARP) у установленной копии.
