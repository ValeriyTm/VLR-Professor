# Tasks

## 1. xlsx студентов: парсер, импорт, шаблон

- [x] 1.1 [test] Тесты `src/tests/students-xlsx.test.ts`:
      `parseStudentsSheet` — валидный лист, пропуск пустых строк
      с номером/причиной, ошибка при отсутствии колонок, обрезка
      пробелов; `importStudentsFile` на temp-xlsx — добавление,
      дедуп, `{added, duplicates, skipped}`.
- [x] 1.2 [code] `src/main/xlsx/students.ts`: `STUDENTS_HEADER`,
      `parseStudentsSheet`; `src/main/xlsx/import.ts` (или новый
      `students-import.ts`): `importStudentsFile`,
      `writeStudentsTemplate`.
- [x] 1.3 [code] `src/main/xlsx/export.ts`: `exportRowsXlsx(path,
header, rows)` — обобщённая запись; `results:exportXlsx`
      в IPC (`listAllExamResults` → все колонки `exam_results`).
- [x] 1.4 [review] Проверить: дедуп считается отдельно от
      невалидных; при 0 валидных БД не меняется; экспорт содержит
      все колонки.

## 2. IPC и типы

- [x] 2.1 [code] `ipc/index.ts`: `students:importFile`,
      `students:downloadTemplate`, `results:exportXlsx`;
      `shared/types.ts`: `StudentsImportResult`, методы в `AppApi`;
      `preload.ts` — проброс.
- [x] 2.2 [test] Обновить `ipc.test.ts`: новые каналы,
      импорт на temp-xlsx, экспорт создаёт файл с заголовками.

## 3. UI: вкладка «Студенты»

- [x] 3.1 [code] `components/students/StudentsPanel.tsx`:
      внутренние табы «Список» / «Скачать шаблон» /
      «Загрузить студентов» / «Статистика»; подключить в
      `TeacherShell` вместо заглушки.
- [x] 3.2 [code] `StudentsTable.tsx`: таблица ФИО+группа,
      «Сбросить пароль» (toast), «Удалить» → `DeleteStudentDialog`
      (Dialog с подтверждением) → `db:students:delete` → обновление.
- [x] 3.3 [code] `ImportPanel.tsx` + `TemplatePanel.tsx`
      (паттерн question-bank, каналы `students:*`).
- [x] 3.4 [code] `StatsPanel.tsx`: загрузка `db:results:listAll`,
      таблица попыток (ФИО, группа, дата, результат, оценка),
      средняя по student_id (только passed/failed), фильтры
      фамилия/группа, кнопка экспорта → `results:exportXlsx`.
- [x] 3.5 [review] UI-ревью: только токены дизайн-системы,
      состояния loading/empty/error, статусы left/cheated
      отображаются текстом.

## 4. Live-проверка и завершение

- [ ] 4.1 [review] `npm start`: загрузка xlsx студентов
      (валидные+дубли+пустые), список, удаление с отменой/подтверждением,
      сброс пароля, статистика (попытки из БД; если пусто —
      сгенерировать тестовые результаты через IPC или БД),
      фильтры, экспорт xlsx, шаблон.
- [ ] 4.2 [review] `npx vitest run` + `npm run typecheck` +
      `npm run lint` зелёные; `openspec validate students --strict`
      валиден.
