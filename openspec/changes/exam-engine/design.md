# Design

## Context

Движок живёт в main-процессе (как весь доступ к БД): правильные
ответы не покидают main — клиент получает только вопросы без
`correct_answer` и шлёт обратно выбранные варианты. Сессии
хранятся в памяти main-процесса (Map); при перезапуске
приложения незавершённые попытки теряются — приемлемо для MVP
(экзамен всегда на одном запуске).

Существующее, что переиспользуем: `getExamSettings`,
`setExamSettings`, `getGradeThresholds`, `listQuestions`,
`getStudent`, `insertExamResult` (repo.ts), `listChapters`.

## Decisions

### Структура

- `src/main/exam/types.ts` — `ExamSession`, `PublicQuestion`
  (без correctAnswer), `FinishReason`, `SessionResult`.
- `src/main/exam/engine.ts` — чистая логика без БД:
  `sampleQuestions(questions, count)` (Fisher–Yates на
  `crypto.randomInt`), `shuffleOptions(question)` (перестановка
  A–D + отображение в PublicQuestion), `gradeFor(percent,
thresholds)`, `computeScore(answers, session)`.
- `src/main/exam/sessions.ts` — `SessionStore`: Map
  `sessionId → {mode, studentId?, chapter?, questions (с
ответами), violations, startedAt}`; `createExam`,
  `createPractice`, `reportViolation`, `finish`.
- IPC-каналы `exam:*` в `src/main/ipc/index.ts` с zod-схемами
  в `ipc-types.ts`, типы в `src/renderer/src/types.ts` (как
  остальные `window.api`).

### Поток данных

1. `exam:create {studentId}` → читает `exam_settings` +
   `listQuestions` → sample+shuffle → `PublicQuestion[]`
   (варианты — массив `{key:'A'..'D', text}` в случайном порядке)
   → sessionId. Ответ хранит `correctKey` в серверной копии.
2. `exam:createPractice {chapter}` → `listQuestions(db, chapter)`
   → все вопросы, `timeLimitMin: null`.
3. `exam:reportViolation {sessionId}` → violations++; при 3 —
   `finish(sessionId, 'cheated')` и вернуть результат.
4. `exam:finish {sessionId, answers: Record<questionKey,
optionKey>, reason}` → `computeScore` → percent/grade/status →
   для exam: `insertExamResult` (questions_json = JSON вопросов
   сессии + ответы студента); practice — только возврат.
   Сессия удаляется из Map в любом случае после finish.

### Ключевые решения

- **Ответы — ключи, не индексы**: клиент шлёт `optionKey`
  ('A'–'D') — устойчиво к перемешиванию.
- **`percent = ceil(correct/total*100)`** — как в требованиях
  (ceil зафиксирован в дизайне question-bank).
- **`left`/`cheated`: grade NULL, score по отвеченным**
  (неотвеченные неправильные) — статистика их исключает, но
  балл показывает «на что хватило».
- **`completed` → status**: grade ≥3 → `passed`, grade 2 →
  `failed` (согласовано со students-спекой: passed/failed →
  оценка 2–5).
- **Сессии только в памяти**: нет таблицы sessions — MVP не
  требует переживать перезапуск.
- **UI**: только `ExamParamsPanel` (2 инпута + валидация +
  «Сохранить», sonner-тост) и подключение в `TeacherShell`
  вместо заглушки. Экран теста/ЛК студента — `student-ui`.
- **Случайность**: `crypto.randomInt` (CSPRNG), Fisher–Yates —
  тестируемо через инъекцию rng или статистически.

## Risks

- Гонка «двойной finish» (таймер + кнопка) — finish атомарен:
  `Map.delete` до записи, повторный finish → ошибка.
- Размер `questions_json` — снапшот вопросов сессии (десятки
  записей) — приемлемо.
- Пустой банк → `exam:create` ошибка «нет вопросов».
