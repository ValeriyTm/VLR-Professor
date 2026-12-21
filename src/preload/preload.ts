import { contextBridge, ipcRenderer } from 'electron';
import type { AppApi } from '../shared/types';

const api: AppApi = {
  ping: () => ipcRenderer.invoke('ping'),

  window: {
    minimize: () => ipcRenderer.invoke('window:minimize'),
    toggleMaximize: () => ipcRenderer.invoke('window:toggleMaximize'),
    close: () => ipcRenderer.invoke('window:close'),
    reload: () => ipcRenderer.invoke('window:reload'),
    toggleFullscreen: () => ipcRenderer.invoke('window:toggleFullscreen'),
    appInfo: () => ipcRenderer.invoke('app:info'),
    getPaths: () => ipcRenderer.invoke('app:getPaths'),
    openExternal: (url) => ipcRenderer.invoke('app:openExternal', url),
    onStateChange: (cb) => {
      const listener = (_e: unknown, state: unknown) => cb(state as never);
      ipcRenderer.on('window:state', listener);
      return () => ipcRenderer.removeListener('window:state', listener);
    },
  },

  db: {
    questions: {
      replaceAll: (rows) => ipcRenderer.invoke('db:questions:replaceAll', rows),
      list: (chapter, discipline) =>
        ipcRenderer.invoke('db:questions:list', chapter, discipline),
      chapters: (discipline) =>
        ipcRenderer.invoke('db:questions:chapters', discipline),
      disciplines: () => ipcRenderer.invoke('db:questions:disciplines'),
      update: (id, input) =>
        ipcRenderer.invoke('db:questions:update', id, input),
      delete: (id) => ipcRenderer.invoke('db:questions:delete', id),
      create: (input) => ipcRenderer.invoke('db:questions:create', input),
    },
    students: {
      add: (rows) => ipcRenderer.invoke('db:students:add', rows),
      list: () => ipcRenderer.invoke('db:students:list'),
      get: (id) => ipcRenderer.invoke('db:students:get', id),
      delete: (id) => ipcRenderer.invoke('db:students:delete', id),
      setPasswordHash: (id, hash) =>
        ipcRenderer.invoke('db:students:setPasswordHash', id, hash),
      update: (id, input) =>
        ipcRenderer.invoke('db:students:update', id, input),
      create: (input) => ipcRenderer.invoke('db:students:create', input),
      groups: () => ipcRenderer.invoke('db:students:groups'),
    },
    settings: {
      getExam: () => ipcRenderer.invoke('db:settings:getExam'),
      setExam: (input) => ipcRenderer.invoke('db:settings:setExam', input),
      getThresholds: () => ipcRenderer.invoke('db:settings:getThresholds'),
      setThresholds: (input) =>
        ipcRenderer.invoke('db:settings:setThresholds', input),
      getUniversityName: () =>
        ipcRenderer.invoke('db:settings:getUniversityName'),
      setUniversityName: (name) =>
        ipcRenderer.invoke('db:settings:setUniversityName', name),
      getLanguage: () => ipcRenderer.invoke('db:settings:getLanguage'),
      setLanguage: (lang) =>
        ipcRenderer.invoke('db:settings:setLanguage', lang),
    },
    results: {
      add: (input) => ipcRenderer.invoke('db:results:add', input),
      listByStudent: (studentId) =>
        ipcRenderer.invoke('db:results:listByStudent', studentId),
      listAll: () => ipcRenderer.invoke('db:results:listAll'),
      exportXlsx: (path) => ipcRenderer.invoke('results:exportXlsx', path),
      importXlsx: (path) => ipcRenderer.invoke('results:importXlsx', path),
    },
  },

  files: {
    pickXlsx: () => ipcRenderer.invoke('files:pickXlsx'),
    pickDirectory: () => ipcRenderer.invoke('files:pickDirectory'),
    pickImage: () => ipcRenderer.invoke('files:pickImage'),
    saveXlsx: (defaultName) =>
      ipcRenderer.invoke('files:saveXlsx', defaultName),
  },

  questions: {
    importFile: (path, mode, sourceImagesDir) =>
      ipcRenderer.invoke('questions:importFile', path, mode, sourceImagesDir),
    downloadTemplate: (path) =>
      ipcRenderer.invoke('questions:downloadTemplate', path),
    exportXlsx: (path, chapter, discipline) =>
      ipcRenderer.invoke('questions:exportXlsx', path, chapter, discipline),
  },

  students: {
    importFile: (path) => ipcRenderer.invoke('students:importFile', path),
    downloadTemplate: (path) =>
      ipcRenderer.invoke('students:downloadTemplate', path),
    exportXlsx: (path, group) =>
      ipcRenderer.invoke('students:exportXlsx', path, group),
  },

  auth: {
    verifyTeacherPassword: (input) =>
      ipcRenderer.invoke('auth:verifyTeacherPassword', input),
    teacherPasswordState: () => ipcRenderer.invoke('auth:teacherPasswordState'),
    setInitialTeacherPassword: (input) =>
      ipcRenderer.invoke('auth:setInitialTeacherPassword', input),
    changeTeacherPassword: (input) =>
      ipcRenderer.invoke('auth:changeTeacherPassword', input),
    setStudentPassword: (studentId, password) =>
      ipcRenderer.invoke('auth:setStudentPassword', { studentId, password }),
    verifyStudentPassword: (studentId, password) =>
      ipcRenderer.invoke('auth:verifyStudentPassword', { studentId, password }),
    resetStudentPassword: (studentId) =>
      ipcRenderer.invoke('auth:resetStudentPassword', studentId),
  },

  exam: {
    create: (studentId, discipline) =>
      ipcRenderer.invoke('exam:create', { studentId, discipline }),
    createPractice: (discipline, chapter) =>
      ipcRenderer.invoke('exam:createPractice', { discipline, chapter }),
    finish: (input) => ipcRenderer.invoke('exam:finish', input),
    reportViolation: (input) =>
      ipcRenderer.invoke('exam:reportViolation', input),
    discard: (sessionId) => ipcRenderer.invoke('exam:discard', { sessionId }),
    onAntiCheatEvent: (cb) => {
      const listener = () => cb();
      ipcRenderer.on('exam:antiCheatEvent', listener);
      return () => ipcRenderer.removeListener('exam:antiCheatEvent', listener);
    },
  },
};

contextBridge.exposeInMainWorld('api', api);
