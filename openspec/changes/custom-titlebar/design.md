# Design

## Context

Окно создаётся в `src/main/main.ts` (`BrowserWindow`, 1280×800, чёрный
фон). UI — React в `src/renderer`, общий каркас `App.tsx`. IPC-слой:
`src/main/ipc/index.ts` (zod-валидация), `src/preload/preload.ts`
(contextBridge → `window.api`), типы в `src/shared/types.ts`.
 Anti-cheat: `mainWindow.on('close')` → `preventDefault` +
`exam:antiCheatEvent`, если `examStore.hasActiveExam()`.

## Goals / Non-Goals

**Goals:**

- Полностью своя минималистичная русскоязычная панель: drag-зона,
  свернуть/развернуть/закрыть, «О программе»
- Кнопка «Закрыть» проходит через существующий `close`-обработчик
  (anti-cheat сохраняется автоматически)
- Данные «О программе» берутся из `package.json`/`app.getVersion()`
  — единый источник истины

**Non-Goals:**

- Кастомные resize-зоны за краями окна (проверим, сохраняет ли
  `titleBarStyle: 'hidden'` стандартный resize на Windows)
- Темы панели, анимации, сворачивание в трей

## Decisions

### 1. `titleBarStyle: 'hidden'`, без `frame: false`

`hidden` убирает нативную панель и кнопки, но сохраняет стандартную
рамку окна — resize за края продолжает работать (frame:false убил бы
его). Альтернатива `titleBarOverlay` (вариант A из обсуждения)
отклонена: пользователь выбрал полностью свою панель.

### 2. Drag-зона через CSS `-webkit-app-region`

Панель и её пустые области — `app-region: drag`, кнопки — `no-drag`.
Двойной клик по drag-зоне → `toggleMaximize` (стандартное поведение
нативной панели). Риск: `app-region` работает только в renderer —
кнопки обязаны иметь `no-drag`, иначе не кликаются.

### 3. IPC: `window:minimize | toggleMaximize | close | reload | toggleFullscreen` + события состояния

Preload экспонирует `window.api.windowControls` (или расширение
существующего api-объекта — по текущей структуре types.ts).
Состояние окна: main шлёт `maximize`/`unmaximize` и `enter-full-screen`/
`leave-full-screen` события, renderer хранит `isMaximized`/`isFullScreen`
и меняет иконки кнопок.

- **«Обновить»** → `webContents.reload()`. Во время активного экзамена
  кнопка неактивна: renderer знает, что открыт экран теста
  (exam-in-progress state уже есть в App/StudentShell), и disable-ит
  кнопку — перезагрузка убила бы попытку на клиенте.
- **«Полный экран»** → `win.setFullScreen(!win.isFullScreen())`.
  Совместимо с экзаменом: тест сам заходит в fullscreen, кнопка просто
  дублирует системный toggle.

### 4. «Закрыть» = `win.close()`

Кнопка вызывает `close` → срабатывает существующий `mainWindow.on('close')`
→ при активном экзамене `preventDefault` + anti-cheat event.
Нового кода для anti-cheat не требуется — это проверяется тестом
на уровне IPC (close идёт через стандартный путь Electron).

### 5. «О программе»: IPC `app:info`

Main возвращает `{ name: app.getName(), version: app.getVersion(),
author: { name, email } }`. Автор читается из `package.json`
(`path.join(app.getAppPath(), 'package.json')`) — в dev это корень
проекта, в packaged — package.json внутри asar (fs читает asar
прозрачно). `app.getVersion()` в обоих режимах отдаёт `version`
из package.json → бамп до `0.1.0` автоматически отразится в диалоге
и в имени установщика (`vlr-professor-0.1.0 Setup.exe`).

### 6. Панель — часть App.tsx, видна на всех экранах

Компонент `Titlebar` рендерится в корне `App.tsx` (и над сплэшем —
единый chrome). Высота ~36px, чёрный фон, кнопки-иконки lucide
(Minus / Square / Copy / X / RefreshCw / Maximize), hover-стили по
design-system, «О программе» — текстовая кнопка или иконка Info.
Порядок справа налево: «О программе», «Обновить», «Полный экран»,
«Свернуть», «Развернуть/Восстановить», «Закрыть».

## Risks / Trade-offs

- [resize за края может пропасть при `titleBarStyle: 'hidden'] →
  Проверяется вживую при apply; fallback — `titleBarOverlay` или
  `frame: true` + `titleBarStyle: 'default'` с кастомным CSS у
  верха окна. Приемлемо: MVP-десктоп, окно можно двигать/сворачивать.
- [«Обновить» во время экзамена] → Кнопка disable-ится по состоянию
  экрана теста в renderer; main не дублирует проверку (IPC reload
  остаётся доступным для dev-сценариев).
- [spike: `app-region: drag` может глючить с iframe/скроллом] →
  Панель вне скроллящихся контейнеров; кнопки `no-drag`.
- [«О программе» в сплэше/меню — где показывать] → панель одна на
  всё приложение, диалог — модалка поверх любого экрана.

## Migration Plan

1. IPC + preload + типы (тесты IPC-обработчиков по образцу
   существующих в `src/tests/`).
2. `BrowserWindow` + Titlebar + стили.
3. `app:info` IPC + диалог «О программе» + версия 0.1.0.
4. Живая проверка: drag, кнопки, maximize-иконка, anti-cheat close,
   диалог; затем rebuild по задачам packaging при следующей сборке.
