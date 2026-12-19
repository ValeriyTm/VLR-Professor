# Tasks

## 1. Мастер-пароль: константа вместо env

- [x] 1.1 (test-субагент) Обновить `passwords.test.ts` /
      `teacher-credentials.test.ts` / `ipc.test.ts`: мастер-пароль —
      встроенная константа (не env), `env.MASTER_PASSWORD` более
      не читается; проверить `npx vitest run` — красные тесты
- [x] 1.2 (code-субагент) `passwords.ts`: константа `MASTER_PASSWORD`,
      убрать `MASTER_PASSWORD` из `TeacherEnv` и проверок;
      `TEACHER_PASSWORD`-сидирование сохранить; тесты зелёные

## 2. Первичная настройка: backend

- [x] 2.1 (test-субагент) Тесты: `auth:teacherPasswordState` →
      `'set'/'unset'` по наличию хэша; `auth:setInitialTeacherPassword`
      валидирует длину 3–20, сохраняет хэш, повторный вызов
      перезаписывает; проверить `npx vitest run`
- [x] 2.2 (code-субагент) `passwords.ts`: `setInitialTeacherPassword`
      (validate + hash + set); `ipc/index.ts`: каналы
      `auth:teacherPasswordState`, `auth:setInitialTeacherPassword`;
      `preload.ts` + `shared/types.ts`; тесты зелёные

## 3. Первичная настройка: UI

- [x] 3.1 `TeacherLogin.tsx`: при `state==='unset'` — форма
      «Пароль»/«Повторите пароль» (ошибки: несовпадение, длина,
      успех → `onLogin`); при `'set'` — текущая форма входа;
      проверить `npm start`: свежая БД → экран настройки, после
      установки — вход работает, мастер-пароль входит

## 4. Документация и проверки

- [x] 4.1 `.env.example`: убрать/пометить `MASTER_PASSWORD` как
      неиспользуемый; `README.md`: секция паролей — мастер-пароль
      (значение из кода) + первый запуск без `.env`
- [x] 4.2 `npx vitest run`, `npm run lint`, `npm run typecheck` —
      всё зелёное; live-проверка: удалить/переименовать БД в
      `%APPDATA%\VLR Professor\`, запустить — экран настройки

## Workflow follow-up

- После archive: бамп версии (`0.1.0` → `0.2.0`?), тег `v0.2.0`,
  релиз через CI; в README — значение мастер-пароля.
