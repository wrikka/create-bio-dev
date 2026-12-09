import { createFileRoute } from "@tanstack/solid-router";

const REPO = "https://github.com/wrikka/create-bio-dev";

const FEATURES = [
  {
    icon: "i-mdi-flash",
    title: "One-line Vite config",
    body: "defineBioDevConfig() wires TanStack Solid-Start, Solid SSR, router code-splitting, and hydration fixes — consumers add only their routes.",
  },
  {
    icon: "i-mdi-palette-outline",
    title: "Shared UnoCSS theme",
    body: "Wind4 dark-class, MDI icons, typography preset, Wrikka token palette, and card/btn shortcuts injected automatically.",
  },
  {
    icon: "i-mdi-shield-check-outline",
    title: "Hydration-safe by default",
    body: "node:async_hooks browser polyfill and optimizeDeps exclusions baked in — no FOUC, no broken hydration, no full reloads.",
  },
  {
    icon: "i-mdi-cloud-outline",
    title: "Cloudflare-ready SSR",
    body: "Same stack that runs wrikka.com — Vite build outputs dist/client + dist/server for Workers deploys.",
  },
] as const;

const EXPORTS = [
  { path: "create-bio-dev/vite", desc: "defineBioDevConfig({ plugins, tanstack, uno, port })" },
  { path: "create-bio-dev/uno", desc: "bioUnoConfig({ cwd }) — UnoCSS standalone" },
  { path: "create-bio-dev/theme.css", desc: "Token stylesheet — light/dark + daypart accent" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "create-bio-dev — site factory preset" },
      {
        name: "description",
        content:
          "Ship a bio/dev site with TanStack Solid-Start + Vite + UnoCSS — a workspace needs only src/routes/*.tsx and a one-line vite.config.ts.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main class="min-h-dvh bg-background text-foreground">
      {/* nav */}
      <header class="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <a href={REPO} target="_blank" rel="noopener noreferrer" class="font-mono text-sm text-muted-foreground transition-colors hover:text-primary">
          wrikka/create-bio-dev
        </a>
        <a href={`${REPO}#use`} class="btn-ghost text-xs">README</a>
      </header>

      {/* hero */}
      <section class="mx-auto max-w-5xl px-6 pb-16 pt-10 text-center">
        <p class="mb-4 font-mono text-xs uppercase tracking-widest text-primary">site factory preset</p>
        <h1 class="heading-1">Ship a bio/dev site in minutes</h1>
        <p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          TanStack Solid-Start + Vite + UnoCSS, pre-wired. Your workspace ships{" "}
          <code class="font-mono text-primary">src/routes/*.tsx</code> and a one-line{" "}
          <code class="font-mono text-primary">vite.config.ts</code> — the preset owns plugins,
          theme, shortcuts, and hydration fixes.
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={`${REPO}#use`} class="btn-primary">
            <span class="i-mdi-rocket-launch-outline" />
            Get started
          </a>
          <a href={REPO} target="_blank" rel="noopener noreferrer" class="btn-secondary">
            <span class="i-mdi-github" />
            GitHub
          </a>
        </div>
      </section>

      {/* features */}
      <section class="mx-auto max-w-5xl px-6 pb-16">
        <div class="grid gap-px border border-border bg-background sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div class="bg-surface p-6">
              <span class={`${f.icon} mb-3 block text-2xl text-primary`} />
              <h2 class="text-sm font-medium text-foreground">{f.title}</h2>
              <p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* quickstart */}
      <section class="mx-auto max-w-5xl px-6 pb-16">
        <h2 class="mb-4 text-lg font-medium text-foreground">Quickstart</h2>
        <pre class="overflow-x-auto border border-border bg-surface p-5 font-mono text-xs leading-relaxed text-foreground"><code>{`cp -r create-bio-dev/template my-site
cd my-site
bun add ../../opensource/create-bio-dev
bun install
bun run dev`}</code></pre>
        <p class="mt-3 text-xs text-muted-foreground">
          <code class="font-mono text-primary">vite.config.ts</code> is already wired — add extra
          Vite plugins via the <code class="font-mono text-primary">plugins</code> array, never edit
          generated config.
        </p>
      </section>

      {/* exports */}
      <section class="mx-auto max-w-5xl px-6 pb-20">
        <h2 class="mb-4 text-lg font-medium text-foreground">Exports</h2>
        <div class="border border-border">
          {EXPORTS.map((e, i) => (
            <div class={`flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 ${i > 0 ? "border-t border-border" : ""}`}>
              <code class="w-56 shrink-0 font-mono text-xs text-primary">{e.path}</code>
              <span class="text-xs text-muted-foreground">{e.desc}</span>
            </div>
          ))}
        </div>
        <p class="mt-6 text-center text-xs text-muted-foreground">
          Extracted from <span class="text-foreground">wrikka-com</span> — the stack that runs{" "}
          <a href="https://wrikka.com" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">wrikka.com</a>.
        </p>
      </section>
    </main>
  );
}
