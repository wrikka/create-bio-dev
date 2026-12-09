/**
 * Browser stub for `node:async_hooks`.
 * TanStack Start's `start-storage-context` imports `AsyncLocalStorage`
 * at the top level. On the client, Vite externalizes the Node module
 * which produces a non-constructable placeholder, breaking hydration.
 * This stub provides a minimal no-op implementation so the import
 * resolves cleanly in the browser bundle.
 * Compiled to dist/async-hooks-stub.js — the Vite preset resolves
 * node:async_hooks to it for client builds only.
 */

export class AsyncLocalStorage<T = unknown> {
  private store: T | undefined;

  getStore(): T | undefined {
    return this.store;
  }

  run<R>(store: T, callback: (...args: unknown[]) => R, ...args: unknown[]): R {
    const prev = this.store;
    this.store = store;
    try {
      return callback(...args);
    } finally {
      this.store = prev;
    }
  }

  enterWith(store: T): void {
    this.store = store;
  }

  disable(): void {
    this.store = undefined;
  }

  exit<R>(callback: (...args: unknown[]) => R, ...args: unknown[]): R {
    return callback(...args);
  }
}
