# Tasks

## 1. Зависимости и конфигурация NSIS

- [x] 1.1 Установить `electron-forge-maker-nsis` (версия ≥7 дней от
      публикации) и `electron-builder`; зафиксировать версии в
      `package-lock.json`; проверить `npm ls` без ошибок
- [x] 1.2 Создать `electron-builder.yml`: `appId`
      (`com.valeriytm.vlrprofessor`), `productName`, базовые NSIS-опции
      (`oneClick: false`, `perMachine: false`,
      `artifactName` → `VLR Professor-${version} Setup.${ext}`);
      проверить, что `npm run make` доходит до вызова мейкера
      (NSIS-опции вынесены в `config` мейкера в forge.config.mts —
      единый источник, yml только appId/productName)
- [x] 1.3 `forge.config.mts`: заменить `MakerSquirrel` на
      `electron-forge-maker-nsis` с `include: build/installer.nsh`
      и иконками; `MakerZIP` оставить; `npm run make` собирает
      NSIS-Setup.exe + zip без ошибок

## 2. Custom NSIS-страницы (build/installer.nsh)

- [x] 2.1 Страница установки «Удалить данные предыдущей установки»:
      чекбокс → в `customInstall` удаляются
      `%APPDATA%\VLR Professor\vlr-professor.db{,-wal,-shm}` и `.env`;
      проверить компиляцию `npm run make` и поведение на тестовом
      профиле (с данными и без)
      (страница расширена до «Настройка установки»: + чекбокс ярлыка)
- [x] 2.2 Страница деинсталлятора «Удалить данные приложения»
      (`un.`-код): при отметке удаляются те же файлы; проверить
      деинсталлятором на тестовом профиле в обоих режимах
- [x] 2.3 Русский язык мастера: проверить UI на ru-локали; при
      необходимости добавить языковые настройки electron-builder;
      при блокировке custom-страниц — fallback по design.md
      (customWelcomePage)

## 3. Живые проверки установщика

- [x] 3.1 Чистая машина/профиль: установка → выбор директории →
      ярлык на рабочем столе → запуск → первое окно; запись в
      «Приложениях» с иконкой
- [x] 3.2 Переустановка с данными: оба режима опции очистки —
      с очисткой первый запуск показывает экран задания пароля,
      без очистки данные на месте; удаление приложения обоими
      режимами деинсталлятора
- [x] 3.3 Обновление поверх Squirrel-установки: зафиксировать
      поведение (ожидаемо — отдельная запись ARP), при необходимости
      дополнить README инструкцией удалить старую версию

## 4. CI и документация

- [x] 4.1 `.github/workflows/release.yml`: обновить glob пути
      Setup.exe под `out/make/` (фактический путь: корень `out/make/`,
      не `nsis/...`); YAML валиден
- [x] 4.2 `README.md`: раздел установки — NSIS-мастер, опции
      очистки данных, удаление старой Squirrel-версии; при
      необходимости `.env.example`/AGENTS.md синхронизировать
- [x] 4.3 `npx vitest run`, `npm run lint`, `npm run typecheck` —
      зелёные; `npm run make` из чистого состояния — оба артефакта

## Workflow follow-up

- После archive: бамп версии, тег, проверка CI-релиза с NSIS-
  установщиком на чистом ПК.
