# Design

## Context

Настройки экзамена и пороги лежат в single-row таблицах
`exam_settings`/`grade_thresholds` с доступом через
`getExamSettings`/`setExamSettings` в `repo.ts` и IPC
`db:settings:*`. Имена/настройки, не относящиеся к экзамену,
отдельного хранилища не имеют. Миграционного фреймворка нет —
существующие БД дополняются guarded `ALTER`/`CREATE` в `init.ts`.
Меню выбора роли — `App.tsx` (экран `menu`), кабинет преподавателя —
`TeacherShell.tsx` с вкладками `Tabs`.

## Goals / Non-Goals

- Цель: хранить имя университета в БД, дать преподавателю UI для его
  изменения, показывать в главном меню.
- Не цель: общий экран «Настройки» со всеми параметрами; локализация;
  несколько имён/профилей.

## Decisions

1. **`app_settings` — key-value таблица** (`key TEXT PRIMARY KEY`,
   `value TEXT`) вместо колонки в `exam_settings`.
   - Плюс: семантически чисто (не экзаменная настройка), расширяемо
     для будущих ключей (#22 мастер-пароль, #23 техинфо могут
     добавить свои ключи без новых таблиц).
   - Альтернатива: колонка `university_name` в `exam_settings` —
     меньше кода, но смешивает предметные области и усложнит
     добавление следующих настроек.
   - Миграция: `CREATE TABLE IF NOT EXISTS` в `initDatabase` —
     таблица новая, ALTER существующих не требуется; на старых БД
     создастся при следующем запуске.

2. **Repo API**: `getAppSetting(db, key)` / `setAppSetting(db, key,
   value)` — generic key-value + обёртки `getUniversityName` /
   `setUniversityName` со схемой Zod (`z.string().max(200)`),
   `universityName` хранится как ключ `'university_name'`.
   - Альтернатива: только generic API — UI оперировал бы сырыми
     ключами; обёртки дают типизацию и валидацию.

3. **IPC**: `app:settings:getUniversityName` /
   `app:settings:setUniversityName` (или в существующем стиле
   `db:settings:*` — на усмотрение, держим единый префикс
   `db:settings:` для согласованности: `db:settings:getUniversityName`,
   `db:settings:setUniversityName`). preload + `AppApi` типы.

4. **UI**: новая вкладка «Университет» в `TeacherShell` (TabsTrigger +
   TabsContent), компонент `components/teacher/UniversityPanel.tsx`:
   `Input` + кнопка «Сохранить», загрузка текущего значения при
   монтировании, toast при сохранении. Лимит 200 символов.

5. **Меню**: в `App.tsx` экран `menu` при отображении запрашивает
   `window.api.db.settings.getUniversityName()` (useEffect + state);
   если непусто — `<p>`/`<h2>` с именем над кнопками. Запрос на
   каждый показ меню гарантирует актуальность после возврата из
   кабинета (меню ремаунтится при смене screen? — проверить:
   `{screen === 'menu' && ...}` — да, размонтируется, эффект
   сработает заново; либо хранить в state и обновлять при
   переходе — решение на реализации, критерий: имя актуально).

## Risks / Trade-offs

- [Гонка при быстром входе/выходе] → Меню перечитывает имя при
  каждом показе; запись только из кабинета преподавателя.
- [Существующие БД] → guarded CREATE TABLE IF NOT EXISTS в init —
  безопасно, данные не трогаются.
- [XSS/инъекции в имени] → React экранирует текст; в БД —
  параметризованные запросы Drizzle; длина ограничена Zod.

## Migration Plan

Обновление приложения: `initDatabase` создаёт `app_settings` на
существующей БД. Откат: таблица безвредна, можно не трогать.

## Open Questions

- Название вкладки: выбрано «Университет» (коротко, по делу);
  при желании можно «Настройки» — не влияет на архитектуру.
