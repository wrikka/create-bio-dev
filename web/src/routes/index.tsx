import { createFileRoute } from "@tanstack/solid-router";

const REPO = "https://github.com/wrikka/create-bio-dev";
const SITE = "https://create-bio-dev.newkubise.workers.dev";

const FEATURES = [
  {
    icon: "i-mdi-flash",
    title: "One-line Vite config",
    body: "defineBioDevConfig() wires TanStack Solid-Start, Solid SSR, router code-splitting, and hydration fixes — consumers add only their routes.",
    accent: "from-primary/20",
  },
  {
    icon: "i-mdi-palette-outline",
    title: "Shared UnoCSS theme",
    body: "Wind4 dark-class, MDI icons, typography preset, Wrikka token palette, and card/btn shortcuts injected automatically.",
    accent: "from-primary/20",
  },
  {
    icon: "i-mdi-shield-check-outline",
    title: "Hydration-safe by default",
    body: "node:async_hooks browser polyfill and optimizeDeps exclusions baked in — no FOUC, no broken hydration, no full reloads.",
    accent: "from-primary/20",
  },
  {
    icon: "i-mdi-cloud-outline",
    title: "Cloudflare-ready SSR",
    body: "Same stack that runs wrikka.com — Vite build outputs dist/client + dist/server for Workers deploys.",
    accent: "from-primary/20",
  },
] as const;

const EXPORTS = [
  { path: "create-bio-dev/vite", desc: "defineBioDevConfig({ plugins, tanstack, uno, port })" },
  { path: "create-bio-dev/uno", desc: "bioUnoConfig({ cwd }) — UnoCSS standalone" },
  { path: "create-bio-dev/theme.css", desc: "Token stylesheet — light/dark + daypart accent" },
] as const;

const STATS = [
  { value: "1", label: "line of config" },
  { value: "4", label: "package exports" },
  { value: "0", label: "files to wire" },
  { value: "SSR", label: "Cloudflare-ready" },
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

function CodeWindow(props: { children: string }) {
  return (
    <div class="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40">
      <div class="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-2 font-mono text-[11px] text-muted-foreground">vite.config.ts</span>
      </div>
      <pre class="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed"><code>{props.children}</code></pre>
    </div>
  );
}

function Home() {
  return (
    <main class="relative min-h-dvh overflow-hidden bg-background text-foreground">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,hsl(var(--color-primary)/0.16),transparent)]"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[linear-gradient(hsl(var(--color-border)/0.25)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--color-border)/0.25)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />

      {/* nav */}
      <header class="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <span class="grid h-6 w-6 place-items-center rounded-md bg-primary/15 text-primary">
            <span class="i-mdi-flash text-sm" />
          </span>
          wrikka/create-bio-dev
        </a>
        <nav class="flex items-center gap-1 text-xs">
          <a href={`${REPO}#use`} class="btn-ghost px-3 py-1.5">README</a>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            class="btn-ghost px-3 py-1.5"
          >
            <span class="i-mdi-github" />
            Star
          </a>
        </nav>
      </header>

      {/* hero */}
      <section class="relative mx-auto max-w-4xl px-6 pb-20 pt-14 text-center">
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary/15"
        >
          <span class="i-mdi-package-variant-closed" />
          v0.1.0 — site factory preset
          <span class="i-mdi-arrow-right text-xs" />
        </a>
        <h1 class="heading-1">
          Ship a <span class="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">bio/dev site</span>{" "}
          in minutes
        </h1>
        <p class="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          TanStack Solid-Start + Vite + UnoCSS, pre-wired. Your workspace ships{" "}
          <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">src/routes/*.tsx</code>{" "}
          and a one-line{" "}
          <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">vite.config.ts</code>{" "}
          — the preset owns plugins, theme, shortcuts, and hydration fixes.
        </p>
        <div class="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href={`${REPO}#use`} class="btn-primary px-6 py-2.5">
            <span class="i-mdi-rocket-launch-outline" />
            Get started
          </a>
          <a href={SITE} target="_blank" rel="noopener noreferrer" class="btn-secondary px-6 py-2.5">
            <span class="i-mdi-web" />
            Live demo
          </a>
        </div>

        {/* config preview */}
        <div class="mx-auto mt-14 max-w-2xl text-left">
          <CodeWindow>{`// vite.config.ts — that's the whole file
import { defineBioDevConfig } from "create-bio-dev/vite";

export default defineBioDevConfig({
  // plugins: [mdx()],   // extra Vite plugins go here
});`}</CodeWindow>
        </div>

        {/* stats */}
        <div class="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
          {STATS.map((s) => (
            <div class="bg-surface px-4 py-5">
              <div class="text-xl font-semibold text-primary">{s.value}</div>
              <div class="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* features */}
      <section class="relative mx-auto max-w-5xl px-6 pb-20">
        <div class="mb-10 text-center">
          <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">what's inside</p>
          <h2 class="text-2xl font-medium tracking-tight text-foreground">Everything wired, nothing to configure</h2>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div class="card group relative overflow-hidden border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
              <div class={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${f.accent} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
              <div class="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                <span class={`${f.icon} text-xl`} />
              </div>
              <h3 class="text-sm font-medium text-foreground">{f.title}</h3>
              <p class="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* quickstart */}
      <section class="relative mx-auto max-w-5xl px-6 pb-20">
        <div class="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">quickstart</p>
            <h2 class="text-2xl font-medium tracking-tight text-foreground">Three commands to a running site</h2>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
              Copy the template, add the preset, install — <code class="font-mono text-primary">bun run dev</code> and
              you're live. Only <code class="font-mono text-primary">src/routes/*.tsx</code> is yours; everything
              else is preset surface that upstream fixes flow into.
            </p>
            <ul class="mt-5 space-y-2.5 text-sm text-muted-foreground">
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                Routes use <code class="font-mono text-[13px] text-foreground">createFileRoute</code>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                Extra Vite plugins via the <code class="font-mono text-[13px] text-foreground">plugins</code> array
              </li>
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                Deploy to Cloudflare Workers unchanged
              </li>
            </ul>
          </div>
          <CodeWindow>{`cp -r create-bio-dev/template my-site
cd my-site
bun add ../../opensource/create-bio-dev
bun install
bun run dev`}</CodeWindow>
        </div>
      </section>

      {/* exports */}
      <section class="relative mx-auto max-w-5xl px-6 pb-24">
        <div class="mb-8 text-center">
          <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">api surface</p>
          <h2 class="text-2xl font-medium tracking-tight text-foreground">Three exports, zero ambiguity</h2>
        </div>
        <div class="mx-auto max-w-3xl overflow-hidden rounded-xl border border-border">
          {EXPORTS.map((e, i) => (
            <div
              class={`flex flex-col gap-1.5 px-5 py-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:gap-6 ${i > 0 ? "border-t border-border" : ""}`}
            >
              <code class="w-52 shrink-0 font-mono text-xs text-primary">{e.path}</code>
              <span class="text-xs text-muted-foreground">{e.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* footer */}
      <footer class="relative border-t border-border">
        <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-xs text-muted-foreground">
          <p>
            Extracted from <span class="text-foreground">wrikka-com</span> — the stack that runs{" "}
            <a href="https://wrikka.com" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">wrikka.com</a>.
          </p>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-primary transition-colors hover:underline"
          >
            <span class="i-mdi-github" />
            wrikka/create-bio-dev
          </a>
        </div>
      </footer>
    </main>
  );
}
