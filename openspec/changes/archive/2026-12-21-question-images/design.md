# Design

## Контекст

- Парсер вопросов: `src/main/xlsx/questions.ts` — колонки по именам,
  опциональные исключаются из `REQUIRED_HEADER`.
- Импорт: `src/main/xlsx/import.ts` → `importQuestionsFile(path, db)`
  вызывается из IPC `questions:importFile`; renderer заранее выбрал
  файл через `files.pickXlsx` (dialog в `main.ts`).
- Банк перезаписывается целиком (`replaceAllQuestions`) — старые
  вопросы и их изображения всегда «сиротеют» после импорта.
- Сессии: `exam/sessions.ts` + `engine.ts` — `ServerQuestion` →
  `PublicQuestion` → `ExamSessionInfo.questions` в renderer.
- Renderer в dev — `http://localhost`, в prod — `file://` внутри asar;
  `<img src="file://...">` на пользовательские файлы ненадёжен →
  нужен протокол или IPC-dataURL.
- NSIS-очистка: `build/installer.nsh`, макрос `VLR_DeleteUserData`.

## Решения

### 1. Схема и типы

- `questions.image TEXT NOT NULL DEFAULT ''` — guarded ALTER в
  `init.ts` (как `discipline`/`note`). `QuestionInput.image?: string`,
  `QuestionRecord.image: string`, `PublicQuestion.image: string | null`
  в shared и exam-типах.
- `ServerQuestion`/`buildServerQuestion` пробрасывают `image`
  (`''` → `null` для клиента).

### 2. Парсер и шаблон

- `QUESTIONS_HEADER` += `'Изображение'` в конец; обе опциональные
  колонки (`Примечание`, `Изображение`) исключаются из
  `REQUIRED_HEADER`.
- Парсер читает имя файла как строку; валидация имени — только
  на этапе копирования (basename + whitelist расширений), чтобы
  невалидное имя не ломало строку вопроса: если файл не найден или
  имя небезопасно — `image = ''` + запись в `missingImages`.

### 3. Импорт с папкой изображений (двухфазный IPC)

`questions:importFile(path, imagesDir?)`:

1. Парсинг xlsx. Если ни у одного валидного вопроса нет `image` —
   обычный путь: `replaceAllQuestions`, очистка каталога images
   (см. п.4), вернуть `{loaded, skipped}`.
2. Если изображения есть и `imagesDir` не передан — вернуть
   `{needsImagesDir: true, files: string[]}` **без записи в БД**.
3. Renderer показывает `files.pickDirectory()` (новый IPC,
   `dialog.showOpenDialog({properties:['openDirectory']})`); при
   отмене — ничего не происходит. При выборе — повторный вызов
   `importFile(path, dir)`.
4. С `imagesDir`: для каждого уникального имени проверяем
   `path.basename(name) === name` (иначе пропуск) и расширение в
   whitelist; копируем в `%APPDATA%\VLR Professor\images\`
   (создаём при необходимости). Найденные → `image = имя`,
   ненайденные/невалидные → `image = ''` и имя в `missingImages`.
5. `replaceAllQuestions` → очистка сирот → результат
   `{loaded, skipped, missingImages}`; UI: toast успеха +
   warning со списком missingImages (как skipped-строки).

`ImportQuestionsResult` расширяется опциональными полями —
обратная совместимость IPC сохраняется.

### 4. Каталог изображений и очистка сирот

- `imagesDir = path.join(app.getPath('userData'), 'images')`.
- После успешной `replaceAllQuestions` собираем множество имён
  из нового банка; удаляем файлы в `images/` с whitelisted
  расширениями, не входящие в множество (и сбрасываем всё, если
  колонка «Изображение» отсутствовала — банк без картинок).
- Копирование только whitelisted расширений — иначе в каталог
  могут попасть .exe/.lnk и т.п.

### 5. Отдача изображений renderer'у — `vlr-img://`

- `protocol.registerSchemesAsPrivileged([{scheme:'vlr-img',
  privileges:{standard:true, secure:true}}])` до `app.ready`.
- `protocol.handle('vlr-img', ...)` после ready: URL
  `vlr-img://<basename>` → файл только из `imagesDir`, проверка
  `basename` + whitelist расширений + `fs.existsSync`; иначе 404.
  Никаких путей в URL — только имя.
- `PublicQuestion.image` — имя файла; `<img src={"vlr-img://" +
  q.image}>` в TestScreen и при необходимости в таблице банка
  (только имя — превью не требуется, превью = имя файла).

### 6. UI

- `QuestionsTable`: колонка «Изображение» — имя файла или «—».
- `TestScreen`: под номерами вопросов, над текстом —
  `<img className="max-h-64 w-auto max-w-full object-contain">`
  (или фиксированная рамка `h-40` с object-contain, чтобы высота
  не прыгала); при `image` задан, но файл недоступен —
  `<img onError>` → плейсхолдер «изображение недоступно».
- `ImportPanel`: обработка `needsImagesDir` → `pickDirectory` →
  повторный вызов; warning missingImages.

### 7. NSIS

`VLR_DeleteUserData` += `RMDir /r "$APPDATA\VLR Professor\images"`;
тексты чекбоксов/описаний — добавить «изображения вопросов».

## Тесты (Vitest)

- `questions.test.ts` (или существующий файл парсера): колонка
  «Изображение» — парсинг, отсутствие колонки, пустые ячейки.
- Новый `images.test.ts`: sanitize basename, whitelist
  расширений, copyImages (tmpdir), cleanOrphanImages.
- `import.test.ts`: сценарий needsImagesDir → повторный вызов с
  папкой → missingImages.
- IPC-тест: `questions:importFile` двухфазный контракт.

UI и NSIS живой проверкой (npm start + тестовая установка —
по возможности).
