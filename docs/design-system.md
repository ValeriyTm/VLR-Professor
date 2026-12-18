# VLR Professor — Design System

Единственный источник правды по визуальным токенам.
Определены в `src/renderer/index.css` (Tailwind v4, shadcn/ui new-york).

## Правило

В разметке компонентов **разрешены только семантические токены**
(`bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`,
`border-border`, `ring-ring` и т.д.).

**Запрещено** в JSX/TSX:

- hex-цвета и named colors (`#a855f7`, `red`, `bg-purple-500`);
- raw Tailwind-палитры (`bg-zinc-900`, `text-teal-400`) — кроме случаев,
  когда токена нет и это согласовано;
- inline `style={{ color: ... }}` для цветов/шрифтов.

Шрифты: только `font-sans` (системный стек) — отдельный шрифт не
подключаем. Если понадобится — сначала добавить токен сюда.

## Цветовые токены

| Токен          | CSS-переменная                  | Значение              | Назначение                |
| -------------- | ------------------------------- | --------------------- | ------------------------- |
| background     | `--background`                  | `#000000`             | фон приложения            |
| foreground     | `--foreground`                  | `#ffffff`             | основной текст            |
| card / popover | `--card`, `--popover`           | `#0a0a0a`             | карточки, поповеры        |
| primary        | `--primary`                     | `#a855f7` (пурпурный) | главные кнопки, акценты   |
| secondary      | `--secondary`                   | `#14b8a6` (бирюзовый) | вторичные кнопки, акценты |
| muted          | `--muted`, `--muted-foreground` | `#171717`, `#a1a1aa`  | приглушённые блоки/текст  |
| accent         | `--accent`                      | `#14b8a6`             | hover-состояния           |
| destructive    | `--destructive`                 | `#ef4444`             | ошибки, удаление          |
| border / input | `--border`, `--input`           | `#262626`             | границы, инпуты           |
| ring           | `--ring`                        | `#14b8a6`             | фокус-кольца              |

Других акцентных цветов в UI быть не должно (см. requirements).

## Типографика и форма

- Радиусы: `rounded-md` (default), `rounded-lg`, `rounded-xl` — через `--radius`.
- Кнопки: shadcn `Button` (variants: default/secondary/outline/ghost/destructive/link).
- Уведомления: sonner `<Toaster theme="dark" />`.
- Иконки: `lucide-react`.

## Декомпозиция компонентов

- `src/renderer/components/ui/` — только shadcn-примитивы (`npx shadcn add ...`).
- `src/renderer/components/` — доменные компоненты приложения
  (карточки вопросов, таблицы, модалки), собираются из ui-примитивов.
- `src/renderer/screens/` (создаётся по мере надобности) — экраны
  (menu, student-_, teacher-_). Один файл = один экран.
- Бизнес-логика и состояние — не в компонентах: данные приходят
  через `window.api` (IPC), состояние экрана — в App/контейнерах.
