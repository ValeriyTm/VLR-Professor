import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { envFilePath, loadEnvFile } from './env';
import { registerIpcHandlers } from './ipc';
import { createDb } from './db/repo';
import { SessionStore } from './exam/sessions';

if (started) {
  app.quit();
}

const env = loadEnvFile(
  envFilePath({
    isPackaged: app.isPackaged,
    appPath: app.getAppPath(),
    userDataPath: app.getPath('userData'),
  }),
);
const db = createDb(path.join(app.getPath('userData'), 'vlr-professor.db'));
const examStore = new SessionStore(db);

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: '#000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  if (!app.isPackaged) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('close', (e) => {
    if (!examStore.hasActiveExam()) return;
    e.preventDefault();
    mainWindow.webContents.send('exam:antiCheatEvent');
  });
  mainWindow.on('minimize', () => {
    if (examStore.hasActiveExam()) {
      mainWindow.webContents.send('exam:antiCheatEvent');
    }
  });
};

const XLSX_FILTERS = [{ name: 'Excel', extensions: ['xlsx'] }];

app.whenReady().then(() => {
  registerIpcHandlers(ipcMain, {
    db,
    env,
    examStore,
    files: {
      pickXlsx: async () => {
        const r = await dialog.showOpenDialog({
          properties: ['openFile'],
          filters: XLSX_FILTERS,
        });
        return r.canceled ? null : (r.filePaths[0] ?? null);
      },
      saveXlsx: async (defaultName) => {
        const r = await dialog.showSaveDialog({
          defaultPath: defaultName,
          filters: XLSX_FILTERS,
        });
        return r.canceled ? null : (r.filePath ?? null);
      },
    },
  });
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
