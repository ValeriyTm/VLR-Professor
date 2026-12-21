# Tasks

## 1. Repo API и IPC

- [x] 1.1 В `src/main/db/repo.ts` добавить `updateQuestion`, `deleteQuestion`, `addQuestions` (с опцией `dedupe`, нормализация trim+lowercase по дисциплина+глава+текст) и покрыть unit-тестами в `src/main/db/repo.test.ts` (или рядом по конвенции): update меняет запись и возвращает false на чужом id, delete удаляет, add+dedupe пропускает дубли внутри порции и против банка — проверить `npx vitest run`
- [x] 1.2 В `src/shared/types.ts` расширить `AppApi.db.questions` (`update`, `delete`, `create`), добавить `mode`/`duplicates` в `QuestionsImportResult`, добавить `files.pickImage`; в `src/main/ipc/index.ts` зарегистрировать каналы `db:questions:update/delete/create` с Zod-валидацией через `questionInputSchema`; в preload добавить прокси — проверить `npx tsc --noEmit`

## 2. Изображения и импорт

- [x] 2.1 В `src/main/images.ts` добавить `storeQuestionImage(srcPath, imagesDir)` (basename + `isSafeImageName` + copyFile, вернуть имя) и `pruneOrphanImages(db, imagesDir)` (keep = все `image` из банка → `removeOrphanImages`); покрыть тестами: валидное имя копируется, недопустимое/чужое расширение отклоняется, prune удаляет только неиспользуемые — `npx vitest run`
- [x] 2.2 В `src/main/xlsx/import.ts` добавить параметр `mode: 'replace' | 'append'` в `ImportQuestionsOptions`: append → `addQuestions(dedupe)`, дубликаты в `skipped` с причиной «дубликат», результат содержит `duplicates` и `mode`; чистка сирот после записи — по фактическому набору image из БД через `pruneOrphanImages`; после `update`/`delete` в IPC-обработчиках вызывать `pruneOrphanImages` — покрыть интеграционными тестами (append добавляет только новые, дубли и пропуски корректны, сироты чистятся в обоих режимах) — `npx vitest run`
- [x] 2.3 IPC `questions:importFile` принимает `mode` вторым параметром и пробрасывает в `importQuestionsFile`; `files:pickImage` использует `deps.files.pickImage` (диалог с фильтром изображений) + `storeQuestionImage`; обновить `QuestionsImportResponse`-типы — `npx tsc --noEmit`

## 3. UI: таблица вопросов

- [x] 3.1 В `QuestionsTable.tsx` добавить колонку «№» (порядковый номер отфильтрованной выборки), ячейку-«Редактировать» по hover номера, состояние `editingId`/`draft`/`dirty`; в edit-режиме все ячейки — Input (Ответ — Select A–D, Изображение — Input), в колонке № — «Сохранить»/«Отмена»; кнопки «Выйти из режима редактирования» и «Удалить вопрос» вверху при активном редактировании; подтверждения отмены/удаления через Dialog; сохранение через `db.questions.update`, удаление через `db.questions.delete`, перезагрузка списка после успеха — UI проверяется визуально (нет unit-тестов UI)
- [x] 3.2 Проверить на живом приложении: номер → edit → изменить поле → сохранить; отмена с изменениями спрашивает подтверждение; удаление с модалкой; фильтры пересчитывают номера — ручная live-проверка вместе с пользователем

## 4. UI: импорт и ручное создание

- [x] 4.1 В `ImportPanel.tsx` после выбора xlsx показывать Dialog выбора режима («Перезаписать банк» / «Дозагрузить к существующим» / «Отмена») и передавать `mode` в `importFile`; уведомление показывает added/duplicates/skipped раздельно в append-режиме — ручная проверка
- [x] 4.2 Создать `CreateQuestionDialog.tsx`: форма со всеми полями вопроса, дисциплина/глава — Input + datalist существующих значений, «Изображение» — Input + кнопка «Выбрать файл» (`files.pickImage`), Select «Правильный ответ» A–D, клиентская валидация обязательных полей; кнопку «Вручную создать вопрос» разместить в `ImportPanel`; после создания — toast и `onCreated` → обновление `refreshKey` — ручная проверка: создать вопрос с новой дисциплиной/главой, с изображением из файла, увидеть его в таблице и фильтрах

## 5. Финальная проверка

- [x] 5.1 `npx vitest run` — все тесты зелёные; `npx tsc --noEmit` и oxlint без ошибок — зафиксировать результат
- [x] 5.2 Сквозной live-сценарий: дозагрузка xlsx с дублями и новыми вопросами в обоих режимах, inline-правка, удаление, ручное создание — проверить с пользователем перед archive

## Workflow follow-up

- Live-проверка ключевого сценария пользователем, затем `/openspec-archive-change` и синхронизация roadmap (`question-editing` → выполнено, версия/тег по решению пользователя).
