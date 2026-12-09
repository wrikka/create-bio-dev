import { createFileRoute } from "@tanstack/solid-router";
import { For, onMount } from "solid-js";

const REPO = "https://github.com/wrikka/create-bio-dev";
const SITE = "https://create-bio-dev-demo.newkubise.workers.dev";

const FEATURES = [
  {
    icon: "i-mdi-flash",
    title: "One-line Vite config",
    body: "defineBioDevConfig() wires TanStack Solid-Start, Solid SSR, router code-splitting, and hydration fixes — consumers add only their routes.",
    accent: "text-emerald-400",
    chip: "bg-emerald-400/10",
    line: "from-emerald-400/60",
  },
  {
    icon: "i-mdi-palette-outline",
    title: "Shared UnoCSS theme",
    body: "Wind4 dark-class, MDI icons, typography preset, Wrikka token palette, and card/btn shortcuts injected automatically.",
    accent: "text-sky-400",
    chip: "bg-sky-400/10",
    line: "from-sky-400/60",
  },
  {
    icon: "i-mdi-shield-check-outline",
    title: "Hydration-safe by default",
    body: "node:async_hooks browser polyfill and optimizeDeps exclusions baked in — no FOUC, no broken hydration, no full reloads.",
    accent: "text-violet-400",
    chip: "bg-violet-400/10",
    line: "from-violet-400/60",
  },
  {
    icon: "i-mdi-cloud-outline",
    title: "Cloudflare-ready SSR",
    body: "Same stack that runs wrikka.com — Vite build outputs dist/client + dist/server for Workers deploys.",
    accent: "text-amber-400",
    chip: "bg-amber-400/10",
    line: "from-amber-400/60",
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

const STACK = [
  "TanStack Solid-Start",
  "SolidJS",
  "Vite 8",
  "UnoCSS",
  "TypeScript",
  "MDI Icons",
  "Cloudflare Workers",
  "Bun",
] as const;

const YOU_SHIP = ["src/routes/index.tsx", "src/routes/about.tsx", "vite.config.ts", "content/ (optional)"];
const PRESET_OWNS = [
  "vite.config.ts pipeline",
  "uno.config.ts + theme.css",
  "SSR + hydration fixes",
  "router code-splitting",
  "icon + typography presets",
];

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

const PAGE_CSS = `
@keyframes cbd-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes cbd-float { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(24px,-30px) scale(1.08); } }
@keyframes cbd-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes cbd-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
.cbd-anim { animation: cbd-fade-up .7s cubic-bezier(.22,1,.36,1) both; }
.cbd-reveal { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s cubic-bezier(.22,1,.36,1); }
.cbd-reveal.is-in { opacity: 1; transform: none; }
.cbd-orb { animation: cbd-float 14s ease-in-out infinite; }
.cbd-orb-2 { animation: cbd-float 18s ease-in-out infinite reverse; }
.cbd-marquee-track { animation: cbd-marquee 30s linear infinite; }
.cbd-shimmer { background-size: 200% 100%; animation: cbd-shimmer 3.2s linear infinite; }
@media (prefers-reduced-motion: reduce) {
  .cbd-anim, .cbd-orb, .cbd-orb-2, .cbd-marquee-track, .cbd-shimmer { animation: none !important; }
  .cbd-reveal { opacity: 1; transform: none; transition: none; }
}
`;

function CodeWindow(props: { children: string; class?: string }) {
  return (
    <div class={`overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40 ${props.class ?? ""}`}>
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

function Terminal(props: { children: string }) {
  return (
    <div class="overflow-hidden rounded-xl border border-border bg-[#0b0f0e] shadow-2xl shadow-black/40">
      <div class="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-2 font-mono text-[11px] text-white/40">zsh — my-site</span>
      </div>
      <pre class="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-emerald-100/90"><code>{props.children}</code></pre>
    </div>
  );
}

function LivePreview() {
  return (
    <div class="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40">
      <div class="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-3 flex-1 truncate rounded-md bg-muted px-3 py-1 font-mono text-[11px] text-muted-foreground">
          create-bio-dev-demo.newkubise.workers.dev
        </span>
        <span class="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
          <span class="i-mdi-circle text-[8px] animate-pulse" />
          live
        </span>
      </div>
      <iframe
        src={SITE}
        title="create-bio-dev live demo"
        loading="lazy"
        tabIndex={-1}
        class="pointer-events-none h-[400px] w-full border-0 bg-background"
      />
    </div>
  );
}

function Home() {
  let root: HTMLDivElement | undefined;

  onMount(() => {
    const els = root?.querySelectorAll(".cbd-reveal");
    if (!els?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
  });

  return (
    <main ref={root} class="relative min-h-dvh overflow-hidden bg-background text-foreground">
      <style>{PAGE_CSS}</style>

      {/* ambient */}
      <div
        aria-hidden="true"
        class="cbd-orb pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        class="cbd-orb-2 pointer-events-none absolute -left-40 top-64 h-[300px] w-[300px] rounded-full bg-sky-500/10 blur-[90px]"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[linear-gradient(hsl(var(--color-border)/0.22)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--color-border)/0.22)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]"
      />

      {/* nav */}
      <header class="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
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
          <a href={REPO} target="_blank" rel="noopener noreferrer" class="btn-ghost px-3 py-1.5">
            <span class="i-mdi-github" />
            Star
          </a>
        </nav>
      </header>

      {/* hero */}
      <section class="relative z-10 mx-auto max-w-4xl px-6 pb-16 pt-14 text-center">
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          class="cbd-anim mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary/15"
        >
          <span class="i-mdi-package-variant-closed" />
          v0.1.0 — site factory preset
          <span class="i-mdi-arrow-right text-xs" />
        </a>
        <h1 class="cbd-anim heading-1" style="animation-delay:80ms">
          Ship a <span class="bg-gradient-to-r from-primary via-emerald-300 to-primary bg-clip-text text-transparent">bio/dev site</span>{" "}
          in minutes
        </h1>
        <p class="cbd-anim mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground" style="animation-delay:160ms">
          TanStack Solid-Start + Vite + UnoCSS, pre-wired. Your workspace ships{" "}
          <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">src/routes/*.tsx</code>{" "}
          and a one-line{" "}
          <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">vite.config.ts</code>{" "}
          — the preset owns plugins, theme, shortcuts, and hydration fixes.
        </p>
        <div class="cbd-anim mt-9 flex flex-wrap items-center justify-center gap-3" style="animation-delay:240ms">
          <a
            href={`${REPO}#use`}
            class="btn-primary cbd-shimmer relative overflow-hidden border border-primary/60 px-6 py-2.5 text-primary-foreground"
          >
            <span class="i-mdi-rocket-launch-outline" />
            Get started
          </a>
          <a href={SITE} target="_blank" rel="noopener noreferrer" class="btn-secondary px-6 py-2.5">
            <span class="i-mdi-web" />
            Live demo
          </a>
        </div>

        <div class="cbd-anim mx-auto mt-14 grid max-w-3xl items-center gap-5 text-left sm:grid-cols-[1.2fr_1fr]" style="animation-delay:320ms">
          <CodeWindow>{`// vite.config.ts — that's the whole file
import { defineBioDevConfig } from "create-bio-dev/vite";

export default defineBioDevConfig({
  // plugins: [mdx()],   // extra Vite plugins go here
});`}</CodeWindow>
          <a href={SITE} target="_blank" rel="noopener noreferrer" class="block transition-transform hover:-translate-y-0.5" title="Open live demo">
            <LivePreview />
          </a>
        </div>

        <div class="cbd-anim mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4" style="animation-delay:400ms">
          {STATS.map((s) => (
            <div class="bg-surface px-4 py-5">
              <div class="text-xl font-semibold text-primary">{s.value}</div>
              <div class="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* marquee */}
      <section class="relative z-10 border-y border-border bg-surface/50 py-4">
        <div class="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div class="cbd-marquee-track flex w-max items-center gap-10 pr-10">
            <For each={[...STACK, ...STACK]}>
              {(name) => (
                <span class="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground/70">
                  <span class="i-mdi-circle-small text-primary" />
                  {name}
                </span>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* ownership split */}
      <section class="relative z-10 mx-auto max-w-5xl px-6 py-20">
        <div class="cbd-reveal mb-10 text-center">
          <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">the split</p>
          <h2 class="text-2xl font-medium tracking-tight text-foreground">You write routes. The preset owns everything else.</h2>
        </div>
        <div class="cbd-reveal grid gap-4 md:grid-cols-2">
          <div class="card border border-border bg-surface p-6">
            <p class="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <span class="i-mdi-pencil-outline text-primary" />
              your workspace
            </p>
            <ul class="space-y-2.5">
              <For each={YOU_SHIP}>
                {(f) => (
                  <li class="flex items-center gap-2.5 font-mono text-[13px] text-foreground">
                    <span class="i-mdi-file-document-outline text-muted-foreground" />
                    {f}
                  </li>
                )}
              </For>
            </ul>
          </div>
          <div class="card relative overflow-hidden border border-primary/25 bg-gradient-to-b from-primary/8 to-transparent p-6">
            <p class="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-primary">
              <span class="i-mdi-package-variant-closed" />
              preset owns
            </p>
            <ul class="space-y-2.5">
              <For each={PRESET_OWNS}>
                {(f) => (
                  <li class="flex items-center gap-2.5 text-[13px] text-muted-foreground">
                    <span class="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                      <span class="i-mdi-check text-[10px]" />
                    </span>
                    {f}
                  </li>
                )}
              </For>
            </ul>
          </div>
        </div>
      </section>

      {/* features */}
      <section class="relative z-10 mx-auto max-w-5xl px-6 pb-20">
        <div class="cbd-reveal mb-10 text-center">
          <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">what's inside</p>
          <h2 class="text-2xl font-medium tracking-tight text-foreground">Everything wired, nothing to configure</h2>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <div class={`cbd-reveal card group relative overflow-hidden border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl`} style={`transition-delay:${i * 60}ms`}>
              <div class={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${f.line} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
              <div class={`mb-4 grid h-10 w-10 place-items-center rounded-lg ${f.chip} ${f.accent} transition-transform duration-300 group-hover:scale-110`}>
                <span class={`${f.icon} text-xl`} />
              </div>
              <h3 class="text-sm font-medium text-foreground">{f.title}</h3>
              <p class="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* quickstart */}
      <section class="relative z-10 mx-auto max-w-5xl px-6 pb-20">
        <div class="grid items-start gap-8 lg:grid-cols-2">
          <div class="cbd-reveal">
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
          <div class="cbd-reveal">
            <Terminal>{`$ cp -r create-bio-dev/template my-site
$ cd my-site
$ bun add ../../opensource/create-bio-dev
$ bun install
$ bun run dev

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose`}</Terminal>
          </div>
        </div>
      </section>

      {/* exports */}
      <section class="relative z-10 mx-auto max-w-5xl px-6 pb-24">
        <div class="cbd-reveal mb-8 text-center">
          <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">api surface</p>
          <h2 class="text-2xl font-medium tracking-tight text-foreground">Three exports, zero ambiguity</h2>
        </div>
        <div class="cbd-reveal mx-auto max-w-3xl overflow-hidden rounded-xl border border-border">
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
      <footer class="relative z-10 border-t border-border">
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
