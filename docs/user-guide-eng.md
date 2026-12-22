# User Guide

## Purpose of the Application

**VLR Professor** is a desktop application designed for conducting student assessments on a Windows-based personal computer. An instructor can import a list of students and a question bank from Excel files (.xlsx). Students can then take tests on the same computer in two modes: "Practice" (for training, with no results recorded) and "Exam" (with a timer, where results are saved to the statistics).

The application operates entirely offline; no internet connection is required, and all data is stored locally on the computer.

## System Requirements

- **OS**: Windows 10 or Windows 11, 64-bit
- **Disk Space**: ~300 MB (installer + data)
- **Internet**: Not required for operation
- Windows 7/8 and 32-bit systems are **not supported**

## Installation

1. Open the releases page:
<https://github.com/ValeriyTm/VLR-Professor/releases>
2. Download the file named `VLR Professor-X.Y.Z Setup.exe`
(the most recent one is the current version).
3. Run the file and follow the installation wizard:
- Select an installation folder (a default location is suggested). 
- Optionally, choose to create a desktop shortcut. 
- If an older version is already installed on your computer, you can select the option **"Remove data from previous installation"** — this will delete the database, settings, and question images (by default, your data is preserved).
4. Once installed, you can launch the application from the Start menu, the Windows "Apps" list, or via the desktop shortcut.

**Uninstallation**: Go to "Settings → Apps → VLR Professor → Uninstall."
During uninstallation, you have the option to remove the application data as well.

**Application data** is stored in `%APPDATA%\VLR Professor\`
(containing the `vlr-professor.db` database and an `images\` directory for question images). To access this folder, press `Win+R`, enter `%APPDATA%\VLR Professor`, and press Enter.

## The Instructor's Path

### First Launch and Password

Upon the very first launch (if no password has been set previously), the **initial password setup** screen will appear: enter and confirm your password (3–20 characters). Immediately afterward, a dialog box will display a **generated master password** — please write it down; it is shown only once and cannot be changed. The master password serves as a backup method for accessing the instructor's dashboard (in addition to the password you created). ### Login

Click the **"Instructor"** button → enter your password → your dashboard will open.

### Dashboard Tabs

#### "Students"

- **List** — all students (sorted by surname). Clicking on a row number opens the edit view, where you can modify a student's full name and group, reset their password, or delete the student (requires confirmation; their exam results will be preserved in the statistics). Includes a filter by group. The **"Export to XLSX"** button allows you to download the list as an Excel file.
- **Upload Students** — import an .xlsx file containing the columns `Group, Surname, Name, Patronymic` (English headers—`Group, Surname, Name, Patronymic`—are also supported). Existing students will not be duplicated. Includes buttons to **"Download Template"** (a sample file to fill out) and **"Create Student Manually."**
- **Statistics** — a record of all exam attempts, including the subject, student, group, date, result ("passed," "failed," "left," or "cheated"), score, and the student's average score. Includes filters by surname, group, and subject. Features buttons for **"Import"** (merging external statistics data into the database; duplicates are discarded) and **"Export to XLSX"** (a full export for archiving or data migration).

#### "Question Bank"

- **Questions** — a table of all questions, featuring filters by subject and chapter, an "Export to XLSX" button, and editing capabilities. Clicking on a question number switches the row to edit mode (allowing you to modify all fields or delete the question—requires confirmation). You can also add questions manually using the **"Create Question Manually"** button. - **Upload Questions** — Import an `.xlsx` file with the following columns: `Discipline`, `Chapter`, `Question`, `A`, `B`, `C`, `D`, and `Correct Answer` (plus optional `Note` and `Image` columns). Before uploading, select a mode: **"Overwrite Bank"** or **"Append to Existing"** (new questions will be added, while duplicates will be filtered out). If images are specified in the file, you will be prompted to select the folder containing the image files (PNG, JPG, etc.).
- **Download Template** — An empty `.xlsx` file with the correct headers, ready for you to fill in.
- **Threshold** — The minimum percentage required to achieve a grade of 5, 4, or 3 (default values: 90/75/60). Any score below the threshold for a "3" will result in a grade of "2".

#### "Exam: Parameters"

- Number of questions per exam (5–30; default is 10).
- Exam time limit in minutes (10–60; default is 30).
- Number of questions for practice sessions (1–30; default is 10).

#### "Settings"

- **University Name** — Displayed on the start screen, above the role-selection buttons.
- **Interface Language** — Choose between "Russian" or "English." This can be switched without restarting the application; it defaults to the language used by your Windows system.

#### "Technical Information"

Includes paths to the database and image files (with instructions on how to access them using the `Win+R` shortcut), a brief guide on how to reinstall the software, and a link to the releases page.

### Changing the Instructor Password

You can change your primary password within the dashboard: enter your current password, then enter and confirm your new password. Note that the master password remains unchanged.

## Student Workflow

1. On the main screen, click **"Student"**.
2. Select the **group**, then choose the **student's surname** from the list.
3. If this is the student's first login (or if the password has been reset by the instructor), set a new password (3–20 characters, using Latin letters and digits). If a password has already been set, simply enter it.
4. This will open the personal dashboard, featuring buttons for **"Practice"** and **"Exam"**.

### Practice

- Select a subject and a chapter to begin the test.
- The number of questions will not exceed the limit set by the instructor (the default is 10).
- There is **no timer**, and results are not recorded—this is a training mode. At the end, a score is displayed based on the same grading thresholds used for the exam.

### Exam

- Select a subject to begin the exam preparation.
- If the subject contains fewer questions than the specified limit, a warning will appear with a "Continue anyway" button.
- Once confirmed, the application will switch to **full-screen mode** and start a **timer**; the exam will end automatically when the time runs out.
- You can navigate between questions using the numbered buttons, go back to previous questions, and change your answers. The **"Skip"** button leaves a question unanswered (unanswered questions are counted as incorrect). - **Anti-cheating measures**: Minimizing or closing the window, or losing focus, are considered violations. You will receive two warnings; upon the third violation, the exam will automatically end with the status "cheated." Exiting via the designated button (which requires confirmation) is recorded as "left the exam" and returns you to your personal dashboard.
- At the end, a results screen appears, showing the number of correct answers, your grade, and the status of the attempt. Results are saved to the instructor's statistics; you may retake the exam as many times as you wish, with each attempt recorded separately.

## Settings and Data

- **Interface Language**: Located under the "Settings" tab in the instructor's interface; 
selecting "Russian" or "English" applies the change immediately. Upon the first launch,
the language is determined based on your Windows system language.
- **Excel Files**: Both templates and exported files use headers in the
currently selected interface language. However, the import function accepts files
with headers in either language—meaning you can upload a file created in the
"other" language.
- **Data Location**: `%APPDATA%\VLR Professor\` — this folder contains the
database and question images. Deleting this folder will completely reset
the application (you will need to set the instructor password again).

## Finding Images for Questions

If an "Image" column (specifying a filename) is included when importing questions
from an XLSX file, the application will prompt you to select the folder containing
the images; the files will then be copied into the application's own data directory.
During a test, the image is displayed between the question number and the
question text.

## Need Help?

- Project page and release history:
<https://github.com/ValeriyTm/VLR-Professor>
- Issues (report a problem):
<https://github.com/ValeriyTm/VLR-Professor/issues>
- Technical information (data paths, reinstallation):
See the "Technical Information" tab in the instructor's interface.