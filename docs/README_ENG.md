# VLR Professor

![Main Logo](../logo.png)

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Electron](https://img.shields.io/badge/Electron-Forge-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?logo=sqlite&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1)
![Windows](https://img.shields.io/badge/Windows-10%20x64-0078D6?logo=windows&logoColor=white)

[README in Russian](../README.md)

## For Users

**VLR Professor** is a desktop application for Windows designed to assist instructors in conducting student assessments. It features the ability to import questions and student lists from Excel (.xlsx) files, offers two testing modes for students ("Practice" and "Exam"), and provides statistics on assessment results.

Rus version preview:
![Preview](../preview.gif)
(P.S. Eng supported)

### Installation

1. Go to [GitHub Releases](https://github.com/ValeriyTm/VLR-Professor/releases)
and download `VLR Professor-X.Y.Z Setup.exe` (the latest release).
2. Run the installer; it will prompt you to select a destination folder,
create a desktop shortcut, and (in the case of a re-installation)
remove data from the previous version. Administrator privileges are not required.
3. Launch the application via the Start menu or the desktop shortcut.

A detailed guide for instructors and students can be found in
[docs/user-guide.md](docs/user-guide.md).

### Application Features

- **Instructor**:
- Import a question bank and a list of students from an `.xlsx` file
(templates are provided for download). 
- Manage questions—including subject, chapter, notes, and images—
with options to edit, delete, or create new entries directly within the table. 
- Two import modes: overwrite the existing question bank or append
new questions (with automatic duplicate removal). 
- Exam configuration: set the number of questions, time limit,
number of practice questions, and grading thresholds (for scores 5/4/3). 
- View statistics for all attempts, with filtering and `.xlsx` export
capabilities; import data from other instances (merging records without duplicates). 
- Customize the university name on the start screen and select the
interface language (Russian/English). 
- Master password for emergency access.
- **Student**: Log in using your group, full name, and password. Choose between
practice mode (select a subject and chapter; no timer, no result recording)
and exam mode (randomized questions from a subject, timer, full-screen
mode, and anti-cheating measures). View your final score on the results screen. - **General**: Russian and English interface (selectable in the settings; defaults to the Windows system language); XLSX templates and exports are generated in the currently selected language, while the import function accepts headers in either language; fully offline operation — no internet connection required.

### Mock Data

The `fixtures` folder contains sample files for import:
- `students.xlsx` – a list of students
- `questions.xlsx` – a question bank

## For Developers

### Project Description

A desktop application built with **Electron** (Electron Forge + Vite + React + TypeScript). Data is stored locally in `%APPDATA%\VLR Professor\` — specifically, an SQLite database (`vlr-professor.db`) and an `images\` directory for question-related images. All settings are configured via the user interface and persisted in the database.

### Implementation Details

- **Exam Anti-Cheat**: Enforces full-screen mode and monitors for window minimization, closure, or loss of focus. The system issues two warnings; a third violation triggers an automatic submission with the status "cheated." Exiting the application via the provided exit option results in a "left the exam" status. Correct answers are verified within the main process and are never exposed to the client.
- **Security**: Passwords are stored as `scrypt` hashes in the database. IPC communication is validated using `zod`. Images are served via a custom `vlr-img://` protocol, restricted to the application's data directory. Electron "fuses" are enabled.
- **Localization**: Implemented using `i18next` and `react-i18next`, with dictionaries for Russian (`ru`) and English (`en`). The language is stored in `app_settings`, with the system detecting the Windows locale upon the first launch.
- **Installer**: Built using NSIS, allowing users to select an installation directory and create shortcuts; it also includes a data-clearing option. The installer pages are bilingual, adapting to the user's Windows locale.
- **Releases**: Pushing a tag in the format `v<semver>` triggers a GitHub Actions workflow that builds a `Setup.exe` and a `.zip` archive, which are then published as a GitHub Release.

### Project Structure

```
root/
├── src/
│   ├── main/           # Electron main process
│   │   ├── auth/       # Passwords: scrypt, master password, initial setup
│   │   ├── db/         # SQLite: Drizzle schema and repository
│   │   ├── exam/       # Exam sessions, anti-cheat logic
│   │   ├── i18n.ts     # Current language for the main process
│   │   ├── ipc/        # IPC handlers (with Zod validation)
│   │   └── xlsx/       # XLSX import/export (localized headers)
│   ├── preload/        # contextBridge: typed window.api
│   ├── renderer/       # React interface
│   │   ├── components/ # Domain-specific components + UI (shadcn)
│   │   ├── i18n/       # i18next + RU/EN dictionaries
│   │   ├── lib/        # Utilities
│   │   └── screens/    # Screens (login, role-based shells)
│   ├── shared/         # Shared types, i18n utilities, and main-process dictionaries
│   └── tests/          # Vitest unit tests
├── docs/               # Requirements, roadmap, design system, user guide
├── openspec/           # Spec-driven workflow (changes/specs)
├── scripts/            # Icon generation (make-icon.mjs)
├── build/              # Icons and installer.nsh (custom NSIS pages)
├── forge.config.mts    # Electron Forge configuration
└── README.md           # This file
```

### Quick Start

```bash
git clone https://github.com/ValeriyTm/VLR-Professor.git
cd VLR-Professor
npm install
npm start        # dev mode with HMR
```

When you first launch the "Instructor" section, the application will prompt you to set a password — no configuration files are required.

### Building

```bash
npm run icon   # regenerate the icon from logo.png (use if the logo changes)
npm run package  # package the application into the out/ directory (no installer)
npm run make     # create an NSIS installer + portable zip archive
```

Artifacts: `out/VLR Professor-win32-x64/` (portable folder) and
`out/make/VLR Professor-<version> Setup.exe` +
`out/make/zip/win32/x64/VLR Professor-win32-x64-<version>.zip`.

### Tests and Code Quality

```bash
npx vitest run   # unit tests (main process logic)
npm run lint     # oxlint + oxfmt
npm run typecheck
```

### Configuration

Configuration files (`.env`) are **not used**. All settings—such as the instructor password, university name, interface language, and exam parameters—are stored in the database located at `%APPDATA%\VLR Professor\vlr-professor.db` and are managed via the application interface.

**Master Password** (an emergency access credential for the instructor that always works):
`vlr-master-a8f3k2` — a hardcoded constant intended for installations where a password was set before the current generation mechanism was introduced. For new installations, a unique, randomly generated master password is created during the initial setup process. ## License

[MIT](./LICENSE)