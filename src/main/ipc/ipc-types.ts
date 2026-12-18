export interface IpcMainLike {
  handle(
    channel: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    listener: (event: unknown, ...args: any[]) => unknown,
  ): void;
}
