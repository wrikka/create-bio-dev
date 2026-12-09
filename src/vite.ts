import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { UserConfig } from "vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import solid from "vite-plugin-solid";
import UnoCSS from "unocss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { bioUnoConfig, type BioUnoOptions } from "./uno.js";

export interface BioDevConfigOptions {
  /** Pass-through options for @tanstack/solid-start's vite plugin. */
  tanstack?: Parameters<typeof tanstackStart>[0];
  /** UnoCSS cwd override — defaults to the consumer project root. */
  uno?: BioUnoOptions;
  port?: number;
  host?: boolean | string;
  /** SSR flag for vite-plugin-solid — default true (TanStack Start). */
  ssr?: boolean;
}

// Works both from src/ (dev, .ts) and dist/ (published, .js).
const stubJs = fileURLToPath(new URL("./async-hooks-stub.js", import.meta.url));
const asyncHooksStub = existsSync(stubJs)
  ? stubJs
  : fileURLToPath(new URL("./async-hooks-stub.ts", import.meta.url));

/**
 * The whole Vite setup for a create-bio-dev site: TanStack Solid-Start +
 * Solid SSR + UnoCSS (shared theme) + tsconfig paths + the async_hooks
 * client polyfill + the optimizeDeps exclusions hydration needs.
 *
 * Consumer vite.config.ts is one call:
 *
 *   export default defineBioDevConfig()
 */
export function defineBioDevConfig(options: BioDevConfigOptions = {}): UserConfig {
  return {
    plugins: [
      tanstackStart({
        router: {
          routeFileIgnorePattern: "\\.test\\.ts$",
          codeSplittingOptions: {
            defaultBehavior: [
              ["component"],
              ["pendingComponent"],
              ["errorComponent"],
              ["notFoundComponent"],
            ],
          },
        },
        prerender: { enabled: false },
        sitemap: { enabled: false },
        ...options.tanstack,
      }),
      solid({ ssr: options.ssr ?? true }),
      UnoCSS(bioUnoConfig(options.uno)),
      tsconfigPaths(),
      {
        name: "bio-dev-async-hooks-polyfill",
        enforce: "pre",
        resolveId(source, _importer, opts) {
          if (source === "node:async_hooks" && !opts?.ssr) {
            return asyncHooksStub;
          }
          return null;
        },
      },
    ],
    optimizeDeps: {
      exclude: [
        "@tanstack/solid-start-client",
        "@tanstack/solid-start",
        "@tanstack/start-client-core",
      ],
    },
    server: {
      port: options.port ?? 5173,
      host: options.host ?? true,
    },
    environments: {
      client: {
        build: {
          rollupOptions: {
            output: {
              // Split large vendor libraries into separate cacheable chunks.
              // Client-only: applying this to the SSR bundle creates a
              // circular chunk↔entry import of rolldown runtime helpers
              // (__exportAll), which crashes worker startup validation.
              manualChunks(id: string) {
                if (id.includes("node_modules")) {
                  if (id.includes("solid-js") || id.includes("@tanstack")) {
                    return "vendor-solid";
                  }
                }
              },
            },
          },
        },
      },
    },
    build: {
      target: "es2022",
      cssCodeSplit: true,
      modulePreload: { polyfill: true },
    },
  };
}
