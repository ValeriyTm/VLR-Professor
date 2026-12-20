# Tasks

## 1. Database: схема, миграция, repo

- [x] 1.1 [test] Vitest: тесты repo — `replaceAllQuestions` принимает `discipline`/`note`, `listQuestions` фильтрует по дисциплине и сортирует discipline→chapter→id, `listDisciplines` возвращает уникальные непустые дисциплины по алфавиту (файл `src/tests/db-repo.test.ts`)
- [x] 1.2 [test] Vitest: тест миграции — на БД со старой схемой `questions` (без discipline/note) `initDatabase` добавляет колонки, данные сохраняются, повторный запуск идемпотентен (файл `src/tests/db-schema.test.ts`)
- [x] 1.3 [code] `src/main/db/schema.ts`: колонки `discipline`/`note` (`text not null default ''`) в `questions`; `src/main/db/init.ts`: обновить DDL + guarded `ALTER TABLE` через `PRAGMA table_info` — проверка `npx vitest run src/tests/db-schema.test.ts` и `db-repo.test.ts` зелёная
- [x] 1.4 [code] `src/main/db/repo.ts`: `questionInputSchema` + `discipline: z.string().min(1)`, `note: z.string()` (default `''`); `listQuestions(db, { chapter?, discipline? })`, `ORDER BY discipline, chapter, id`; новый `listDisciplines(db)` — `npx vitest run src/tests/db-repo.test.ts` зелёная

## 2. xlsx: парсер и шаблон

- [x] 2.1 [test] Vitest: `parseQuestionsSheet` — новый заголовок `[Дисциплина, Глава, Вопрос, A–D, Правильный ответ, Примечание]`, «Примечание» опционально, пустая «Дисциплина» → строка пропущена, старый формат без «Дисциплины» → ошибка «Отсутствуют колонки» (файл `src/tests/questions-xlsx.test.ts`)
- [x] 2.2 [code] `src/main/xlsx/questions.ts`: `QUESTIONS_HEADER` + поля `discipline`/`note` в `QuestionInput`; заголовок шаблона в точке генерации шаблона (grep `QUESTIONS_HEADER`) — `npx vitest run src/tests/questions-xlsx.test.ts` зелёная

## 3. IPC и shared types

- [x] 3.1 [code] `src/shared/types.ts`: `QuestionRecord`/`QuestionInput` + `discipline`, `note`; сигнатура `questions.list(chapter?, discipline?)`, новый `questions.disciplines()`; `src/main/ipc/index.ts` + preload — `npx tsc --noEmit` (или lint-скрипт проекта) без ошибок
- [x] 3.2 [test] Vitest: при необходимости расширить `src/tests/ipc.test.ts` под новый метод `db:questions:disciplines` — `npx vitest run` зелёная

## 4. UI: таблица банка вопросов

- [x] 4.1 [code] `QuestionsTable.tsx`: колонки «Дисциплина» и «Примечание», второй фильтр Select «Дисциплина» (список из `questions.disciplines()`), независимые фильтры с AND-семантикой, `break-words` для примечания — `npm run lint` и `npx tsc --noEmit` чисто
- [x] 4.2 [code] Зависимый фильтр глав: `listChapters(db, discipline?)`, IPC/preload `chapters(discipline?)`, в UI список глав перезапрашивается при смене дисциплины и фильтр главы сбрасывается — тест в `db-repo.test.ts`, `npx vitest run` зелёная

## 5. Проверка

- [x] 5.1 `npx vitest run` — все тесты зелёные; `npm run lint` чисто
- [x] 5.2 Live-проверка (`npm start`): скачать шаблон → заполнить «Дисциплину»/«Примечание» → загрузить xlsx → в таблице видны дисциплина/примечание, фильтр по дисциплине работает; перезапуск приложения — банк и фильтры на месте
- [x] 5.3 Проверка миграции на существующей dev-БД (`%APPDATA%\VLR Professor\vlr-professor.db`): старые вопросы видны с пустой дисциплиной, приложение не падает

## Workflow follow-up

- `/openspec-archive-change` после успешной live-проверки; коммит по правилам репозитория.
