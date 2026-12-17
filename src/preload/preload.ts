import { contextBridge, ipcRenderer } from 'electron';
import type { AppApi } from '../shared/types';

const api: AppApi = {
  ping: () => ipcRenderer.invoke('ping'),
};

contextBridge.exposeInMainWorld('api', api);
