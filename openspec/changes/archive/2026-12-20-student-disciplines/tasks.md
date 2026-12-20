# Tasks

## 1. Database: колонка discipline в exam_results

- [x] 1.1 [test] Vitest: `insertExamResult` принимает `discipline`, `listAllExamResults`/`ExamResultRecord` её возвращают; `examResultInputSchema` валидирует и дефолтит `''`; миграция — на БД без колонки `initDatabase` добавляет её, старые результаты сохраняются (файлы `src/tests/db-repo.test.ts`, `src/tests/db-schema.test.ts`)
- [x] 1.2 [code] `src/main/db/schema.ts` + `init.ts`: `exam_results.discipline TEXT NOT NULL DEFAULT ''` (DDL + guarded ALTER); `repo.ts`: `examResultInputSchema` + `insertExamResult`/record — `npx vitest run src/tests/db-repo.test.ts src/tests/db-schema.test.ts` зелёная

## 2. Exam engine: дисциплина в сессиях и результатах

- [x] 2.1 [test] Vitest: `createExam(studentId, discipline)` — выборка только внутри дисциплины, `insufficient` по дисциплине, ошибка на пустой дисциплине, вопросы с `''` не попадают; `createPractice(discipline, chapter)` — фильтр по обоим, одинаковые имена глав в разных дисциплинах; `finish` пишет `discipline` в `exam_results` (файл `src/tests/exam-sessions.test.ts`)
- [x] 2.2 [code] `src/main/exam/sessions.ts`: `StoredSession.discipline`, сигнатуры `createExam`/`createPractice`, фильтры `listQuestions`, `discipline` в `ExamSessionInfo` и `questionsJson`-записи результата; `src/shared/types.ts` + `src/main/ipc/index.ts` + `src/preload/preload.ts` — `exam:create {studentId, discipline}`, `exam:createPractice {discipline, chapter}`, `ExamSessionInfo.discipline`, `ExamResultRecord.discipline` — `npx vitest run` и `npx tsc --noEmit` чисто

## 3. Student UI: выбор дисциплины

- [x] 3.1 [code] `StudentShell.tsx` + новый `src/renderer/components/student/DisciplineSelect.tsx`: вид `discipline` для обоих режимов, список из `db:questions:disciplines`, пустое состояние, «Назад»; `ChapterSelect` — проп `discipline`, `chapters(discipline)`, сброс главы при смене дисциплины; `TestScreen` — дисциплина в шапке — `npm run lint` и `npx tsc --noEmit` чисто
- [x] 3.2 [code] `src/tests/ipc.test.ts`: обновить вызовы `exam:create`/`exam:createPractice` под новые payload'ы (дисциплина обязательна) — `npx vitest run` зелёная

## 4. Статистика: дисциплина

- [x] 4.1 [code] `StatsPanel.tsx`: колонка «Дисциплина» (пустая → «—») + Select-фильтр по дисциплине; `results:exportXlsx` в `src/main/ipc/index.ts`: колонка «Дисциплина» после «Группа» — `npx tsc --noEmit` чисто

## 5. Проверка

- [x] 5.1 `npx vitest run` — все тесты зелёные; `npm run lint` чисто
- [x] 5.2 Live-проверка (`npm start`): студент → Практика → дисциплина → глава → тест; Экзамен → дисциплина → модалки → тест; в шапке видна дисциплина; после экзамена в статистике у попытки есть дисциплина, фильтр работает, xlsx-выгрузка содержит колонку
- [x] 5.3 Проверка на dev-БД: старые результаты без дисциплины отображаются как «—», приложение не падает; вопросы без дисциплины недоступны студенту (нет в списке дисциплин)

## Workflow follow-up

- `/openspec-archive-change` после успешной live-проверки; коммит по правилам репозитория.
