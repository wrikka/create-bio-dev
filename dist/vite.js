import { fileURLToPath } from "node:url";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import solid from "vite-plugin-solid";
import UnoCSS from "unocss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { bioUnoConfig } from "./uno.js";
const asyncHooksStub = fileURLToPath(new URL("../async-hooks-stub.js", import.meta.url));
/**
 * The whole Vite setup for a create-bio-dev site: TanStack Solid-Start +
 * Solid SSR + UnoCSS (shared theme) + tsconfig paths + the async_hooks
 * client polyfill + the optimizeDeps exclusions hydration needs.
 *
 * Consumer vite.config.ts is one call:
 *
 *   export default defineBioDevConfig({ plugins: [mdx()] })
 */
export function defineBioDevConfig(options = {}) {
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
