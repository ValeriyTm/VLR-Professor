export interface IpcMainLike {
  handle(
    channel: string,
    listener: (...args: unknown[]) => unknown,
  ): void;
}

export function registerIpcHandlers(ipc: IpcMainLike): void {
  ipc.handle('ping', () => 'pong');
}
