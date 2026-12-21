# Tasks

## 1. Repo API и IPC

- [x] 1.1 В `src/main/db/repo.ts` добавить `findStudentDuplicate` (excludeId), `createStudent` (null при дубликате), `updateStudent` ('ok'|'duplicate'|'not_found', passwordHash сохраняется), `listGroups`; покрыть тестами в `src/tests/db-repo.test.ts`: create/update happy path, дубликат блокируется (включая регистр/пробелы — точное совпадение как у addStudents), update исключает саму запись, passwordHash сохраняется, groups уникальны и отсортированы — `npx vitest run`
- [x] 1.2 В `src/shared/types.ts` расширить `AppApi.db.students` (`update`, `create`, `groups`), добавить `students.exportXlsx`; в `src/main/ipc/index.ts` зарегистрировать `db:students:update/create/groups` и `students:exportXlsx` (список по фильтру group → `writeStudentsSheet`); preload — `npx tsc --noEmit`

## 2. Экспорт студентов

- [x] 2.1 Добавить `writeStudentsSheet(path, rows)` (порядок колонок STUDENTS_HEADER) и тест round-trip в `src/tests/students-xlsx.test.ts` (записать → прочитать → поля совпадают, импортируется без ошибок) — `npx vitest run`

## 3. UI: таблица студентов

- [x] 3.1 Переработать `StudentsTable.tsx`: колонка «№», клик → edit-режим (ФИО — 3 Input в колонке «ФИО», группа — Input + datalist групп), верхняя панель «Сохранить»/«Отмена»/«Сбросить пароль»/«Удалить» при editing, confirm-диалоги отмены/удаления, обработка статусов update/create, фильтр по группе (Select + `groups()`), кнопка «Экспорт в xlsx» (`files.saveXlsx` + `students.exportXlsx` с фильтром); построчные кнопки убрать — UI проверяется визуально
- [ ] 3.2 Live-проверка: № → правка ФИО/группы → сохранить; дубликат блокируется; отмена с изменениями; удаление; сброс пароля в edit-режиме; фильтр по группе; экспорт с фильтром и без — с пользователем

## 4. UI: создание студента

- [x] 4.1 Создать `CreateStudentDialog.tsx` (Фамилия/Имя/Отчество/Группа, datalist групп, валидация, обработка дубля) и кнопку «Вручную создать студента» в `StudentsImportPanel`; после создания — toast и обновление списка — live-проверка: создать студента с новой и существующей группой, увидеть в таблице и фильтре

## 5. Финальная проверка

- [x] 5.1 `npx vitest run`, `npx tsc --noEmit`, oxlint — все зелёные
- [ ] 5.2 Сквозной live-сценарий: импорт → правка → дубль → удаление → создание → фильтр → экспорт — проверить с пользователем перед archive

## Workflow follow-up

- Live-проверка ключевого сценария пользователем, затем `/openspec-archive-change` и обновление roadmap.
