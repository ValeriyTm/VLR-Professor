# Design

## Context

Сейчас дистрибутив собирается `MakerSquirrel` (минимальный UI: нет выбора
директории, нет деинсталлятора с опциями) + `MakerZIP`. У Electron Forge
нет официального NSIS-мейкера — NSIS поддерживается community-пакетом
`electron-forge-maker-nsis`, который внутри запускает electron-builder
на уже упакованном Forge приложении (`prepackaged`). Данные приложения
живут вне каталога установки: `%APPDATA%\VLR Professor\` (`vlr-professor.db*`,
`.env`).

## Goals / Non-Goals

**Goals:**
- Assisted NSIS-мастер: выбор директории, опция ярлыка на рабочем столе,
  русский UI для русской локали.
- Опция очистки данных (`vlr-professor.db*`, `.env`) на странице
  установки и в деинсталляторе — по выбору пользователя.
- Per-user установка без администратора; имя артефакта и CI-публикация
  сохраняются.

**Non-Goals:**
- Code signing, автообновления (delta/release-серверы), per-machine
  установка, миграция старых Squirrel-установок, macOS/Linux.

## Decisions

1. **Maker: `electron-forge-maker-nsis`** (выбор пользователя).
   Встраивается в `makers` рядом с `MakerZIP` — Forge сам вызывает его
   после package, артефакт попадает в `out/make/`. Альтернативы:
   `@electron-addons/electron-forge-maker-nsis` (беднее UI, англ.) и
   отдельный шаг electron-builder (два инструмента, больше правок CI) —
   отклонены.
   Версия пакета — не моложе 7 дней от публикации (правило supply-chain).

2. **Конфигурация electron-builder.** Maker читает конфиг из
   `electron-builder.yml` (или поля `build` в package.json). Добавляем
   минимальный `electron-builder.yml`: `appId`
   (`com.valeriytm.vlrprofessor`), `productName: VLR Professor`,
   `directories.output` не трогаем (maker сам роутит в `out/make/`).
   NSIS-опции (`oneClick: false`, `perMachine: false`,
   `artifactName: ${productName}-${version} Setup.${ext}`,
   `include: build/installer.nsh`, иконки) — в `config` мейкера в
   `forge.config.mts`.
   Имя файла сохраняем идентичным Squirrel-эпохи — спека
   `release-pipeline` и привычные имена в Releases не меняются.

3. **Custom NSIS-страницы через `include`-скрипт** (`build/installer.nsh`).
   Assisted installer electron-builder не имеет чекбокса «удалить данные»
   из коробки; `deleteAppDataOnUninstall` — только безусловное удаление,
   не подходит. Добавляем кастомные nsDialogs-страницы:
   - Установка: страница с чекбоксом «Удалить данные предыдущей
     установки»; при установке флаг сохраняется в `$PLUGINSDIR`-файл
     (или читается сразу) и в `customInstall`-макросе удаляются
     `%APPDATA%\VLR Professor\vlr-professor.db*` и `.env`.
   - Деинсталлятор: `un.`-страница с чекбоксом «Удалить данные
     приложения»; при установке флаг читается в `customUnInstall`.
   Удаляем именно файлы БД и `.env`, а не весь каталог — на случай
   появления других данных.

4. **`MakerSquirrel` удаляется из makers** — NSIS его заменяет.
   `iconUrl` (ARP-иконка) больше не нужен: NSIS-запись в «Приложениях»
   берёт иконку из самого exe. Установки старого Squirrel остаются
   отдельной записью — пользователям старой версии предлагается
   удалить её перед установкой новой (отражено в risks).

5. **CI**: `release.yml` — обновить glob пути Setup.exe на фактический
   (`out/make/nsis/...` — уточняется после первой сборки); zip-путь
   не меняется. Версия/tag-check без изменений.

## Risks / Trade-offs

- [Custom NSIS-страницы хрупки: точка `!include` в шаблоне electron-builder
  может ограничивать добавление страниц] → Реализовать и проверить
  `npm run make` локально до пуша; при блокировке — fallback: чекбокс
  на странице приветствия через `customWelcomePage`/полную замену
  welcome-страницы nsDialogs (всё равно один include-скрипт).
- [Деинсталляторный `un.`-код сложнее установочного] → Тот же include
  поддерживает `un.`-макросы/страницы; проверять отдельным прогоном
  деинсталлятора.
- [Два поколения установщиков на одном ПК] → В README/релиз-нотах:
  перед установкой v0.2.x+ удалить старую Squirrel-версию
  (`vlr_professor` в «Приложениях»); БД в `%APPDATA%` общая и сохранится.
- [`electron-forge-maker-nsis` — молодой пакет] → Пин версии ≥7 дней,
  dry-run `npm run make` в чистом окружении до релиза; при проблемах
  зафиксированных в upstream — рассмотреть вариант C (прямой
  electron-builder шаг) без смены спеки.
- [Язык мастера] → electron-builder NSIS мультиязычен и выбирает язык
  по локали ОС; проверить русский UI на живой машине, при необходимости
  `electronLanguages`/доп. языковые файлы.

## Migration Plan

1. `npm i -D electron-forge-maker-nsis electron-builder` (пин версий),
   `electron-builder.yml`, правки `forge.config.mts` и `build/installer.nsh`.
2. `npm run make` → проверка артефактов и ручной прогон установщика/
   деинсталлятора на тестовом пользователе/ПК.
3. Обновить `release.yml` под новый путь артефакта, прогон CI по тегу.
4. Откат: revert коммита — Squirrel-конфиг восстанавливается; NSIS-запись
   в «Приложениях» удаляется штатно.
