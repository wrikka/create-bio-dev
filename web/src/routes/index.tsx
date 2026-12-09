import { createFileRoute } from "@tanstack/solid-router";
import type { JSX } from "solid-js";

const REPO = "https://github.com/wrikka/create-bio-dev";
const SITE = "https://create-bio-dev-demo.newkubise.workers.dev";

const FEATURES = [
  { icon: "i-mdi-flash", title: "One-line config", desc: "defineBioDevConfig() wires plugins, SSR, theme, and hydration fixes." },
  { icon: "i-mdi-palette-outline", title: "Shared theme", desc: "UnoCSS Wind4 + Wrikka tokens + shortcuts, injected automatically." },
  { icon: "i-mdi-shield-check-outline", title: "Hydration-safe", desc: "async_hooks polyfill baked in — no FOUC, no broken hydration." },
  { icon: "i-mdi-cloud-outline", title: "Workers-ready", desc: "dist/client + dist/server output, deploys to Cloudflare unchanged." },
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

function BrowserFrame(props: { url: string; children: JSX.Element }) {
  return (
    <div class="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40">
      <div class="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-3 flex-1 truncate rounded-md bg-muted px-3 py-1 font-mono text-[11px] text-muted-foreground">
          {props.url}
        </span>
      </div>
      {props.children}
    </div>
  );
}

function Home() {
  return (
    <main class="min-h-dvh bg-background text-foreground">
      {/* nav */}
      <header class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <span class="i-mdi-flash text-primary" />
          wrikka/create-bio-dev
        </a>
        <a href={REPO} target="_blank" rel="noopener noreferrer" class="btn-ghost px-3 py-1.5 text-xs">
          <span class="i-mdi-github" />
          Star
        </a>
      </header>

      {/* hero — split: pitch left, live site right */}
      <section class="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1fr_1.1fr] lg:pt-16">
        <div>
          <p class="mb-4 font-mono text-[11px] uppercase tracking-widest text-primary">site factory preset</p>
          <h1 class="heading-1">
            Ship a <span class="text-primary">bio/dev site</span>
            <br />
            in minutes
          </h1>
          <p class="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            TanStack Solid-Start + Vite + UnoCSS, pre-wired. You write{" "}
            <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">src/routes/*.tsx</code>{" "}
            — the preset owns plugins, theme, shortcuts, and hydration fixes.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a href={`${REPO}#use`} class="btn-primary px-6 py-2.5">
              <span class="i-mdi-rocket-launch-outline" />
              Get started
            </a>
            <a href={SITE} target="_blank" rel="noopener noreferrer" class="btn-secondary px-6 py-2.5">
              <span class="i-mdi-web" />
              Live demo
            </a>
          </div>
          <div class="mt-8 overflow-hidden rounded-lg border border-border bg-[#0b0f0e]">
            <pre class="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed text-emerald-100/80"><code>{`// vite.config.ts
export default defineBioDevConfig();`}</code></pre>
          </div>
        </div>

        <a
          href={SITE}
          target="_blank"
          rel="noopener noreferrer"
          class="block transition-transform hover:-translate-y-1"
          title="Open live demo"
        >
          <BrowserFrame url="create-bio-dev-demo.newkubise.workers.dev">
            <iframe
              src={SITE}
              title="create-bio-dev live demo"
              loading="lazy"
              tabIndex={-1}
              class="pointer-events-none h-[480px] w-full border-0 bg-background"
            />
          </BrowserFrame>
        </a>
      </section>

      {/* features — quiet spec row */}
      <section class="border-t border-border">
        <div class="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {FEATURES.map((f) => (
            <div class="px-6 py-8">
              <span class={`${f.icon} text-xl text-primary`} />
              <h3 class="mt-3 text-sm font-medium text-foreground">{f.title}</h3>
              <p class="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* quickstart + exports */}
      <section class="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <h2 class="text-2xl font-medium tracking-tight text-foreground">Three commands</h2>
          <div class="mt-6 overflow-hidden rounded-xl border border-border bg-[#0b0f0e]">
            <pre class="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-emerald-100/90"><code>{`$ cp -r create-bio-dev/template my-site
$ cd my-site
$ bun add ../../opensource/create-bio-dev
$ bun install && bun run dev

  ➜  Local:   http://localhost:3000/`}</code></pre>
          </div>
        </div>
        <div>
          <h2 class="text-2xl font-medium tracking-tight text-foreground">Exports</h2>
          <div class="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border">
            {EXPORTS.map((e) => (
              <div class="bg-surface px-5 py-4">
                <code class="block font-mono text-xs text-primary">{e.path}</code>
                <span class="mt-1 block text-xs text-muted-foreground">{e.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* footer */}
      <footer class="border-t border-border">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-xs text-muted-foreground">
          <p>
            Extracted from <span class="text-foreground">wrikka-com</span> — the stack behind{" "}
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
