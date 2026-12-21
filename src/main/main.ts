import {
  app,
  BrowserWindow,
  ipcMain,
  dialog,
  protocol,
  net,
  shell,
} from 'electron';
import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import started from 'electron-squirrel-startup';
import { envFilePath, loadEnvFile } from './env';
import { registerIpcHandlers } from './ipc';
import { createDb } from './db/repo';
import { SessionStore } from './exam/sessions';
import { imagesDir, isSafeImageName } from './images';
import { currentLanguage } from './i18n';
import { mt } from '../shared/i18n-dicts';
import type { AppInfo } from '../shared/types';

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'vlr-img',
    privileges: { standard: true, secure: true, stream: true },
  },
]);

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
const appImagesDir = imagesDir(app.getPath('userData'));

let appInfo: AppInfo = {
  name: app.getName(),
  version: app.getVersion(),
  author: null,
};
try {
  const pkg = JSON.parse(
    readFileSync(path.join(app.getAppPath(), 'package.json'), 'utf8'),
  ) as { author?: { name?: string; email?: string } };
  if (pkg.author?.name) {
    appInfo = {
      ...appInfo,
      author: {
        name: pkg.author.name,
        email: pkg.author.email ?? '',
      },
    };
  }
} catch {
  // package.json недоступен — author останется null
}

let mainWindow: BrowserWindow | null = null;

const sendWindowState = () => {
  mainWindow?.webContents.send('window:state', {
    maximized: mainWindow.isMaximized(),
    fullscreen: mainWindow.isFullScreen(),
  });
};

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: '#000000',
    titleBarStyle: 'hidden',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });
  mainWindow = win;

  win.on('maximize', sendWindowState);
  win.on('unmaximize', sendWindowState);
  win.on('enter-full-screen', sendWindowState);
  win.on('leave-full-screen', sendWindowState);
  win.on('closed', () => {
    if (mainWindow === win) mainWindow = null;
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

  win.on('close', (e) => {
    if (!examStore.hasActiveExam()) return;
    e.preventDefault();
    win.webContents.send('exam:antiCheatEvent');
  });
  win.on('minimize', () => {
    if (examStore.hasActiveExam()) {
      win.webContents.send('exam:antiCheatEvent');
    }
  });
};

const XLSX_FILTERS = [{ name: 'Excel', extensions: ['xlsx'] }];
const IMAGE_EXTENSIONS = [
  'png',
  'jpg',
  'jpeg',
  'gif',
  'webp',
  'bmp',
  'svg',
  'avif',
];
const imageFilters = (lang: 'ru' | 'en') => [
  { name: mt(lang, 'dialog.imagesFilter'), extensions: IMAGE_EXTENSIONS },
];

app.whenReady().then(() => {
  // vlr-img://img/<имя файла> — отдаёт только файлы из каталога
  // изображений; имя проверяется как basename + whitelist расширений.
  protocol.handle('vlr-img', (req) => {
    try {
      const name = decodeURIComponent(
        new URL(req.url).pathname.replace(/^\/+/, ''),
      );
      if (!isSafeImageName(name)) {
        return new Response('Not found', { status: 404 });
      }
      const file = path.join(appImagesDir, name);
      if (!existsSync(file)) {
        return new Response('Not found', { status: 404 });
      }
      return net.fetch(pathToFileURL(file).toString());
    } catch {
      return new Response('Not found', { status: 404 });
    }
  });

  registerIpcHandlers(ipcMain, {
    db,
    env,
    examStore,
    appInfo,
    imagesDir: appImagesDir,
    paths: {
      userDataPath: app.getPath('userData'),
      dbPath: path.join(app.getPath('userData'), 'vlr-professor.db'),
      imagesPath: appImagesDir,
    },
    openExternal: (url) => void shell.openExternal(url),
    systemLocale: app.getLocale(),
    window: {
      minimize: () => mainWindow?.minimize(),
      maximize: () => mainWindow?.maximize(),
      unmaximize: () => mainWindow?.unmaximize(),
      isMaximized: () => mainWindow?.isMaximized() ?? false,
      close: () => mainWindow?.close(),
      setFullScreen: (f) => mainWindow?.setFullScreen(f),
      isFullScreen: () => mainWindow?.isFullScreen() ?? false,
      webContents: {
        reload: () => mainWindow?.webContents.reload(),
        send: (channel, ...args) =>
          mainWindow?.webContents.send(channel, ...args),
      },
    },
    files: {
      pickXlsx: async () => {
        const r = await dialog.showOpenDialog({
          properties: ['openFile'],
          filters: XLSX_FILTERS,
        });
        return r.canceled ? null : (r.filePaths[0] ?? null);
      },
      pickDirectory: async () => {
        const r = await dialog.showOpenDialog({
          properties: ['openDirectory'],
        });
        return r.canceled ? null : (r.filePaths[0] ?? null);
      },
      pickImage: async () => {
        const r = await dialog.showOpenDialog({
          properties: ['openFile'],
          filters: imageFilters(currentLanguage(db, app.getLocale())),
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
