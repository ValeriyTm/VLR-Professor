# Tasks

## 1. Движок: чистая логика

- [x] 1.1 [test] Тесты `engine.ts`: `sampleQuestions` (размер,
      уникальность id, ошибка на пустом банке), `shuffleOptions`
      (все 4 варианта сохранены, порядок меняется), `gradeFor`
      (границы порогов 90/75/60 → 5/4/3/2), `computeScore`
      (неотвеченные = неправильные, percent=ceil)
- [x] 1.2 [code] `src/main/exam/types.ts` + `engine.ts`:
      типы и чистые функции на `crypto.randomInt` + Fisher–Yates

## 2. Сессии и БД-интеграция

- [x] 2.1 [test] Тесты `sessions.ts` на in-memory Db: createExam
      (studentId не существует → ошибка; недостаток вопросов →
      `insufficient`; вопросы без correctAnswer), createPractice
      (глава, пустая глава → ошибка), finish (completed → запись в
      exam_results + grade/status; left → grade NULL; practice →
      без записи), reportViolation (0/1/2 → сессия жива, 3 →
      cheated + запись), повторный finish → ошибка
- [x] 2.2 [code] `src/main/exam/sessions.ts`: SessionStore
      (Map), createExam/createPractice/finish/reportViolation,
      запись через `insertExamResult`, `questions_json` со
      снапшотом вопросов и ответов

## 3. IPC и типы

- [x] 3.1 [test] Тесты `ipc/index.test.ts`: каналы
      `exam:create`, `exam:createPractice`, `exam:finish`,
      `exam:reportViolation` — zod-валидация входа, сквозной
      сценарий create→finish с записью в БД
- [x] 3.2 [code] Zod-схемы в `ipc-types.ts`, регистрация
      каналов в `ipc/index.ts`, типы `window.api.exam` в
      renderer types + preload

## 4. UI параметров экзамена

- [x] 4.1 [code] `components/exam-params/ExamParamsPanel.tsx`:
      инпуты 5–30 / 10–60, загрузка текущих значений, «Сохранить»,
      валидация, sonner-тост
- [x] 4.2 [code] Подключить панель в `TeacherShell` вместо
      заглушки вкладки «Экзамен: параметры»

## 5. Проверка

- [ ] 5.1 [review] Self-review: scope, соответствие спеке,
      отсутствие correctAnswer в PublicQuestion, гонки finish
- [ ] 5.2 [live] Запуск `npm start`: вкладка «Экзамен: параметры»
      — отображение/сохранение/валидация; при наличии банка —
      smoke create→finish через devtools не требуется (движок
      покрыт тестами; UI экзамена — student-ui)
