# Design

## Context

MVP полностью реализован и работает через `npm start`. Точка входа
сборки — `electron-forge make` (`forge.config.mts` уже содержит
MakerSquirrel, MakerZIP, VitePlugin, FusesPlugin). БД создаётся в
`app.getPath('userData')/vlr-professor.db`, `.env` читается из
`app.getAppPath()/.env` — в упакованном режиме `getAppPath()` указывает
внутрь `app.asar`, куда пользовательский `.env` положить нельзя.
Нативная зависимость одна — `better-sqlite3`.

## Goals / Non-Goals

**Goals:**

- `npm run make` производит рабочий `.exe`-установщик (Squirrel) для
  Windows x64 без ручных шагов
- Установленное приложение читает `.env` из `%APPDATA%/VLR Professor/`
- better-sqlite3 работает внутри asar без ручного `electron-rebuild`

**Non-Goals:**

- Автообновления, код-подпись, публикация, CI
- macOS/Linux, portable-сборка
- Изменение runtime-логики приложения (кроме пути к `.env`)

## Decisions

### 1. Установщик: MakerSquirrel (уже настроен)

Оставляем `MakerSquirrel` — он и есть `.exe`-установщик по requirements.
MakerZIP оставляем как дополнительный артефакт (бесплатно, полезен для
быстрой проверки без установки). Альтернатива — только NSIS через
`maker-nsis` — отклонена: squirrel уже в стеке, `electron-squirrel-startup`
уже обрабатывает события установщика.

### 2. `packagerConfig`: имя, иконка, asarUnpack

```ts
packagerConfig: {
  name: 'vlr-professor',          // имя папки/процесса
  productName: 'VLR Professor',   // уже в package.json — берётся оттуда
  icon: 'build/icon.ico',         // см. решение 3
  asar: true,
  asarUnpack: ['**/*.node'],      // .node нельзя грузить из asar
}
```

`asar: { unpack: '**/*.node' }` добавлен явно: `.node` нельзя грузить
из asar. Дополнительно пришлось переопределить `packagerConfig.ignore`:
VitePlugin по умолчанию копирует в пакет только `/.vite`, поэтому
`better-sqlite3` (external в `vite.main.config.mts`) в asar не попадал.
Кастомный ignore пропускает `/node_modules/better-sqlite3` (только
runtime-файлы: `lib/`, `package.json`, `prebuilds/win32-x64.node`) —
без него packaged-приложение падает на `require('better-sqlite3')`.
Нативный модуль собран под N-API (node-addon-api), пересборка под
Electron не требуется — prebuild `win32-x64.node` работает как есть.

### 3. Иконка: `logo.png` → `build/icon.ico`

Windows-установщику нужен `.ico`. Добавляем dev-зависимость
`png-to-ico` (минимальная, без нативного кода) и npm-скрипт
`npm run icon`, генерирующий `build/icon.ico` из `logo.png`.
Сгенерированный `icon.ico` коммитим — сборка не зависит от порядка
запуска скрипта. Альтернативы: встроенная иконка Electron (выглядит
чужеродно), ручная конвертация (не воспроизводимо).

### 4. `.env` в packaged-режиме: `%APPDATA%/VLR Professor/`

В `main.ts` путь к `.env` выбирается по `app.isPackaged`:

- dev: `path.join(app.getAppPath(), '.env')` (как сейчас)
- packaged: `path.join(app.getPath('userData'), '.env')` — тот же
  каталог, что и `vlr-professor.db`

Это же поведение фиксирует MODIFIED-требование в `app-shell`.
Альтернативы: `.env` рядом с `.exe` (ломается при установке в Program
Files — нет прав на запись; пользователь не должен редактировать файлы
программы) — отклонено; вшивать пароли в сборку — отклонено (секреты
не должны попадать в дистрибутив).

Поставка `.env` пользователю: в `out/` рядом с установщиком кладём
`.env.example`; в инструкции по установке — скопировать в
`%APPDATA%\VLR Professor\.env` и заполнить. Для smoke-теста генерируем
`.env` сами.

### 5. better-sqlite3: N-API prebuild, пересборка не нужна

`better-sqlite3` v13 собран на `node-addon-api` (N-API) — бинарь
ABI-стабилен между Node.js и Electron, поэтому при `package`/`make`
ручной `electron-rebuild` не требуется: используется prebuild
`prebuilds/win32-x64.node` (единственный, попадающий в пакет).
Скрипт `npm run rebuild` остаётся для dev-среды. Проверено:
упакованный `vlr-professor.exe` запускается и открывает БД.

## Risks / Trade-offs

- [Squirrel требует code signing для установки без предупреждений
  SmartScreen] → Не блокер для внутреннего MVP: установщик работает
  с предупреждением Windows; подписание — out of scope.
- [`better-sqlite3` v13 может потребовать свежий Electron/toolchain] →
  Electron 45 + VS Build Tools уже нужны проекту; при ошибке сборки
  фиксируем версию/флаги в design.
- [`.env` в userData неочевиден для пользователя] → Митигация:
  `.env.example` рядом с установщиком + шаг в инструкции.
- [asarUnpack `**/*.node` раскрывает файл] → Приемлемо: модуль
  публичный, asar-целостность остальных файлов сохраняется.

## Migration Plan

1. Сгенерировать `icon.ico`, обновить `forge.config.mts` и `main.ts`.
2. `npm run package` → проверка `out/VLR Professor-win32-x64/`.
3. `npm run make` → `out/make/squirrel.windows/x64/*.exe`.
4. Smoke-тест на этой же машине: установить, запустить, проверить
   логин/тест/БД в `%APPDATA%\VLR Professor\`.
5. Откат: изменения ограничены конфигом и одной строкой пути —
   `git revert` достаточен.
