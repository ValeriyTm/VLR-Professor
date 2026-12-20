# Tasks

## 1. БД и типы

- [x] 1.1 `schema.ts`: `questions.image` (text, notNull, default '');
  `init.ts`: guarded ALTER для существующих БД; `repo.ts`:
  `questionInputSchema.image` optional, `QuestionInput.image?`.
  Проверка: unit-тесты repo проходят, существующая БД получает
  колонку без потери данных.
- [x] 1.2 Типы: `QuestionInput`/`QuestionRecord` (shared),
  `PublicQuestion.image: string | null` (shared + exam/types),
  `ServerQuestion.image`, `buildServerQuestion`, `register()` в
  sessions.ts пробрасывают image (`''` → `null`). Проверка:
  tsc чисто, сессия возвращает image в вопросах.

## 2. Парсер, импорт, хранилище

- [x] 2.1 `questions.ts`: колонка «Изображение» в
  `QUESTIONS_HEADER`, опциональная; парсинг имени файла в
  `QuestionInput.image`. Тест (Vitest): колонка есть/нет/пустая.
- [x] 2.2 Новый модуль изображений (`src/main/images.ts`):
  `imagesDir(userData)`, `copyQuestionImages(dir, names)` →
  `{copied: Map<name,name>, missing: string[]}` (basename +
  whitelist png/jpg/jpeg/gif/webp/bmp/svg/avif),
  `removeOrphanImages(dir, keepNames)`. Тесты (Vitest, tmpdir).
- [x] 2.3 `import.ts` + IPC: `importQuestionsFile(path, db,
  imagesDir?)` — двухфазный контракт (`needsImagesDir` +
  `files` без записи в БД; с dir — копирование, missingImages,
  replaceAllQuestions, очистка сирот); IPC `files:pickDirectory`
  (dialog openDirectory) + preload + `AppApi`. `ImportPanel`:
  сценарий выбора папки и warning missingImages. Тесты:
  импорт с/без папки, пропавшие файлы, сироты удалены.
- [x] 2.4 `main.ts`: `protocol.registerSchemesAsPrivileged`
  (`vlr-img`) + `protocol.handle` — отдача только basename из
  imagesDir, whitelist расширений, 404 иначе. Проверка:
  `<img src="vlr-img://name.png">` грузится в dev и prod.

## 3. UI и установщик

- [x] 3.1 `QuestionsTable`: колонка «Изображение» (имя или «—»).
  Проверка: live — файл виден в таблице.
- [x] 3.2 `TestScreen`: `<img vlr-img://>` между номерами и текстом
  вопроса, ограничение размера (фиксированная рамка /
  object-contain), onError → плейсхолдер «изображение недоступно».
  Проверка: live — вопрос с картинкой в практике и экзамене,
  вёрстка не прыгает между вопросами.
- [x] 3.3 `build/installer.nsh`: `VLR_DeleteUserData` +=
  `RMDir /r "$APPDATA\VLR Professor\images"`; тексты чекбоксов и
  описаний дополнены изображениями. Проверка: синтаксис nsh,
  при наличии — тестовая установка с очисткой.

## 4. Проверка

- [x] 4.1 `npx vitest run`, `npx tsc --noEmit`, `npx oxlint` —
  чисто.
- [x] 4.2 Live `npm start`: импорт xlsx с изображениями (папка с
  файлами и с пропущенными), таблица банка, практика и экзамен с
  картинкой, вопрос без файла → плейсхолдер, удаление сирот при
  повторном импорте.

## Workflow follow-up

- После live-проверки — archive change (`/openspec-archive-change`).
