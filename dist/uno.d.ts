export interface BioUnoOptions {
    /** Directory scanned for icon class usage — defaults to process.cwd(). */
    cwd?: string;
}
/**
 * Shared UnoCSS config for create-bio-dev sites — Wind4 dark-class theming,
 * MDI icons, typography, the Wrikka token palette, and the card/btn shortcuts.
 * Consumers never write uno.config.ts; the Vite preset injects this.
 */
export declare function bioUnoConfig(options?: BioUnoOptions): import("unocss").UserConfig<object>;
