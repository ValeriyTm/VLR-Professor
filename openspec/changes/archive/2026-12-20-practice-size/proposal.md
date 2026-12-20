# Proposal

## Why

Сейчас практика всегда включает **все** вопросы выбранной главы —
для больших глав это слишком длинный тест, для малых — невозможно
ограничить объём. Преподавателю нужен контроль над размером
практики так же, как над экзаменом (roadmap: `practice-size`).

## What Changes

- В `exam_settings` добавляется `practice_question_count` — число
  вопросов практики (диапазон 1–30, значение по умолчанию при
  первом запуске — 10). Существующие БД дополняются колонкой без
  потери данных.
- На вкладке «Экзамен: параметры» появляется третий инпут
  «Число вопросов практики» с валидацией и сохранением через
  существующий `db:settings:setExam`.
- `exam:createPractice` вместо всех вопросов главы выбирает
  `practice_question_count` случайных вопросов внутри дисциплины
  и главы; при нехватке — все имеющиеся в главе. Порядок вопросов
  и вариантов остаётся случайным; таймер и запись в БД не
  меняются.
- **BREAKING** (API): payload `db:settings:setExam` и
  `ExamSettings` получают обязательное поле
  `practiceQuestionCount`; `createPractice` меняет семантику
  выборки (N случайных вместо всех).

## Capabilities

### New Capabilities

(нет)

### Modified Capabilities

- `database`: схема `exam_settings` — новая колонка
  `practice_question_count` и её миграция для существующих БД;
  валидация диапазона в API настроек.
- `exam-engine`: параметры экзамена — настройка числа вопросов
  практики; создание сессии практики — семплирование N случайных
  вопросов из главы дисциплины вместо всех.
- `student-ui`: практика — тест включает заданное число случайных
  вопросов главы, а не все.

## Impact

- `src/main/db/schema.ts`, `init.ts` — колонка + guarded ALTER +
  сидинг.
- `src/main/db/repo.ts` — `examSettingsSchema`,
  `get/setExamSettings`.
- `src/main/exam/sessions.ts` — `createPractice` семплирует через
  `sampleQuestions`.
- `src/shared/types.ts`, `src/preload/preload.ts` — тип
  `ExamSettings` (payload IPC не меняется по форме канала).
- `src/renderer/components/exam-params/ExamParamsPanel.tsx` —
  новый инпут.
- Тесты: `db-schema`, `db-repo`, `exam-sessions`, `ipc`.
- Вне scope: изменение `question_count` экзамена, число вопросов
  на дисциплину/главу, UI-индикация «вопросов меньше, чем N».
