# Design

## Context

Весь бэкенд готов: `window.api.exam.*` (create/createPractice/
finish/reportViolation), `db:students:*`, `db:questions:chapters`,
`auth:*`. Этот change — renderer-экранный слой + два маленьких
дополнения в main: `exam:discard` и перехват close/minimize.

## Decisions

### Навигация (App.tsx)

`screen` state machine: `splash → menu → studentLogin →
studentShell → {practice|exam} → test → result`. ЛК хранит
`StudentRecord`; «Выйти из аккаунта» в ЛК → menu, на экране
результата → menu (по §4.6), ручной выход из экзамена → ЛК,
из практики → ЛК.

### Компоненты (`src/renderer/components/student/`)

- `StudentLogin.tsx` — screen: Select группы → Select студента
  (из `db:students:list`, группировка по `groupName`) → шаг
  пароля. Режим «Придумайте» при `!passwordHash`, иначе
  «Введите». `auth:setStudentPassword` / `verifyStudentPassword`
  (результат `'no_password'` → переключение в режим установки).
- `StudentShell.tsx` — screen ЛК: ФИО, «Практика», «Экзамен»,
  «Выйти из аккаунта».
- `ChapterSelect.tsx` — `db:questions:chapters` → список глав.
- `TestScreen.tsx` — общий: props `{session, mode, studentName,
onFinished(result), onExitLeft()}`. Локальный state:
  `index`, `answers: Record<number, OptionKey>`, `timeLeft`
  (только exam, `setInterval` 1с от `timeLimitMin*60`). Номера
  вопросов — кнопки-переключатели только вперёд? Нет: спецификация
  — подсветка текущего/пройденных, навигации назад нет → номера
  некликабельны или кликабельны только вперёд? Требование §4.6:
  «номера вопросов с подсветкой», «навигации назад нет» →
  реализуем номера как индикаторы (не кнопки), движение только
  «Далее».
- `ResultScreen.tsx` — `{result, mode}` → верных/всего, оценка,
  статус; кнопка → menu.
- `ExamStartDialogs.tsx` — модалки: готовность, insufficient
  («Всё равно продолжить»), подтверждение выхода, предупреждение
  антисписывания (N/3). На отмене до старта → `exam:discard`.

### Антисписывание

- Fullscreen: `document.documentElement.requestFullscreen()` при
  старте экзамена (после модалок), `exitFullscreen()` на finish/
  выходе. Только exam.
- Нарушения: три источника → `reportViolation()`:
  1. `blur`/`visibilitychange` в renderer (с антидребезгом ~500мс);
  2. `exam:antiCheatEvent` из main — `win.on('close')` при
     активной exam-сессии → `preventDefault` + send;
     `win.on('minimize')` → send (предотвратить нельзя).
- Main: `SessionStore` создаётся в `main.ts`, передаётся в
  `registerIpcHandlers` через `IpcDeps.examStore`; в `main.ts` —
  `win.on('close'/'minimize')` → если `store.hasActiveExam()` →
  preventDefault (close) + `webContents.send('exam:antiCheatEvent')`.
- Preload: `exam.onAntiCheatEvent(cb)` → `ipcRenderer.on`.
- 3-е нарушение: `reportViolation` возвращает `finished` →
  ResultScreen со статусом cheated; warnings 1–2 — модалка,
  экзамен продолжается.
- Ручной выход: кнопка «Выйти из экзамена» → confirm →
  `exam:finish(reason:'left')` → ЛК. В practice — confirm →
  `exam:finish(reason:'left')` (practice не пишет) → ЛК.

### Движок — два дополнения

- `SessionStore.discard(sessionId)` — удаляет сессию без записи;
  IPC `exam:discard` (zod sessionId).
- `SessionStore.hasActiveExam()` — есть ли живая exam-сессия
  (для main-перехвата close).

### Таймер и finish

`timeLeft` в секундах; `useEffect` интервал; на 0 →
`exam:finish({reason:'completed', answers})`. «Далее» на
последнем вопросе → тот же finish. Ответы накапливаются в
`answers` по мере выбора (можно вернуться «мысленно»? нет —
движение только вперёд, ответ фиксируется при «Далее»; для
таймаута mid-question ответ текущего вопроса тоже фиксируем
при выборе — answers обновляется сразу при клике на вариант,
а «Далее» лишь переходит).

## Risks

- `blur` при Alt+Tab/уведомлениях — ложные срабатывания;
  антидребезг и только в exam-режиме. Приемлемо для MVP.
- `beforeunload`/закрытие до монтирования антиспис-логики —
  окно close перехватывается в main по `hasActiveExam`, надёжно.
- Practice-сессия при выходе без finish — session leak в Map;
  решается `finish('left')` (не пишет) — выбран этот путь.
- Student удалён во время экзамена → finish бросает ошибку →
  toast + выход в ЛК (edge case).
