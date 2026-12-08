import { globSync } from "node:fs";
import { defineConfig, presetIcons, presetTypography, presetWind4, transformerDirectives, transformerVariantGroup } from "unocss";
/**
 * Shared UnoCSS config for create-bio-dev sites — Wind4 dark-class theming,
 * MDI icons, typography, the Wrikka token palette, and the card/btn shortcuts.
 * Consumers never write uno.config.ts; the Vite preset injects this.
 */
export function bioUnoConfig(options = {}) {
    const cwd = options.cwd ?? process.cwd();
    const iconPaths = globSync("./src/**/*.{tsx,ts}", { cwd });
    return defineConfig({
        presets: [
            presetWind4({ dark: "class" }),
            presetIcons({
                scale: 1.2,
                extraProperties: { display: "inline-block", "vertical-align": "middle" },
            }),
            presetTypography(),
        ],
        transformers: [transformerDirectives(), transformerVariantGroup()],
        theme: {
            fontFamily: {
                sans: '"Noto Sans Thai", system-ui, -apple-system, sans-serif',
                mono: '"JetBrains Mono", "Fira Code", ui-monospace, monospace',
            },
            maxWidth: { content: "87.5rem" },
            minHeight: { auth: "70vh", error: "50vh" },
            maxHeight: { "screen-60": "60vh" },
            fontSize: { "2xs": ["0.6875rem", "0.875rem"] },
            zIndex: { toast: "100" },
            gridTemplateColumns: { sidebar: "20rem 1fr" },
            colors: {
                primary: {
                    DEFAULT: "hsl(var(--color-primary))",
                    hover: "hsl(var(--color-primary-hover))",
                    active: "hsl(var(--color-primary-active))",
                    foreground: "hsl(var(--color-primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--color-secondary))",
                    hover: "hsl(var(--color-secondary-hover))",
                    active: "hsl(var(--color-secondary-active))",
                    foreground: "hsl(var(--color-secondary-foreground))",
                },
                success: {
                    DEFAULT: "hsl(var(--color-success))",
                    foreground: "hsl(var(--color-success-foreground))",
                },
                warning: {
                    DEFAULT: "hsl(var(--color-warning))",
                    foreground: "hsl(var(--color-warning-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--color-destructive))",
                    hover: "hsl(var(--color-destructive-hover))",
                    active: "hsl(var(--color-destructive-active))",
                    foreground: "hsl(var(--color-destructive-foreground))",
                },
                background: "hsl(var(--color-background))",
                foreground: "hsl(var(--color-foreground))",
                surface: {
                    DEFAULT: "hsl(var(--color-surface))",
                    elevated: "hsl(var(--color-surface-elevated))",
                    foreground: "hsl(var(--color-surface-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--color-muted))",
                    foreground: "hsl(var(--color-muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--color-accent))",
                    hover: "hsl(var(--color-accent-hover))",
                    active: "hsl(var(--color-accent-active))",
                    foreground: "hsl(var(--color-accent-foreground))",
                },
                border: {
                    DEFAULT: "hsl(var(--color-border))",
                    hover: "hsl(var(--color-border-hover))",
                },
                focus: "hsl(var(--color-focus))",
                overlay: "hsl(var(--color-overlay))",
                skeleton: {
                    DEFAULT: "hsl(var(--color-skeleton))",
                    shine: "hsl(var(--color-skeleton-shine))",
                },
            },
            animation: {
                keyframes: {
                    flow: "{0%{left:4px;opacity:0}8%{opacity:1}92%{opacity:1}100%{left:calc(100% - 14px);opacity:0}}",
                },
                durations: { flow: "2.4s" },
                timingFns: { flow: "linear" },
                counts: { flow: "infinite" },
            },
        },
        shortcuts: {
            card: "rounded-xl",
            "card-elevated": "rounded-xl",
            "card-hoverable": "rounded-xl cursor-pointer transition-colors hover:text-primary focus-visible:outline-none",
            "card-elevated-hoverable": "rounded-xl cursor-pointer transition-colors hover:text-primary focus-visible:outline-none",
            "card-compact": "rounded-xl",
            "input-base": "w-full rounded-lg border border-border bg-transparent px-3 py-2 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus/40",
            "btn-primary": "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover active:bg-primary-active disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40",
            "btn-primary-disabled": "inline-flex items-center justify-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm font-medium text-muted-foreground cursor-not-allowed",
            "btn-secondary": "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40",
            "btn-ghost": "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40",
            "btn-destructive": "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground transition-colors hover:bg-destructive-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40",
            "heading-1": "text-3xl font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl",
            sidebar: "sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto",
            "markdown-content": "max-w-none",
        },
        content: { filesystem: iconPaths },
    });
}
