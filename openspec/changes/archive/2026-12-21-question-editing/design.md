# Design

## Context

Банк вопросов — единственная коллекция с CRUD-потребностью: сейчас
запись возможна только через `replaceAllQuestions` (полная
транзакционная замена) из `src/main/xlsx/import.ts`. Чтение —
`listQuestions` с фильтрами. IPC-слой — `src/main/ipc/index.ts`,
preload проксирует `window.api`. UI таблицы —
`QuestionsTable.tsx` (таблица `table-fixed`, sticky-шапка),
панель импорта — `ImportPanel.tsx` (двухфазный флоу с модалкой
перед выбором папки изображений). Хранилище изображений —
`src/main/images.ts` (`isSafeImageName`, `copyQuestionImages`,
`removeOrphanImages`), каталог `%APPDATA%\VLR Professor\images\`.

## Goals / Non-Goals

**Goals:**

- Точечные update/delete/add для вопросов без смены схемы БД
- Режим дозагрузки xlsx с дедупликацией по дисциплина+глава+текст
- Inline-редактирование строки таблицы без изменения вёрстки
- Ручное создание вопроса с гибридным вводом дисциплины/главы

**Non-Goals:**

- Массовое редактирование, копирование/перемещение вопросов
- Изменение схемы БД, новых таблиц
- Влияние на уже созданные экзамены/результаты (снапшот в
  `questionsJson`)
- Сортировка/поиск в таблице, постраничность

## Decisions

### 1. Repo API — три новые функции

`src/main/db/repo.ts`:

- `updateQuestion(db, id, input: QuestionInput): boolean` —
  `db.update(questions).set(input).where(eq(id))`, валидация через
  существующий `questionInputSchema`; возвращает `changes > 0`
- `deleteQuestion(db, id): boolean` — аналогично delete
- `addQuestions(db, rows, {dedupe?: boolean}): {added, duplicates}` —
  вставка в транзакции; при `dedupe` ключ
  `normalize(discipline)+'|'+normalize(chapter)+'|'+normalize(text)`,
  где `normalize = trim().toLowerCase()`; множество ключей
  инициализируется из существующих записей банка
- `replaceAllQuestions` не меняется

Zod-схема `questionInputSchema` переиспользуется для IPC-валидации —
новых схем не нужно.

### 2. IPC и shared types

Новые каналы в `src/main/ipc/index.ts` + preload + `AppApi`:

- `db:questions:update(id, input)` → boolean
- `db:questions:delete(id)` → boolean
- `db:questions:create(input)` → id записи
- `files:pickImage()` → `{ name: string } | null` — нативный диалог
  выбора файла с фильтром изображений; выбранный файл копируется в
  `imagesDir`, возвращается basename. Внутри — новая функция
  `storeQuestionImage(srcPath, imagesDir)` в `images.ts`:
  `isSafeImageName(basename)` отсекает неподдерживаемые форматы и
  path traversal, затем `copyFile` с перезаписью
- `questions:importFile(path, mode?, sourceImagesDir?)` — добавляется
  параметр `mode: 'replace' | 'append'` (по умолчанию `'replace'`
  для обратной совместимости вызовов)

`QuestionsImportResult` дополняется `duplicates?: number` и
`mode: 'replace' | 'append'`.

### 3. Режим импорта — параметр, диалог в renderer

`ImportPanel`: после `files.pickXlsx()` сразу показывается Dialog
«Режим загрузки» с двумя кнопками — «Перезаписать банк» /
«Дозагрузить к существующим» (+ «Отмена»). Выбранный режим
передаётся вторым аргументом в `importFile`; дальше флоу
неизменен — при наличии изображений показывается существующая
модалка и выбирается папка.

В `importQuestionsFile`:

- `mode === 'replace'` — текущее поведение (`replaceAllQuestions`)
- `mode === 'append'` — `addQuestions(db, valid, {dedupe: true})`;
  строки-дубликаты попадают в `skipped` с причиной «дубликат»
  (сохраняем сквозную нумерацию строк листа)
- После записи в обоих режимах чистка сирот считается по
  **фактическому** набору `image` из БД (`listQuestions` → Set), а не
  только по `valid` — упрощает append и делает update/delete
  консистентными
- Уведомление в append-режиме показывает `loaded` (добавлено),
  `duplicates` и `skipped` раздельно

### 4. Чистка сирот после update/delete

После успешных `db:questions:update` и `db:questions:delete`
обработчики IPC вызывают `pruneOrphanImages(db, imagesDir)` —
helper рядом с `importQuestionsFile` (в `xlsx/import.ts` или
`images.ts` с параметром keep-набора): читает все `image` из банка
и зовёт `removeOrphanImages`. Побочный эффект: файл, который
пользователь ввёл руками с опечаткой в имени, будет удалён при
следующей чистке — приемлемо, т.к. битая ссылка бесполезна.

При update, где `image` изменился, старый файл становится сиротой
и удаляется той же чисткой.

### 5. QuestionsTable — edit-режим

Состояние: `editingId: number | null`, `draft: QuestionRecord`
(копия редактируемой строки), `dirty: boolean`.

- Новая первая колонка «№»: номер = `index + 1` отфильтрованного
  массива. В обычном режиме ячейка — `<button>` с `title="Редактировать"`
  и hover-стилем; в edit-режиме той же строки — кнопки
  «Сохранить»/«Отмена» (компактные `Button size="sm"`)
- Редактируется не более одной строки: клик по № другой строки
  сначала завершает текущий черновик через confirm-логику
- Все ячейки редактируемой строки — `Input` (для «Ответ» —
  `Select` A–D, для «Изображение» — `Input`); `table-fixed` и
  ширины колонок сохраняются, ячейки `align-top` → контент input'а
- Вверху (в ряд с фильтрами) при `editingId !== null`:
  `Button variant="outline"` «Выйти из режима редактирования» и
  `Button variant="destructive"` «Удалить вопрос»
- Грязность: `dirty` вычисляется сравнением draft с исходной
  записью; «Отмена» и «Выйти» при `dirty` открывают Dialog
  подтверждения, при чистом draft — сразу выход
- Сохранение: `window.api.db.questions.update(id, draft)` →
  при `false` toast «Вопрос не найден», иначе перезагрузка списка
  (выделенная функция `load()` вместо дублирования useEffect-логики)
- Удаление: Dialog «Удалить вопрос? Действие необратимо» →
  `db.questions.delete(id)` → выход из edit-режима + reload
- Ошибки Zod на main-процессе прокидываются как Error → toast

### 6. Форма ручного создания — CreateQuestionDialog

Новый компонент `src/renderer/components/question-bank/CreateQuestionDialog.tsx`:

- shadcn `Dialog` с `form`-сеткой полей: Дисциплина, Глава, Вопрос,
  Примечание, Изображение (+кнопка «Выбрать файл» →
  `files.pickImage()`), A–D, «Правильный ответ» (Select A–D)
- Дисциплина/Глава — `Input` + `list`/`datalist` с существующими
  значениями (гибрид «свой текст или выбор» без внешних зависимостей)
- Клиентская валидация обязательных полей до вызова IPC; при успехе
  `db.questions.create(input)` → toast + `onCreated()`
  (QuestionsBank инкрементирует `refreshKey` — таблица и счётчик
  обновятся сами)
- Кнопка «Вручную создать вопрос» — в `ImportPanel` рядом с
  «Выбрать файл и загрузить»

### 7. Обратная совместимость

- `importFile` без `mode` работает как раньше — старые вызовы не
  ломаются
- `QuestionInput.image` опционален; в create-форме пустое
  изображение → `''`

## Risks / Trade-offs

- **Дедупликация по тексту**: два разных вопроса с одинаковым
  текстом в одной главе будут считаться дубликатами — принято по
  ответу пользователя (ключ зафиксирован в roadmap)
- **Гонка edit + import**: редактируемая строка может быть удалена
  параллельным импортом — update вернёт `false`, UI покажет ошибку
- **`table-fixed` + inputs**: длинные значения в input'ах могут
  визуально обрезаться — `Input` имеет `w-full`, обрезка текста
  внутри поля допустима (есть title/полный текст при повторном
  открытии); при проблемах — отдельная итерация
- **Чистка сирот при update**: переименование image на несуществующее
  имя → файл-оригинал удалится — корректно, ссылка уже битая
