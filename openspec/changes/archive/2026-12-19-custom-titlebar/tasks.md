# Tasks

## 1. Управление окном: IPC + preload + типы

- [x] 1.1 (test-субагент) Vitest-тесты IPC: `window:minimize`,
      `window:toggleMaximize`, `window:close`, `window:reload`,
      `window:toggleFullscreen` вызывают методы BrowserWindow-мока;
      `app:info` возвращает name/version/author; события
      `window:maximizeChanged`/`window:fullscreenChanged` рассылаются;
      проверить `npx vitest run`
- [x] 1.2 (code-субагент) Реализовать обработчики в `src/main/ipc`,
      экспозицию в `src/preload/preload.ts`, типы в `src/shared/types.ts`;
      `app:info` читает `package.json` из `app.getAppPath()`;
      проверить тесты зелёные
- [x] 1.3 `BrowserWindow`: `titleBarStyle: 'hidden'`, отправка
      `maximize`/`unmaximize` и `enter/leave-full-screen` событий в
      renderer; проверить `npm start` — окно без нативной панели,
      resize за края работает

## 2. Компонент Titlebar

- [x] 2.1 Компонент `src/renderer/components/Titlebar.tsx`: drag-зона
      (`app-region: drag`, `no-drag` на кнопках), кнопки «Свернуть» /
      «Развернуть»/«Восстановить» / «Закрыть» / «Обновить» / «Полный экран»
      (иконки lucide), кнопка «О программе», disable «Обновить» во время
      экзамена, стили по design-system; двойной клик по drag-зоне —
      toggleMaximize
- [x] 2.2 Подключить Titlebar в `App.tsx` (видна на всех экранах,
      включая сплэш и обе роли); состояние `isMaximized`/`isFullScreen`
      через события main; проверить вживую: drag окна, все кнопки,
      иконки меняются при maximize/fullscreen, «Обновить» disabled на
      экране теста
- [x] 2.3 Проверить anti-cheat: во время экзамена «Закрыть» в панели
      даёт предупрежление, а не закрытие; без экзамена — закрывает

## 3. Диалог «О программе» + версия

- [x] 3.1 Модалка «О программе» (компонент + открытие из Titlebar):
      название «VLR Professor», версия из `app:info`, автор имя+e-mail;
      проверить вживую содержимое диалога
- [x] 3.2 `package.json`: версия `1.0.0` → `0.1.0`; проверить, что
      `app:info` и имя установщика (`vlr-professor-0.1.0 Setup.exe`)
      отражают новую версию при следующей сборке
- [x] 3.3 `npx vitest run`, `npm run lint`, `npm run typecheck` —
      всё зелёное

## Workflow follow-up

- После live-проверки: archive change; пересборка установщика
  (`npm run icon` + `npm run make`) — вместе с задачами packaging
  (новое лого, имя 'VLR Professor', setupIcon).
