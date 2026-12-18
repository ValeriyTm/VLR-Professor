# Design

## Context

Инфраструктура готова: `addStudents` (дедуп по ФИО+группа,
возвращает `{added, duplicates}`), `listStudents`, `deleteStudent`,
`auth:resetStudentPassword`, `db:results:listAll` (снапшот ФИО в
`exam_results`), файловые диалоги `files:pickXlsx`/`saveXlsx` и
паттерн xlsx-модуля `src/main/xlsx/` из `question-bank`.
Вкладка «Студенты» в `TeacherShell` — заглушка.

## Goals / Non-Goals

**Goals:**

- Импорт студентов из xlsx (только добавление, дедуп, пропуск
  невалидных строк с причинами).
- Шаблон xlsx студентов.
- Список с удалением (модалка) и сбросом пароля.
- Статистика попыток + средняя оценка + фильтры + экспорт xlsx.

**Non-Goals:**

- Запись результатов экзамена (change `exam-engine`), вход студента
  (`student-ui`), ручное добавление/редактирование студентов,
  изменение схемы БД, пагинация, фильтр статистики по дате,
  macOS/Linux.

## Decisions

### D1. Парсер студентов — по образцу `questions.ts`

`src/main/xlsx/students.ts`: `STUDENTS_HEADER = ['Группа','Фамилия',
'Имя','Отчество']`, `parseStudentsSheet(rows)` → `{valid:
StudentInput[], skipped: SkippedRow[]}`. Валидная строка = все 4
поля непустые. `importStudentsFile(path, db)` → `readSheet` →
parse → `addStudents(db, valid)` → `{added, duplicates, skipped}`.
Ошибка при 0 валидных строк или отсутствующих колонках — БД не
тронута (дедуп происходит внутри `addStudents`, до него валидация
строк).

### D2. Экспорт статистики — сырые колонки `exam_results`

`src/main/xlsx/export.ts`: `exportRowsXlsx(path, header, rows)` —
обобщённая запись (переиспользуется и для будущих выгрузок).
`results:exportXlsx(path)` в IPC: `listAllExamResults(db)` →
заголовки — русские подписи колонок `exam_results` (ID, ID студента,
Группа, Фамилия, Имя, Отчество, Баллы (%), Оценка, Статус,
Вопросы (JSON), Дата), строки — значения как есть. Фильтры UI на экспорт не влияют
(требование: «все колонки из БД»).

### D3. Статистика — агрегация на клиенте

`exam_results` уже содержит снапшот ФИО — join со `students` не
нужен, статистика переживает удаление студента. Renderer получает
`db:results:listAll()` и строит:

- строка попытки: ФИО, группа, `created_at`, статус-текст,
  оценка (`grade` или «покинул»/«списывал»);
- средняя по `student_id`: только `status IN ('passed','failed')`,
  среднее `Number(grade)`, формат — до 2 знаков (`4.67`), без
  попыток → «—».

Фильтры: фамилия — `surname.toLowerCase().includes(q)`; группа —
`<Select>` из distinct `group_name` результатов + «Все группы».
Сортировка попыток — по `created_at` desc.

### D4. UI — `components/students/StudentsPanel.tsx`

Зеркало `QuestionsBank`: внутренние `Tabs` — «Список»,
«Скачать шаблон», «Загрузить студентов», «Статистика».
`TeacherShell` вкладка «Студенты» → `<StudentsPanel/>`.

- `StudentsTable.tsx`: `db:students:list`, колонки ФИО+группа,
  кнопки «Сбросить пароль» (toast) и «Удалить» → `DeleteConfirm`
  на базе `Dialog` (alert-dialog не добавляем — достаточно
  Dialog+кнопки).
- `ImportPanel`/`TemplatePanel` — копия паттерна question-bank с
  `students:*` каналами.
- `StatsPanel.tsx`: фильтры + `Table` попыток + колонка/строка
  средней; кнопка экспорта → `files:saveXlsx` →
  `results:exportXlsx` → toast.

### D5. Новые IPC-каналы

- `students:importFile(path)` → `{added, duplicates, skipped}`.
- `students:downloadTemplate(path)` → xlsx с заголовками.
- `results:exportXlsx(path)` → void.

`AppApi`/`preload` дополняются; `files:pickXlsx`/`saveXlsx`
переиспользуются без изменений.

## Risks / Trade-offs

- **Средняя оценка — допущение**: requirements говорит «средняя по
  всем экзаменам» без точности; выбрано среднее арифметическое
  оценок 2–5 по passed/failed, 2 знака. Если нужна средняя по
  `score` (процентам) — поменять одну функцию.
- **Экспорт questions_json**: колонка может быть очень длинной
  (JSON всего экзамена) — xlsx ячейка выдержит, файл будет большим.
  Оставлено по буквальному «все колонки из БД».
- **Импорт студентов частичный**: в отличие от вопросов (полная
  перезапись), здесь только добавление — `addStudents` уже
  транзакционен по строкам; частичный успех — норма, UI показывает
  счётчики.
