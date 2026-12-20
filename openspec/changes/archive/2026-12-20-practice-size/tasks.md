# Tasks

## 1. Database: колонка practice_question_count

- [x] 1.1 [test] Vitest: свежая БД содержит `practice_question_count = 10` в `exam_settings`; на БД без колонки `initDatabase` добавляет её со значением 10, остальные настройки сохраняются (файлы `src/tests/db-schema.test.ts`, `src/tests/db-repo.test.ts`)
- [x] 1.2 [code] `src/main/db/schema.ts` + `init.ts`: колонка `practice_question_count INTEGER NOT NULL DEFAULT 10` (DDL + guarded ALTER + сидинг); `repo.ts`: `examSettingsSchema` + `setExamSettings` — `practiceQuestionCount` int 1–30 — `npx vitest run src/tests/db-schema.test.ts src/tests/db-repo.test.ts` зелёная

## 2. Exam engine: семплирование практики

- [x] 2.1 [test] Vitest: `createPractice` возвращает ровно `practiceQuestionCount` случайных вопросов при достатке в главе, все вопросы + `insufficient: true` при недостатке, фильтр по дисциплине+главе сохранён (файл `src/tests/exam-sessions.test.ts`)
- [x] 2.2 [code] `src/main/exam/sessions.ts`: `createPractice` читает `getExamSettings`, семплирует через `sampleQuestions(all, count, rng)`, выставляет `insufficient` — `npx vitest run src/tests/exam-sessions.test.ts` зелёная

## 3. Types, IPC, UI параметров

- [x] 3.1 [code] `src/shared/types.ts`: `ExamSettings.practiceQuestionCount`; `ExamParamsPanel.tsx`: третий инпут «Число вопросов практики» (1–30) в draft/валидацию/`setExam` — `npx tsc --noEmit` чисто
- [x] 3.2 [code] `src/tests/ipc.test.ts`: `db:settings:setExam` round-trip с `practiceQuestionCount`, невалидные значения отклоняются — `npx vitest run` зелёная

## 4. Проверка

- [x] 4.1 `npx vitest run` — все тесты зелёные; `npm run lint` чисто
- [x] 4.2 Live-проверка (`npm start`): преподаватель → «Экзамен: параметры» → задаёт «Число вопросов практики» (например, 3) → сохраняет → студент → Практика → дисциплина → глава → тест содержит не более 3 вопросов; при перезапуске значение сохраняется; на dev-БД старое значение подхватывается как 10

## Workflow follow-up

- `/openspec-archive-change` после успешной live-проверки; коммит по правилам репозитория.
