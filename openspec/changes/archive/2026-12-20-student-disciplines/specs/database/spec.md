# Spec Delta

## MODIFIED Requirements

### Requirement: Схема таблиц

БД SHALL содержать таблицы: `questions` (discipline, chapter, text,
note, option_a–d, correct_answer 1–4), `students` (group_name,
surname, name, patronymic, password_hash NULL), `exam_settings`
(question_count, time_limit_min), `grade_thresholds
(grade_5/4/3_percent), `exam_results`(student_id, discipline,
score, grade, status, questions_json, created_at, снапшот ФИО:
group_name, surname, name, patronymic). Уникальность студента —
по комбинации ФИО+группа. Записи`exam_results` сохраняются
после удаления студента.

Поле `discipline` SHALL быть непустым для вопросов, загружаемых
через API замены банка. Поле `note` MAY быть пустым. Существующие
БД, созданные до появления колонок, SHALL дополняться `discipline`
и `note` без потери данных других таблиц; у ранее загруженных
вопросов `discipline` остаётся пустой строкой. Аналогично БД,
созданные до появления `exam_results.discipline`, SHALL
дополняться этой колонкой; у старых результатов дисциплина
остаётся пустой строкой.

#### Scenario: Проверка схемы

- **WHEN** БД инициализирована
- **THEN** все таблицы и ограничения созданы по описанной схеме

#### Scenario: Обновление существующей БД

- **WHEN** приложение запускается на БД, созданной до появления
  `discipline`/`note`
- **THEN** колонки добавляются, существующие строки вопросов и данные
  других таблиц сохраняются

#### Scenario: Обновление БД с результатами

- **WHEN** приложение запускается на БД, созданной до появления
  `exam_results.discipline`
- **THEN** колонка добавляется со значением по умолчанию, старые
  результаты сохраняются с пустой дисциплиной

### Requirement: Результаты экзаменов

API SHALL добавлять записи `exam_results` (student_id, discipline,
score 0–100, grade '2'–'5' или NULL, status
'passed'|'failed'|'left'|'cheated', questions_json, created_at) и
читать историю попыток по студенту и общую статистику для выгрузки.

#### Scenario: Запись попытки

- **WHEN** экзамен завершён
- **THEN** в БД появляется запись с оценкой, статусом, дисциплиной
  и датой

#### Scenario: История студента

- **WHEN** запрашиваются результаты конкретного студента
- **THEN** возвращаются все его попытки в порядке убывания даты
