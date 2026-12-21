# Design

## Context

Список студентов — `StudentsTable.tsx` (таблица ФИО/группа +
построчные «Сбросить пароль»/«Удалить» с диалогом),
`StudentsImportPanel.tsx` (только xlsx-импорт), repo-функции
`addStudents` (дедупликация точным совпадением ФИО+группа),
`listStudents`, `deleteStudent`, `setStudentPasswordHash`.
Паттерн edit-режима уже реализован в `QuestionsTable.tsx`
(question-editing): `editingId`/`draft`/`dirty`, confirm-Dialog,
кнопки в верхней панели.

## Goals / Non-Goals

**Goals:**

- Точечные update/create для студентов с контролем дублей
- Inline-редактирование по образцу таблицы вопросов
- Фильтр по группе, ручное создание, экспорт в xlsx

**Non-Goals:**

- Изменение схемы БД, паролей (кроме существующего сброса)
- Импорт-режимы для студентов (там уже есть дедупликация)
- Редактирование результатов экзаменов

## Decisions

### 1. Repo API

`src/main/db/repo.ts`:

- `findStudentDuplicate(db, input, excludeId?)` — поиск по
  groupName+surname+name+patronymic (точное совпадение, как в
  `addStudents`); `excludeId` — чтобы edit не считал дублем саму
  запись
- `createStudent(db, input): number | null` — null при дубликате,
  иначе id (`lastInsertRowid`)
- `updateStudent(db, id, input): 'ok' | 'duplicate' | 'not_found'` —
  проверка дубля с `excludeId=id`, обновление только
  groupName/surname/name/patronymic (`passwordHash` не трогаем)
- `listGroups(db): string[]` — distinct groupName, непустые,
  по алфавиту
- `studentInputSchema` переиспользуется для IPC-валидации

### 2. IPC и shared types

Новые каналы + preload + `AppApi.db.students`:

- `update(id, input)` → `'ok' | 'duplicate' | 'not_found'`
- `create(input)` → `number | null` (null = дубликат)
- `groups()` → `string[]`

`students:exportXlsx(path, group?)` → число строк; `files.saveXlsx`
уже есть для диалога сохранения.

### 3. Экспорт

`writeStudentsSheet(path, rows)` в `src/main/xlsx/students.ts`
(или students-io): строки в порядке `STUDENTS_HEADER`
(Группа, Фамилия, Имя, Отчество) — файл совместим с импортом.
Обработчик берёт `listStudents(db)` и фильтрует по `group`, если
передан.

### 4. StudentsTable — edit-режим

Копия паттерна `QuestionsTable`:

- Колонка «№» первой (w-[3%]), клик → edit; в edit-режиме — просто
  номер
- draft: `{surname, name, patronymic, groupName}` (+ id, passwordHash
  не редактируются); «ФИО» — три Input в одной ячейке? Нет: ФИО —
  одна колонка с тремя инпутами внутри (grid/flex row), «Группа» —
  Input + `list`/`datalist` групп
- Верхняя панель при editing: «Сохранить», «Отмена»,
  «Сбросить пароль», «Удалить»
- Удаление — существующий confirm-Dialog (текст уже корректен про
  снапшот результатов)
- «Сбросить пароль» в edit-режиме вызывает существующий
  `auth.resetStudentPassword(editId)` и показывает toast; edit-режим
  при этом сохраняется
- Фильтр группы: Select «Все группы» + `groups()`; список
  фильтруется на клиенте по `groupName` (простой `students.filter`)
  — либо серверный фильтр; клиентский достаточен (таблица вся в
  памяти)
- Сортировка по фамилии уже в `listStudents`; номер — index+1
  отфильтрованного массива

### 5. CreateStudentDialog

Новый компонент по образцу `CreateQuestionDialog`: поля
«Фамилия», «Имя», «Отчество», «Группа» (Input + datalist групп из
`db.students.groups()`), клиентская валидация непустых полей,
`db.students.create` → null = toast «Студент с таким ФИО и группой
уже есть». Кнопка «Вручную создать студента» — в
`StudentsImportPanel` рядом с «Выбрать файл и загрузить»;
`onCreated` → `onImported()` (refreshKey++).

### 6. Обработка ошибок дублей в UI

`update` возвращает строковый статус — UI мапит:
`duplicate` → toast «Студент с таким ФИО и группой уже есть»,
`not_found` → toast «Студент не найден»; `create` → null → та же
ошибка дубля.

## Risks / Trade-offs

- **Дедупликация точная** (как в `addStudents`): «Иванов» vs
  «иванов» — разные записи; осознанно сохраняем консистентность
  с импортом, регистронезависимость не вводим
- **ФИО в одной ячейке**: три инпута в колонке «ФИО» могут быть
  тесными на узком окне — flex-wrap, при необходимости min-w-0
- **Сброс пароля в edit-режиме**: не связаны с dirty — пароль
  сбрасывается сразу по кнопке, без сохранения формы (как и
  раньше построчная кнопка)
