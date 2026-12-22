# VLR Professor

![Main Logo](./logo.png)

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Electron](https://img.shields.io/badge/Electron-Forge-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?logo=sqlite&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1)
![Windows](https://img.shields.io/badge/Windows-10%20x64-0078D6?logo=windows&logoColor=white)

[README in English](docs/README_ENG.md)

## Для пользователей

**VLR Professor** — десктопное приложение для Windows, которое
помогает преподавателю проводить аттестацию студентов: загрузка
вопросов и списка студентов из Excel (.xlsx), тесты для студентов
(«Практика» и «Экзамен»), статистика результатов.

![Preview](./preview.gif)

### Установка

1. Откройте [GitHub Releases](https://github.com/ValeriyTm/VLR-Professor/releases)
   и скачайте `VLR Professor-X.Y.Z Setup.exe` (самый свежий релиз).
2. Запустите установщик — он предложит выбрать папку, создать
   ярлык на рабочем столе и (при повторной установке) удалить
   данные предыдущей версии. Права администратора не нужны.
3. Запустите приложение из меню «Пуск» или по ярлыку.

Подробное руководство для преподавателей и студентов —
в [docs/user-guide.md](docs/user-guide.md).

### Что умеет приложение

- **Преподаватель**:
  - загрузка банка вопросов и списка студентов из .xlsx
    (шаблоны для скачивания прилагаются);
  - вопросы с дисциплиной, главой, примечанием и изображением;
    редактирование, удаление и ручное создание прямо в таблице;
  - два режима импорта вопросов: перезапись банка или дозагрузка
    с отсечением дубликатов;
  - настройки экзамена: число вопросов, лимит времени, число
    вопросов практики, пороги оценок 5/4/3;
  - статистика всех попыток с фильтрами, экспортом в .xlsx и
    импортом чужих выгрузок (слияние без дубликатов);
  - имя университета на стартовом экране, выбор языка
    интерфейса (русский/английский);
  - мастер-пароль для аварийного входа.
- **Студент**: вход по группе и ФИО с паролем; практика (выбор
  дисциплины и главы, без таймера, без записи результата) и
  экзамен (случайные вопросы дисциплины, таймер, полноэкранный
  режим, антисписывание); экран результата с оценкой.
- **Общее**: русский и английский интерфейс (выбор в настройках,
  по умолчанию — по языку Windows); xlsx-шаблоны и экспорты на
  текущем языке, импорт принимает заголовки на обоих языках;
  полная офлайн-работа — интернет не нужен.

### Моковые данные

В папке `fixtures` находятся примеры файлов для импорта:
- `students.xlsx` - список студентов
- `questions.xlsx` - банк вопросов

## Для разработчиков

### Описание проекта

Десктопное приложение на **Electron** (Electron Forge + Vite +
React + TypeScript). Данные хранятся локально в
`%APPDATA%\VLR Professor\` — SQLite (`vlr-professor.db`), каталог
`images\` с изображениями вопросов. Все настройки задаются через интерфейс и живут
в БД.

### Особенности реализации

- **Anti-cheat на экзамене**: полноэкранный режим, перехват
  сворачивания/закрытия/потери фокуса; два предупреждения, при
  третьем — авто-завершение со статусом «списывал»; собственный
  выход — статус «покинул». Правильные ответы проверяются
  в main-процессе, клиенту не отдаются.
- **Безопасность**: пароли — scrypt-хэши в БД; IPC-валидация через
  zod; изображения отдаются по протоколу `vlr-img://` только из
  каталога данных; Electron fuses включены.
- **Локализация**: i18next + react-i18next, словари `ru`/`en`;
  язык в `app_settings`, детект локали Windows при первом запуске.
- **Установщик**: NSIS-мастер с выбором директории, ярлыком и
  очисткой данных; двуязычные страницы по локали Windows.
- **Релизы**: push тега `v<semver>` → GitHub Actions собирает
  Setup.exe и zip → GitHub Release.

### Структура проекта

```
root/
├── src/
│   ├── main/           # Electron main-процесс
│   │   ├── auth/       # Пароли: scrypt, мастер-пароль, первичная настройка
│   │   ├── db/         # SQLite: Drizzle-схема и репозиторий
│   │   ├── exam/       # Сессии экзаменов, anti-cheat логика
│   │   ├── i18n.ts     # Текущий язык для main-процесса
│   │   ├── ipc/        # IPC-обработчики (zod-валидация)
│   │   └── xlsx/       # Импорт/экспорт xlsx (локализованные заголовки)
│   ├── preload/        # contextBridge: типизированный window.api
│   ├── renderer/       # React-интерфейс
│   │   ├── components/ # Доменные компоненты + ui (shadcn)
│   │   ├── i18n/       # i18next + словари ru/en
│   │   ├── lib/        # Утилиты
│   │   └── screens/    # Экраны (login, shell'ы ролей)
│   ├── shared/         # Общие типы, i18n-утилиты и словари main-процесса
│   └── tests/          # Vitest unit-тесты
├── docs/               # Требования, roadmap, дизайн-система, user-guide
├── openspec/           # Spec-driven workflow (changes/specs)
├── scripts/            # Генерация иконки (make-icon.mjs)
├── build/              # Иконки и installer.nsh (кастомные страницы NSIS)
├── forge.config.mts    # Конфигурация Electron Forge
└── README.md           # Этот файл
```

### Быстрый старт

```bash
git clone https://github.com/ValeriyTm/VLR-Professor.git
cd VLR-Professor
npm install
npm start        # dev-режим с HMR
```

При первом запуске раздела «Преподаватель» приложение попросит
задать пароль — никаких файлов конфигурации не нужно.

### Сборка

```bash
npm run icon   # перегенерировать иконку из logo.png (при смене лого)
npm run package  # упакованное приложение в out/ (без установщика)
npm run make     # NSIS-установщик + zip portable
```

Артефакты: `out/VLR Professor-win32-x64/` (portable-папка) и
`out/make/VLR Professor-<version> Setup.exe` +
`out/make/zip/win32/x64/VLR Professor-win32-x64-<version>.zip`.

### Тесты и качество кода

```bash
npx vitest run   # unit-тесты (логика main-процесса)
npm run lint     # oxlint + oxfmt
npm run typecheck
```

### Конфигурация

Файлы конфигурации (`.env`) **не используются**: все настройки —
пароль преподавателя, имя университета, язык интерфейса,
параметры экзамена — хранятся в базе данных
`%APPDATA%\VLR Professor\vlr-professor.db` и управляются через
интерфейс приложения.

**Мастер-пароль** (аварийный вход преподавателя, работает всегда):
`vlr-master-a8f3k2` — встроенная константа для установок, где
пароль был задан до появления механизма генерации; на новых
установках дополнительно генерируется случайный мастер-пароль
при первичной настройке.

## Лицензия

[MIT](./LICENSE)
