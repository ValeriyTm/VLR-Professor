# Design

## Context

Scaffold готов: main/preload/renderer разделены, `window.api` через
contextBridge, типы в `src/shared/types.ts`, vitest в node-окружении.
Нативные модули ещё не подключались — better-sqlite3 первая такая
зависимость.

## Goals / Non-Goals

**Goals:**

- Персистентная SQLite-БД в `%APPDATA%`, автосоздание и сидинг.
- Типизированный data-access слой, используемый через IPC.
- scrypt-хэши паролей с тестами.

**Non-Goals:**

- UI (следующие changes), xlsx, экзаменационная логика.
- Система миграций БД (drizzle-kit migrations) — см. Decisions.
- Шифрование БД, бэкапы.

## Decisions

- **better-sqlite3 + drizzle-orm/better-sqlite3**: drizzle даёт типы
  и миграционный путь; better-sqlite3 — синхронный, простая интеграция
  с Electron main (без async-обёрток в большинстве мест).
  Альтернатива — node:sqlite (встроенный в Node 22+): отклонено,
  т.к. в Electron версия Node может отставать, а drizzle его
  поддерживает хуже.
- **Путь БД**: `path.join(app.getPath('userData'), 'vlr-professor.db')`.
  `userData` Electron = `%APPDATA%/<productName>` → `%APPDATA%/VLR Professor`.
  Небольшое расхождение с requirements (`VlrProfessor`) — принимаем
  productName как источник; requirements.md уточнить при sync.
- **Инициализация без миграций**: `CREATE TABLE IF NOT EXISTS` +
  `INSERT OR IGNORE` сидов в `src/main/db/init.ts`. Для MVP достаточно;
  drizzle-kit migrations подключим, когда схема начнёт эволюционировать
  (альтернатива — миграции с первого дня: избыточно для greenfield).
- **Снапшот ФИО в exam_results**: добавляем колонки `group_name`,
  `surname`, `name`, `patronymic` в `exam_results` (копируются при
  записи результата). Иначе статистика сломается после удаления
  студента. Это расширение схемы из requirements — зафиксировать
  в requirements.md при sync.
- **scrypt параметры**: `scrypt(password, salt, 64)` с
  `randomBytes(16)` солью, формат хранения `salt:hash` hex.
  Node `crypto.scrypt` с дефолтными N=16384,r=8,p=1 (~50мс) —
  приемлемо для десктопного приложения.
- **API-граница**: renderer получает только `window.api.db.*` и
  `window.api.auth.*`; zod-валидация входных параметров в IPC-handlers
  (в main), чтобы renderer не мог записать мусор. Внутри —
  repository-функции над drizzle.
- **Нативный модуль**: `@electron/rebuild` в devDependencies;
  скрипт `npm run rebuild` и/или postinstall. При `npm start`
  better-sqlite3 должен быть собран под Electron — это риск,
  проверяется в apply (см. Risks).
- **Транзакции**: замена банка вопросов — одна транзакция
  (`db.transaction`), иначе частичная перезапись при ошибке.

## Risks / Trade-offs

- [better-sqlite3 ABI под Electron] → `@electron/rebuild -f -w
better-sqlite3` после install; проверить `npm start` + тест
  подключения к БД в apply. Запасной вариант — `node:sqlite`.
- [userData ≠ 'VlrProfessor' в requirements] → принять productName;
  при sync обновить requirements.md.
- [Синхронный better-sqlite3 в main] → запросы быстрые (локальная
  БД), блокировка event loop пренебрежима для MVP.
- [Снапшот ФИО — дублирование данных] → осознанный trade-off ради
  целостности статистики; источник истины по студенту — `students`.

## Migration Plan

Не применимо — новая подсистема. Откат = revert коммита; файл БД
в %APPDATA% при откате остаётся (безвреден).
