import { describe, it, expect } from 'vitest';
import { registerIpcHandlers, type IpcMainLike } from '../main/ipc';

function createFakeIpc() {
  const handlers = new Map<string, (...args: unknown[]) => unknown>();
  const ipc: IpcMainLike = {
    handle(channel, listener) {
      handlers.set(channel, listener);
    },
  };
  return { ipc, handlers };
}

describe('registerIpcHandlers', () => {
  it('registers a ping handler that responds pong', async () => {
    const { ipc, handlers } = createFakeIpc();
    registerIpcHandlers(ipc);

    const ping = handlers.get('ping');
    expect(ping).toBeDefined();
    await expect(Promise.resolve(ping!())).resolves.toBe('pong');
  });
});
