# Design

## Context

`question-fields` добавил `questions.discipline`/`note`,
`listDisciplines(db)` (непустые, по алфавиту),
`listChapters(db, discipline?)` и фильтры `listQuestions(db,
{chapter?, discipline?})`. Текущий поток: ЛК → «Практика» →
`ChapterSelect` (все главы) → `exam:createPractice(chapter)`;
«Экзамен» → `exam:create(studentId)` → модалки → тест.
`SessionStore` хранит сессии в памяти; `finishInternal` пишет
`exam_results` только для режима `exam`. Миграции — guarded
`ALTER TABLE` в `initDatabase` (как `questions.discipline`).

## Goals / Non-Goals

**Goals:**

- Единый поток «режим → дисциплина → (экзамен | глава практики)»
  для обеих кнопок ЛК.
- Студент видит только вопросы с непустой дисциплиной.
- Дисциплина попытки сохраняется в `exam_results` и видна
  в статистике/экспорте.

**Non-Goals:**

- Число вопросов практики — change `practice-size`.
- Дисциплина в `questions_json` снапшота и в `PublicQuestion`
  (достаточно колонки результата).
- Статистика/запись результатов для практики (не пишется и сейчас).
- Изменение антисписывания, таймера, порогов.

## Decisions

### D1. Дисциплина — обязательный параметр сессий

`createExam(studentId, discipline)` и
`createPractice(discipline, chapter)` — дисциплина обязательна
(непустая строка, zod `min(1)` на IPC-границе). Источник списка —
существующий `db:questions:disciplines` (уже отдаёт только
непустые дисциплины). Фильтрация — `listQuestions(db,
{discipline})` / `{discipline, chapter}`; легаси-вопросы с `''`
недостижимы, т.к. студент всегда выбирает из непустого списка.

### D2. Пустая дисциплина → ошибка создания сессии

Экзамен по дисциплине без вопросов и практика по главе без
вопросов возвращают ошибку (как сейчас для пустой главы).
«Нехватка, но не ноль» для экзамена — существующий флаг
`insufficient` без изменений.

### D3. `exam_results.discipline` — колонка + guarded ALTER

`discipline TEXT NOT NULL DEFAULT ''` в DDL и ALTER-блоке
`initDatabase` (рядом с questions-колонками). `examResultInputSchema`
получает `discipline: z.string().default('')` — старые вызовы без
поля валидны; `insertExamResult`/`ExamResultRecord` + `discipline`.

### D4. Дисциплина в `StoredSession` и `ExamSessionInfo`

`SessionStore` сохраняет `discipline` в сессии → `finishInternal`
пишет её в `exam_results`; `ExamSessionInfo.discipline` возвращается
клиенту и показывается в шапке `TestScreen` (для обеих мод —
практика тоже получает дисциплину в info, хотя не пишет результат).

### D5. UI: один экран выбора дисциплины для двух режимов

Новый вид `discipline` в `StudentShell` + компонент
`DisciplineSelect` (карточки-список по образцу `ChapterSelect`,
загрузка через `db:questions:disciplines`, пустое состояние с
возвратом). `mode` сохраняется в state до выбора: exam →
`exam.create(student.id, discipline)` + модалки; practice →
`ChapterSelect` с пропом `discipline` → `chapters(discipline)` +
`createPractice(discipline, chapter)`. При смене дисциплины в
практике фильтр главы сбрасывается (та же механика, что в банке
преподавателя).

### D6. Статистика: колонка + фильтр + экспорт

`StatsPanel`: колонка «Дисциплина» после «Группа», Select-фильтр
(значения — уникальные дисциплины из загруженных результатов,
пустая дисциплина отображается как «—» и не фильтруется). Экспорт
`results:exportXlsx`: колонка «Дисциплина» после «Группа».

## Risks / Trade-offs

- [Студент не может пройти экзамен «по всем дисциплинам» — раньше
  выборки были глобальными] → это и есть цель change; при одной
  дисциплине поток добавляет один лишний клик — приемлемо.
- [Практика по главе, существующей в двух дисциплинах] → chapter
  всегда в паре с discipline (D1), неоднозначности нет.
- [Старые результаты без дисциплины в статистике] → «—» в ячейке;
  фильтр по дисциплине их скрывает — зафиксировано в спеке.
- [`exam:create` ломает старые вызовы] → сигнатура меняется
  атомарно в main+preload+renderer; других вызовов нет.

## Migration Plan

- `initDatabase` при старте добавляет `exam_results.discipline`
  в существующие БД; старые результаты — `''`.
- Откат приложения: старый код не читает новую колонку
  (drizzle выбирает поля явно), БД совместима.
- Вопросы без дисциплины остаются в банке преподавателя и
  перезаписываются при следующей загрузке xlsx с заполненной
  колонкой.
