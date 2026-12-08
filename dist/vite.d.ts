import type { PluginOption, UserConfig } from "vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import { type BioUnoOptions } from "./uno.js";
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
/**
 * The whole Vite setup for a create-bio-dev site: TanStack Solid-Start +
 * Solid SSR + UnoCSS (shared theme) + tsconfig paths + the async_hooks
 * client polyfill + the optimizeDeps exclusions hydration needs.
 *
 * Consumer vite.config.ts is one call:
 *
 *   export default defineBioDevConfig({ plugins: [mdx()] })
 */
export declare function defineBioDevConfig(options?: BioDevConfigOptions): UserConfig;
