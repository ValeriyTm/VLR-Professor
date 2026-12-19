# VLR Professor

![Main Logo](./logo.png)

[![License](https://img.shields.io/badge/license-MIT-blue.svg)]()

![Electron](https://img.shields.io/badge/Electron-Forge-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?logo=sqlite&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1)
![Windows](https://img.shields.io/badge/Windows-10%20Pro%20x64-0078D6?logo=windows&logoColor=white)

## Описание проекта

Десктопное приложение для Windows 10 Pro x64, позволяющее проводить аттестацию студентов по различным темам. Приложение позволяет преподавателю загружать перечень студентов и экзаменационные вопросы из xlsx-файлов, а студентам — проходить тесты (режим "практика" и "экзамен") с записью результатов и статистики в базе данных (SQLite).

Это desktop-приложение на **Electron** с полностью офлайн-работой: данные хранятся локально в `%APPDATA%\VLR Professor\`, и сетевое подключение не требуется.

### Особенности

#### 1. Роли и сценарии использования

- **Преподаватель**: импорт вопросов и студентов из xlsx (с шаблонами для скачивания), настройка параметров экзамена (лимит времени, количество вопросов, выбор глав), просмотр результатов и экспорт статистики в xlsx, управление паролями.
- **Студент**: вход по ФИО и паролю, выбор главы для практики или запуск экзамена, проход теста с таймером, экран результата с оценкой.
- **Экран запуска**: заставка с логотипом и главное меню с выбором роли.

#### 2. Экзаменационная система с anti-cheat

- **Два режима**: практика (по выбранным главам, без таймера) и экзамен (вопросы из разных глав, настройки параметров (таймер, число вопросов, пороги оценок) из БД, жёсткий таймер, запись статистики, отслеживание списывания).
- **Anti-cheat**: при активном экзамене приложение переходит в полноэкранный режим; сворачивание окна, потеря фокуса и смена видимости страницы фиксируются как нарушения и передаются преподавателю в статистику.
- **Автозавершение** по таймеру с сохранением частичных ответов.

#### 3. Безопасность и данные

- Пароли хэшируются через **scrypt** (`node:crypto`), пароли преподавателя задаются через `.env` (`TEACHER_PASSWORD`, `MASTER_PASSWORD`).
- База данных — **SQLite** (better-sqlite3 + Drizzle ORM) в `%APPDATA%\VLR Professor\vlr-professor.db`.
- Импорт/экспорт xlsx через `read-excel-file` / `write-excel-file`.

#### 4. Кастомный UX

- Собственная заголовочная панель вместо нативной рамки Windows: drag-зона, «О программе» (название, версия, автор), обновить, полный экран, свернуть/развернуть/закрыть — всё на русском и в тёмной теме (чёрный фон, пурпурный/бирюзовый акценты).
- Установщик Squirrel (`electron-forge make`) с иконкой приложения.

### Структура проекта

```
root/
├── src/
│   ├── main/           # Electron main-процесс
│   │   ├── auth/       # Хэширование и проверка паролей (scrypt)
│   │   ├── db/         # SQLite: Drizzle-схема и репозиторий
│   │   ├── exam/       # Сессии экзаменов, anti-cheat логика
│   │   ├── ipc/        # IPC-обработчики (zod-валидация)
│   │   └── xlsx/       # Импорт/экспорт xlsx
│   ├── preload/        # contextBridge: типизированный window.api
│   ├── renderer/       # React-интерфейс
│   │   ├── components/ # Доменные компоненты + ui (shadcn)
│   │   ├── lib/        # Утилиты
│   │   └── screens/    # Экраны (login, shell'ы ролей)
│   ├── shared/         # Общие типы и zod-схемы
│   └── tests/          # Vitest unit-тесты
├── docs/               # Требования, roadmap, дизайн-система
├── openspec/           # Spec-driven workflow (changes/specs)
├── scripts/            # Генерация иконки (make-icon.mjs)
├── forge.config.mts    # Конфигурация Electron Forge
└── README.md           # Описание проекта
```

## Быстрый старт

### Установка

1. Клонируйте репозиторий:

```bash
git clone https://github.com/ValeriyTm/VLR-Professor.git
```

2. Установите зависимости:

```bash
npm install
```

3. Создайте `.env` в корне проекта (по образцу `.env.example`) и задайте пароли:

```env
TEACHER_PASSWORD=ваш-пароль
MASTER_PASSWORD=мастер-пароль
```

### Запуск в режиме разработки

```bash
npm start
```

Приложение откроется в dev-режиме с HMR для интерфейса.

### Сборка установщика

```bash
npm run icon   # перегенерировать иконку из logo.png (при смене лого)
npm run make   # собрать установщик
```

Артефакты: `out/make/squirrel.windows/x64/VLR Professor-<version> Setup.exe`.

## Тесты и качество кода

```bash
npx vitest run   # unit-тесты (логика main-процесса)
npm run lint     # oxlint + oxfmt
npm run typecheck
```

## Конфигурация

| Переменная          | Назначение                                             |
| ------------------- | ------------------------------------------------------ |
| `TEACHER_PASSWORD`  | Пароль входа преподавателя (scrypt-хэш при проверке)   |
| `MASTER_PASSWORD`   | Мастер-пароль для служебных операций                   |

В упакованном приложении `.env` читается из `%APPDATA%\VLR Professor\` (а не из каталога установки).

## Лицензия

[MIT](./LICENSE)