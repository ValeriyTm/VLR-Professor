# Design

## Контекст

`exam_settings` — одиночная строка (id = 1) с `question_count` и
`time_limit_min`. Практика сейчас возвращает все вопросы главы
(`createPractice` → `shuffle(all)`), экзамен семплирует через
`sampleQuestions(all, count, rng)`.

## Решения

### 1. Хранение: колонка `practice_question_count` в `exam_settings`

Новая колонка `INTEGER NOT NULL DEFAULT 10` в DDL + guarded
`ALTER TABLE` через `PRAGMA table_info` (тот же паттерн, что для
`questions.discipline`/`exam_results.discipline`). Сидинг
`INSERT OR IGNORE` дополняется значением 10 — на свежей БД строка
создаётся уже с тремя полями.

Альтернатива (отдельная таблица/JSON-настройки) отклонена: одна
строка настроек уже есть, миграция тривиальна.

### 2. Валидация: 1–30

Диапазон уже, чем у экзамена (5–30): практика по определению может
быть короткой, а глава нередко содержит <5 вопросов. Верхняя
граница 30 — как у экзамена, не даёт бессмысленно больших тестов.
`examSettingsSchema` расширяется полем
`practiceQuestionCount: z.number().int().min(1).max(30)`;
`setExamSettings` пишет все три поля.

### 3. Семплирование в `createPractice`

```ts
const settings = getExamSettings(this.db);
const count = settings?.practiceQuestionCount ?? 10;
const sampled = sampleQuestions(all, count, this.rng);
const questions = sampled.map(buildServerQuestion);
const insufficient = all.length < count;
```

`sampleQuestions` уже используется экзаменом и корректно берёт
`min(count, all.length)` — повторное использование вместо нового
кода. `insufficient` для практики раньше всегда был `false`;
теперь отражает реальную нехватку (UI практики его не показывает —
поле информационное, единообразие с экзаменом).

Пустая глава → ошибка, как раньше (`all.length === 0` до
семплирования).

### 4. Типы и UI

`ExamSettings` в `src/shared/types.ts` получает
`practiceQuestionCount: number`. IPC-канал `db:settings:setExam`
не меняется — расширяется только payload. `ExamParamsPanel`
получает третий инпут по образцу существующих двух (валидация
1–30, тост при ошибке, включение в `setExam`).

### 5. Обратная совместимость

- Старая БД → колонка с DEFAULT 10, настройки не теряются.
- Старый renderer + новый main невозможен (один бандл) — BREAKING
  payload `setExam` безопасен: оба поля обязательны в типе,
  заполняются из `getExam`.
- Практика с `practice_question_count >= размера главы` ведёт себя
  как раньше (все вопросы), только порядок через `sampleQuestions`
  - `shuffle` — заметной разницы нет.

## Тесты (TDD)

- `db-schema.test.ts`: свежая БД имеет колонку и сид 10;
  миграция добавляет колонку на старой БД.
- `db-repo.test.ts`: `setExamSettings` принимает/валидирует
  `practiceQuestionCount` (0 и 31 отклоняются), `getExamSettings`
  её возвращает.
- `exam-sessions.test.ts`: `createPractice` возвращает ровно
  `practiceQuestionCount` вопросов при достатке, все — при
  недостатке (`insufficient: true`), по-прежнему только внутри
  дисциплины+главы.
- `ipc.test.ts`: `db:settings:setExam` round-trip с новым полем.
