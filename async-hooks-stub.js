// Browser stub for node:async_hooks — TanStack Start's start-storage-context
// imports AsyncLocalStorage. On the server the real Node builtin must be used;
// on the client Vite externalizes builtins to a stub that lacks a constructable
// AsyncLocalStorage, breaking hydration. The Vite preset resolves
// node:async_hooks to this file for client builds only.
export class AsyncLocalStorage {
  constructor(_initial) {
    this.store = undefined;
  }

  getStore() {
    return this.store;
  }

  run(store, callback) {
    const prev = this.store;
    this.store = store;
    try {
      return callback();
    } finally {
      this.store = prev;
    }
  }

  enterWith(store) {
    this.store = store;
  }

  exit(callback) {
    return callback();
  }

  disable() {
    this.store = undefined;
  }
}
