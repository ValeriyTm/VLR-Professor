# Tasks

## 1. Генерация и хранение мастер-пароля

- [x] 1.1 В `passwords.ts`: `generateMasterPassword()` (crypto.randomBytes → алфавит без неоднозначных символов, длина 12) + тесты (длина, алфавит, разные вызовы дают разные значения) — проверка: `npx vitest run` зелёный
- [x] 1.2 `setInitialTeacherPassword` → при успехе генерирует мастер-пароль, пишет `master_password_hash` в `app_settings`, возвращает `{ status: 'ok', masterPassword } | { status: 'invalid' }`; `verifyTeacherPassword` дополнительно принимает мастер-хэш — проверка: тесты repo/passwords: вход по сгенерированному паролю успешен, после `changeTeacherPassword` мастер продолжает работать, на БД без ключа поведение прежнее
- [x] 1.3 Обновить IPC `auth:setInitialTeacherPassword`, preload и типы `AppApi` под новый контракт — проверка: `npx tsc --noEmit` без ошибок

## 2. UI

- [x] 2.1 `TeacherLogin.tsx`: после успешной настройки пароля показывать Dialog с мастер-паролем — текст пояснения из спеки, предупреждение «запишите — больше не покажется», «ОК» disabled 10 секунд (обратный отсчёт в кнопке), после «ОК» — форма входа — проверка: `npm start` на чистой БД: настройка пароля → диалог → вход по обычному и по мастер-паролю
- [x] 2.2 Прогнать `npx vitest run`, `npx tsc --noEmit`, `npx oxlint` — всё зелёное

## Workflow follow-up

- Live-проверка с пользователем перед archive (свежий профиль/БД для сценария первичной настройки).
- Архивировать change после подтверждения.
