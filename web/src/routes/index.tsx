import { createFileRoute } from "@tanstack/solid-router";

const REPO = "https://github.com/wrikka/create-bio-dev";
const SITE = "https://create-bio-dev-demo.newkubise.workers.dev";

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

function CodeWindow(props: { children: string; label?: string }) {
  return (
    <div class="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40">
      <div class="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-2 font-mono text-[11px] text-muted-foreground">{props.label ?? "vite.config.ts"}</span>
      </div>
      <pre class="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed"><code>{props.children}</code></pre>
    </div>
  );
}

function Home() {
  return (
    <main class="min-h-dvh bg-background text-foreground">
      {/* nav */}
      <header class="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <span class="i-mdi-flash text-primary" />
          wrikka/create-bio-dev
        </a>
        <nav class="flex items-center gap-1 text-xs">
          <a href={REPO} target="_blank" rel="noopener noreferrer" class="btn-ghost px-3 py-1.5">
            <span class="i-mdi-github" />
            Star
          </a>
        </nav>
      </header>

      {/* hero */}
      <section class="mx-auto max-w-4xl px-6 pb-16 pt-14 text-center">
        <h1 class="heading-1">
          Ship a <span class="text-primary">bio/dev site</span> in minutes
        </h1>
        <p class="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          TanStack Solid-Start + Vite + UnoCSS, pre-wired. Your workspace ships{" "}
          <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">src/routes/*.tsx</code>{" "}
          and a one-line{" "}
          <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">vite.config.ts</code>{" "}
          — the preset owns plugins, theme, shortcuts, and hydration fixes.
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={`${REPO}#use`} class="btn-primary px-6 py-2.5">
            <span class="i-mdi-rocket-launch-outline" />
            Get started
          </a>
          <a href={SITE} target="_blank" rel="noopener noreferrer" class="btn-secondary px-6 py-2.5">
            <span class="i-mdi-web" />
            Live demo
          </a>
        </div>

        {/* config + live preview */}
        <div class="mx-auto mt-14 grid max-w-3xl items-start gap-5 text-left sm:grid-cols-[1.2fr_1fr]">
          <CodeWindow>{`// vite.config.ts — that's the whole file
import { defineBioDevConfig } from "create-bio-dev/vite";

export default defineBioDevConfig({
  // plugins: [mdx()],   // extra Vite plugins go here
});`}</CodeWindow>
          <a
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            class="block overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40 transition-transform hover:-translate-y-0.5"
            title="Open live demo"
          >
            <div class="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
              <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span class="ml-3 flex-1 truncate rounded-md bg-muted px-3 py-1 font-mono text-[11px] text-muted-foreground">
                create-bio-dev-demo.newkubise.workers.dev
              </span>
            </div>
            <iframe
              src={SITE}
              title="create-bio-dev live demo"
              loading="lazy"
              tabIndex={-1}
              class="pointer-events-none h-[360px] w-full border-0 bg-background"
            />
          </a>
        </div>
      </section>

      {/* features */}
      <section class="mx-auto max-w-5xl px-6 pb-20">
        <div class="grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div class="card border border-border bg-surface p-6">
              <div class="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <span class={`${f.icon} text-xl`} />
              </div>
              <h3 class="text-sm font-medium text-foreground">{f.title}</h3>
              <p class="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* quickstart + exports */}
      <section class="mx-auto max-w-5xl px-6 pb-24">
        <div class="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 class="text-2xl font-medium tracking-tight text-foreground">Three commands to a running site</h2>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
              Copy the template, add the preset, install — <code class="font-mono text-primary">bun run dev</code> and
              you're live. Only <code class="font-mono text-primary">src/routes/*.tsx</code> is yours; everything
              else is preset surface that upstream fixes flow into.
            </p>
            <div class="mt-6 overflow-hidden rounded-xl border border-border bg-[#0b0f0e]">
              <pre class="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-emerald-100/90"><code>{`$ cp -r create-bio-dev/template my-site
$ cd my-site
$ bun add ../../opensource/create-bio-dev
$ bun install
$ bun run dev

  ➜  Local:   http://localhost:3000/`}</code></pre>
            </div>
          </div>
          <div>
            <h2 class="text-2xl font-medium tracking-tight text-foreground">Three exports</h2>
            <div class="mt-6 overflow-hidden rounded-xl border border-border">
              {EXPORTS.map((e, i) => (
                <div
                  class={`px-5 py-4 transition-colors hover:bg-muted/30 ${i > 0 ? "border-t border-border" : ""}`}
                >
                  <code class="block font-mono text-xs text-primary">{e.path}</code>
                  <span class="mt-1 block text-xs text-muted-foreground">{e.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer class="border-t border-border">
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
