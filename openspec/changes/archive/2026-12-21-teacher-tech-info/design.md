# Design

## Context

Пути к данным вычисляются в `main.ts`: `app.getPath('userData')` →
БД `vlr-professor.db`, изображения — `imagesDir(userData)`
(`src/main/images.ts`). В собранной версии userData =
`%APPDATA%/VLR Professor` (productName). IPC-каналы регистрируются
в `registerIpcHandlers(ipcMain, deps)`; `deps` уже несёт `appInfo`,
`imagesDir`. Открытие внешних ссылок в Electron требует
`shell.openExternal` в main-процессе.

## Goals / Non-Goals

- Цель: показать преподавателю реальные пути и инструкции,
  дать переход на GitHub Releases.
- Не цель: кнопки «открыть папку»/«очистить БД» из UI,
  автопроверка обновлений.

## Decisions

1. **IPC `app:getPaths`** → `{ userDataPath, dbPath, imagesPath }`.
   Пути вычисляются в main (renderer не имеет доступа к fs/app),
   значения берутся из тех же `app.getPath('userData')` /
   `imagesDir`, что использует приложение — отображаемое всегда
   совпадает с фактическим. В dev-режиме путь будет
   Electron-dev userData — это корректно (показываем реальный).
   - Альтернатива: захардкодить `%APPDATA%\VLR Professor` —
     неверно в dev и хрупко при смене productName.

2. **`app:openExternal(url)`** → `shell.openExternal(url)` в main
   с whitelist (только https + домен github.com) — защита от
   открытия произвольных схем из renderer. Альтернатива: `<a>`
   с `target=_blank` — в Electron не работает без обработчика.

3. **UI**: `TechInfoPanel` в `components/teacher/` — Card с
   секциями: «Данные» (три пути моноширинным текстом + подсказка
   «Win+R → вставьте путь → Enter»), «Переустановка» (статический
   текст), «Обновления» (кнопка-ссылка на releases). Пути
   загружаются при монтировании вкладки.

4. Вкладка добавляется в `TeacherShell` как «Техническая
   информация» (последняя в списке).

## Risks / Trade-offs

- [Длинные пути ломают вёрстку] → моноширинный текст с
  `break-all`, контейнер max-w.
- [Открытие лишних URL] → whitelist в `app:openExternal`.

## Migration Plan

Только добавление IPC и UI — миграций нет.

## Open Questions

- (нет)
