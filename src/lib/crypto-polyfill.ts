/**
 * Minimal `globalThis.crypto` polyfill for Hermes.
 *
 * `@trigger.dev/react-hooks` (via `nanoid` / `@trigger.dev/core`) expects Web Crypto's
 * `getRandomValues` and `randomUUID` on `globalThis.crypto`, which Hermes doesn't define
 * by default without a native polyfill.
 */
if (typeof globalThis.crypto === "undefined") {
  (globalThis as unknown as { crypto: Record<string, unknown> }).crypto = {
    getRandomValues<T extends ArrayBufferView>(array: T): T {
      const bytes = new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
      for (let i = 0; i < bytes.length; i++) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
      return array;
    },
    randomUUID(): string {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    },
  };
}
