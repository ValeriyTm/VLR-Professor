# Tasks

## 1. Экспорт: техническая колонка «Вопросы (JSON)»

- [x] 1.1 [test] Vitest: `results:exportXlsx` создаёт файл, где последняя колонка «Вопросы (JSON)» содержит сырой `questions_json` записи (файл `src/tests/ipc.test.ts`)
- [x] 1.2 [code] `src/main/ipc/index.ts`: в `results:exportXlsx` добавить колонку «Вопросы (JSON)» (сырой `r.questionsJson`) после «Вопросы» — `npx vitest run src/tests/ipc.test.ts` зелёная

## 2. Парсер и merge статистики

- [x] 2.1 [test] Vitest: `parseResultsSheet` — маппинг колонок по именам, статус по-русски → внутренний, дата дд.мм.гггг чч:мм → ISO, пустые/невалидные поля → skipped; `mergeExamResults` — вставка с `student_id` по ФИО+группа или 0, дедупликация против БД и внутри файла по ключу ФИО+группа+дисциплина+минута (файлы `src/tests/stats-merge.test.ts`, при необходимости `db-repo.test.ts`)
- [x] 2.2 [code] `src/main/xlsx/results-merge.ts`: парсер листа + `importStatsFile(path, db)`; `src/main/db/repo.ts`: `findStudentIdByFio` + `mergeExamResults` в транзакции — `npx vitest run` зелёная

## 3. IPC и UI импорта

- [x] 3.1 [code] `src/shared/types.ts` + `src/preload/preload.ts` + `src/main/ipc/index.ts`: канал `results:importXlsx` → `importStatsFile`; `StatsPanel.tsx`: кнопка «Импорт статистики xlsx» (`files:pickXlsx` → import → toast со счётчиками, перезагрузка списка) — `npx tsc --noEmit` чисто
- [x] 3.2 [code] `src/tests/ipc.test.ts`: `results:importXlsx` сквозной сценарий — файл-выгрузка → merge → счётчики, дубликаты, `student_id=0`; файл старого формата без JSON-колонки; невалидный файл → ошибка — `npx vitest run` зелёная

## 4. Проверка

- [x] 4.1 `npx vitest run` — все тесты зелёные; `npm run lint` чисто
- [x] 4.2 Live-проверка (`npm start`): преподаватель → Статистика → «Скачать статистику xlsx» → удалить пару строк/скопировать файл → «Импорт статистики xlsx» → проверить счётчики и таблицу; повторный импорт того же файла → все дубликаты; файл старого формата (без JSON-колонки) импортируется

## Workflow follow-up

- `/openspec-archive-change` после успешной live-проверки; коммит по правилам репозитория.
