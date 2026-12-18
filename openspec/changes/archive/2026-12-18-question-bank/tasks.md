# Tasks

## 1. xlsx-парсинг и шаблон (main, без UI)

- [x] 1.1 [test] Тесты `src/tests/questions-xlsx.test.ts`: `parseQuestionsSheet`
      — валидный лист, пропуск невалидных строк с номером и причиной,
      ошибка при отсутствии колонок/0 валидных строк, «Правильный ответ»
      1–4, обрезка пробелов, пустые ячейки.
- [x] 1.2 [code] Установить `read-excel-file` + `write-excel-file`;
      `src/main/xlsx/questions.ts`: `parseQuestionsSheet(rows)` →
      `{ valid: QuestionInput[], skipped: {row, reason}[] }`,
      `EXPECTED_COLUMNS` константа; `src/main/xlsx/template.ts`:
      генерация строк шаблона.
- [x] 1.3 [test] Тесты `importQuestionsFile`/`buildQuestionsTemplate`
      на временном xlsx (round-trip через write→read), путь вне
      диалогов.
- [x] 1.4 [code] `src/main/xlsx/import.ts`: `importQuestionsFile(path, db)`
      → `{ loaded, skipped }` (чтение файла, парсинг, `replaceAllQuestions`,
      ошибка при 0 валидных); `src/main/xlsx/template.ts`:
      `writeQuestionsTemplate(path)` через `write-excel-file/node`.
- [x] 1.5 [review] Проверить: транзакционность перезаписи, сообщения
      об ошибках понятны, типы в `shared/types.ts` покрывают результаты.

## 2. Пароль преподавателя в БД + IPC

- [x] 2.1 [test] Тесты `teacher-credentials`: сид из env при пустой
      таблице, verify по DB-хэшу, verify master, смена пароля (ok /
      неверный текущий / master как текущий → отказ / короткий новый),
      обновление `updated_at`.
- [x] 2.2 [code] `schema.ts`: таблица `teacher_credentials`
      (id=1 CHECK, password_hash, updated_at); `init.ts`: создание;
      `repo.ts`: `get/setTeacherPasswordHash`, `ensureTeacherCredentialSeed`;
      `passwords.ts`: `verifyTeacherPassword(db, env, pw)`,
      `changeTeacherPassword(db, env, current, next)`.
- [x] 2.3 [code] IPC: `auth:changeTeacherPassword`, обновить
      `auth:verifyTeacherPassword` под новую сигнатуру; `files:pickXlsx`,
      `files:saveXlsx` через `dialog` (deps инъекция для тестов);
      `questions:importFile`, `questions:downloadTemplate`.
      Обновить `AppApi` в `shared/types.ts` и `preload.ts`.
- [x] 2.4 [test] Обновить `ipc.test.ts`: новые каналы, диалоги
      замоканы, импорт-файл на temp-xlsx.
- [x] 2.5 [review] Проверить: мастер-пароль нельзя использовать для
      смены; открытый пароль нигде не логируется/не возвращается.

## 3. UI: вход и каркас кабинета

- [x] 3.1 [code] `screens/TeacherLogin.tsx`: поле пароля, ошибка,
      кнопка; `screens/TeacherShell.tsx`: вкладки «Студенты» /
      «Банк вопросов» / «Экзамен: параметры», «Выйти из аккаунта»,
      заглушки нереализованных вкладок; роутинг в `App.tsx`
      (menu → teacherLogin → teacherShell).
- [x] 3.2 [code] `components/teacher/ChangePasswordDialog.tsx`:
      3 поля, вызов `auth:changeTeacherPassword`, toast-результаты;
      кнопка «Сменить пароль» в шапке кабинета.
- [x] 3.3 [code] Добавить shadcn-компоненты: `input`, `label`,
      `card`, `table`, `select`, `tabs`, `dialog` (через
      `npx shadcn add`), проверить токены в `index.css`.

## 4. UI: раздел «Банк вопросов»

- [x] 4.1 [code] `components/question-bank/QuestionsBank.tsx`:
      субвкладки «Вопросы» / «Скачать шаблон» / «Загрузить вопросы» /
      «Порог» (внутренние табы или секции — по дизайн-системе).
- [x] 4.2 [code] `QuestionsTable.tsx`: загрузка `questions:list` +
      `questions:chapters`, `<Select>` фильтра глав, таблица
      (глава, вопрос, A–D, ответ); пустое состояние.
- [x] 4.3 [code] `ImportPanel.tsx`: кнопка → `files:pickXlsx` →
      `questions:importFile` → toast (loaded + первые skipped),
      обновление таблицы; `TemplatePanel.tsx`: `files:saveXlsx` →
      `questions:downloadTemplate` → toast.
- [x] 4.4 [code] `ThresholdsPanel.tsx`: 3 числовых инпута из
      `settings:getThresholds`, клиентская проверка 0–100/убывание,
      `settings:setThresholds`, toast ошибки от zod.
- [x] 4.5 [review] UI-ревью: только токены дизайн-системы, нет
      hex/inline-стилей; декомпозиция по `components/` vs `screens/`;
      все состояния (loading/empty/error) покрыты.

## 5. Live-проверка и завершение

- [x] 5.1 [review] `npm start`: вход преподавателем (env-пароль и
      мастер), неверный пароль, вкладки/заглушки, выход; загрузка
      `shaft/test.xlsx` → таблица заполнена, фильтр по главам;
      скачивание шаблона; пороги меняются и сохраняются; смена пароля
      → вход новым паролем.
- [x] 5.2 [review] `npx vitest run` + `npm run typecheck` зелёные;
      `openspec validate question-bank --strict` валиден.
