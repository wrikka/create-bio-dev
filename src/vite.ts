import { fileURLToPath } from "node:url";
import type { PluginOption, UserConfig } from "vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import solid from "vite-plugin-solid";
import UnoCSS from "unocss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { bioUnoConfig, type BioUnoOptions } from "./uno.js";

export interface BioDevConfigOptions {
  /** Extra Vite plugins — appended after the preset's own plugins. */
  plugins?: PluginOption[];
  /** Pass-through options for @tanstack/solid-start's vite plugin. */
  tanstack?: Parameters<typeof tanstackStart>[0];
  /** UnoCSS cwd override — defaults to the consumer project root. */
  uno?: BioUnoOptions;
  port?: number;
  host?: boolean | string;
  /** SSR flag for vite-plugin-solid — default true (TanStack Start). */
  ssr?: boolean;
}

const asyncHooksStub = fileURLToPath(
  new URL("../async-hooks-stub.js", import.meta.url),
);

/**
 * The whole Vite setup for a create-bio-dev site: TanStack Solid-Start +
 * Solid SSR + UnoCSS (shared theme) + tsconfig paths + the async_hooks
 * client polyfill + the optimizeDeps exclusions hydration needs.
 *
 * Consumer vite.config.ts is one call:
 *
 *   export default defineBioDevConfig({ plugins: [mdx()] })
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
      ...(options.plugins ?? []),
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
    build: {
      target: "es2022",
      cssCodeSplit: true,
      modulePreload: { polyfill: true },
    },
  };
}
