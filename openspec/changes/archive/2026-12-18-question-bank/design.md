# Design

## Context

`data-layer` дал: схему БД (`questions`, `grade_thresholds` и др.),
репозитории (`replaceAllQuestions`, `listQuestions`, `listChapters`,
`get/setGradeThresholds`), IPC-слой `db:*`/`auth:*` и scrypt-хэши.
Чего нет: xlsx-парсинга (зависимости `read-excel-file` /
`write-excel-file` ещё не установлены), диалогов выбора файла,
любого UI кроме splash/меню. Пароль преподавателя сейчас проверяется
только по `.env` — по `requirements.md` §3.1 он должен храниться
хэшем в БД и меняться через интерфейс.

## Goals / Non-Goals

**Goals:**

- Вход преподавателя и каркас вкладок (заглушки для будущих разделов).
- Импорт xlsx банка вопросов с построчной валидацией и атомарной
  перезаписью; скачивание шаблона; таблица с фильтром по главам;
  UI порогов оценок.
- Хранение и смена пароля преподавателя в БД (миграция через
  `CREATE TABLE IF NOT EXISTS`, без миграционного фреймворка).

**Non-Goals:**

- Логика экзамена, вкладки «Студенты»/«Экзамен: параметры»
  (только заглушки), вход студента, статистика, ручное
  редактирование вопросов, миграции БД, автосохранение/автозагрузка
  последнего файла.

## Decisions

### D1. xlsx — `read-excel-file/node` + `write-excel-file/node`

Уже заявлены в `requirements.md` §1. Node-энтрипоинты работают в
main-процессе без браузерных полифиллов. Парсер возвращает
`unknown[][]`; чистая функция `parseQuestionsSheet(rows)` отделена
от IO и покрывается Vitest на синтетических массивах (xlsx-файлы в
unit-тестах не используем — тестируем границу «sheet → records»).

### D2. Файловые диалоги и импорт — в main-процессе

Renderer не имеет доступа к fs. Новые IPC-каналы:

- `files:pickXlsx()` → `dialog.showOpenDialog` (filters: xlsx) →
  `string | null` (null = отмена).
- `files:saveXlsx(defaultName)` → `dialog.showSaveDialog` →
  `string | null`.
- `questions:importFile(path)` → читает файл, `parseQuestionsSheet`,
  `replaceAllQuestions`, возвращает `{ loaded, skipped: [{row, reason}] }`.
  Если валидных строк 0 — ошибка, БД не трогаем.
- `questions:downloadTemplate(path)` → `write-excel-file` с
  заголовками, запись в указанный путь.

Порядок «pick → import» два канала, а не один, — renderer решает,
когда вызывать; отмена диалога = `null`, UI просто ничего не делает.

### D3. `teacher_credentials` — одна строка, сид из env

```sql
CREATE TABLE IF NOT EXISTS teacher_credentials (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  password_hash TEXT,
  updated_at TEXT NOT NULL
);
```

Сид: в `initDatabase` (или при первом `verifyTeacherPassword`) —
если таблица пуста и `env.TEACHER_PASSWORD` задан, вставляем
`scrypt(TEACHER_PASSWORD)`. `verifyTeacherPassword` меняется на:
`master match → ok; db hash && verify → ok; иначе false`.
`auth:changeTeacherPassword(current, next)` — проверяет `current`
по DB-хэшу (мастер-пароль для смены не подходит, см. спеку),
валидирует длину нового пароля (3–20, как у студентов — осознанно
единая политика), пишет новый хэш.

Альтернатива «пароль в `exam_settings`/key-value» отвергнута:
отдельная таблица с CHECK(id=1) проще и не размывает settings.

### D4. UI-структура

- `screens/TeacherLogin.tsx` — инпут пароля, ошибка, кнопка входа.
- `screens/TeacherShell.tsx` — шапка с вкладками + «Выйти»,
  активная вкладка в state. «Студенты»/«Экзамен: параметры» —
  `Placeholder`.
- `components/question-bank/` — `QuestionsBank.tsx` (корень с
  внутренними субвкладками), `QuestionsTable.tsx` (фильтр + таблица),
  `ImportPanel.tsx` (кнопка загрузки + результат-уведомления),
  `TemplatePanel.tsx`, `ThresholdsPanel.tsx` (3 инпута + сохранить).
- shadcn: добавить `table`, `select`/`tabs`, `input`, `card` через
  `npx shadcn add` — все стили уже на токенах дизайн-системы.
- Таблица вопросов: серверной пагинации нет (банк мал), фильтр —
  `<Select>` глав из `questions:chapters()`; «все главы» = без фильтра.

### D5. Уведомления

sonner `toast` — ошибки импорта/валидации и успех. Список пропущенных
строк может быть длинным — toast с `description` (первые N строк +
«и ещё K»), полный список не в модалке (MVP).

## Risks / Trade-offs

- **Дубликаты логики порогов**: валидация уже есть в zod-схеме репо;
  UI дублирует только UX-проверку для мгновенного фидбека —
  источник истины остаётся `gradeThresholdsSchema`.
- **Большие xlsx**: парсинг синхронный в main — при файлах в тысячи
  строк возможна пауза UI; приемлемо для MVP (банки ~сотни вопросов).
- **Смена пароля без master**: если преподаватель забыл текущий
  пароль, сменить его через UI нельзя — остаётся только правка БД
  или `.env`-мастер для входа (мастер не даёт смены по спеке).
  Принято: осознанное ограничение MVP.
- **Пароль преподавателя 3–20**: если `TEACHER_PASSWORD` в `.env`
  длиннее — сид всё равно работает (проверка по хэшу), ограничение
  касается только новых паролей. Зафиксировано как допущение.
