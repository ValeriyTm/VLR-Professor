# Delta для database

## MODIFIED Requirements

### Requirement: Схема таблиц

БД SHALL содержать таблицы: `questions` (discipline, chapter, text,
note, image, option_a–d, correct_answer 1–4), `students`
(group_name, surname, name, patronymic, password_hash NULL),
`exam_settings`(question_count, time_limit_min,
practice_question_count), `grade_thresholds
(grade_5/4/3_percent), `exam_results`(student_id, discipline,
score, grade, status, questions_json, created_at, снапшот ФИО:
group_name, surname, name, patronymic). Уникальность студента —
по комбинации ФИО+группа. Записи `exam_results` сохраняются
после удаления студента.

Поле `discipline` SHALL быть непустым для вопросов, загружаемых
через API замены банка. Поля `note` и `image` MAY быть пустыми;
`image` содержит имя файла изображения из каталога изображений
приложения либо пустую строку. Существующие БД, созданные до
появления колонок, SHALL дополняться `discipline`, `note` и
`image` без потери данных других таблиц; у ранее загруженных
вопросов `discipline` остаётся пустой строкой, `image` — пустой.
Аналогично БД, созданные до появления `exam_results.discipline`,
SHALL дополняться этой колонкой; у старых результатов дисциплина
остаётся пустой строкой.

#### Scenario: Проверка схемы

- **WHEN** БД инициализирована
- **THEN** все таблицы и ограничения созданы по описанной схеме,
  включая `questions.image`

#### Scenario: Обновление существующей БД

- **WHEN** приложение запускается на БД, созданной до появления
  `discipline`/`note`/`image`
- **THEN** колонки добавляются, существующие строки вопросов и данные
  других таблиц сохраняются, у старых вопросов `image` пуст

#### Scenario: Обновление БД с результатами

- **WHEN** приложение запускается на БД, созданной до появления
  `exam_results.discipline`
- **THEN** колонка добавляется со значением по умолчанию, старые
  результаты сохраняются с пустой дисциплиной
