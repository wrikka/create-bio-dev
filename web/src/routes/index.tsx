import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, For, type JSX, onMount, Show } from "solid-js";
import { REPO_META } from "../lib/repo-meta";

const REPO = "https://github.com/wrikka/create-bio-dev";
const SITE = "https://create-bio-dev-demo.newkubise.workers.dev";
const DEPLOY_CF = "https://deploy.workers.cloudflare.com/?url=https://github.com/wrikka/create-bio-dev";
const DEPLOY_VERCEL =
  "https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fwrikka%2Fcreate-bio-dev";

const REPO_URL = "https://github.com/wrikka/create-bio-dev";

const FEATURES = [
  {
    icon: "i-mdi-account-circle-outline",
    title: "Profile card",
    body: "Cover, avatar, bio, follower/repo stats, and Follow/Donate links — the identity block every bio site needs, already laid out.",
  },
  {
    icon: "i-mdi-filter-variant",
    title: "Filterable projects",
    body: "Category chips (Product / Tool / Lib) narrow the grid instantly — swap the labels and data in one array.",
  },
  {
    icon: "i-mdi-view-grid-outline",
    title: "Grid & list views",
    body: "Readers toggle between a card grid and a compact list — list rows surface latest commit + release tag per project.",
  },
  {
    icon: "i-mdi-github",
    title: "Live repo meta",
    body: "Stars, last push, latest commit message, and release tags pulled from the GitHub API at build time via scripts/repo-meta.ts.",
  },
  {
    icon: "i-mdi-weather-night",
    title: "Dark mode built in",
    body: "Class-based dark theme with a daypart accent — colors, tokens, and shortcuts live in theme.css, yours to restyle.",
  },
  {
    icon: "i-mdi-cloud-outline",
    title: "Edge SSR on Workers",
    body: "SSR + static assets deploy straight to Cloudflare Workers — wrangler.toml included, one command to production.",
  },
] as const;

const STACK = [
  "TanStack Solid-Start",
  "SolidJS",
  "Vite 8",
  "UnoCSS",
  "TypeScript",
  "Cloudflare Workers",
  "Bun",
] as const;

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

function timeAgo(iso: string) {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return "—";
  const s = (t - Date.now()) / 1000;
  const abs = Math.abs(s);
  if (abs < 3600) return rtf.format(Math.round(s / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(s / 3600), "hour");
  return rtf.format(Math.round(s / 86400), "day");
}

const VITE_CONFIG_TEXT = `// vite.config.ts
import { defineBioDevConfig } from "create-bio-dev/vite";

export default defineBioDevConfig({
  tanstack: {},             // TanStack Start overrides
  uno: {},                  // UnoCSS overrides
  port: undefined,          // dev server port
});`;

const VITE_PLUGINS_TEXT = `// vite.config.ts
import { defineConfig, mergeConfig } from "vite";
import { defineBioDevConfig } from "create-bio-dev/vite";
import mdx from "@mdx-js/rollup";

export default defineConfig(() =>
  mergeConfig(defineBioDevConfig(), {
    plugins: [
      mdx(),                    // content
      // @vitejs/plugin-pwa,   // offline support
      // vite-plugin-sitemap,  // seo
    ],
  }),
);`;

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

/* syntax-highlight atoms */
const K = (props: { children: JSX.Element }) => <span class="text-primary">{props.children}</span>;
const S = (props: { children: JSX.Element }) => <span class="text-amber-300">{props.children}</span>;
const C = (props: { children: JSX.Element }) => (
  <span class="text-emerald-100/40">{props.children}</span>
);
const P = (props: { children: JSX.Element }) => <span class="text-sky-300">{props.children}</span>;

function CopyBtn(props: { text: string }) {
  const [ok, setOk] = createSignal(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.text);
      setOk(true);
      setTimeout(() => setOk(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy code"
      class="grid h-6 w-6 place-items-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <span class={ok() ? "i-mdi-check text-sm text-primary" : "i-mdi-content-copy text-sm"} />
    </button>
  );
}

function CodeBlock(props: { label: string; text: string; children: JSX.Element }) {
  return (
    <div class="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40">
      <div class="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-2 font-mono text-[11px] text-muted-foreground">{props.label}</span>
        <span class="ml-auto">
          <CopyBtn text={props.text} />
        </span>
      </div>
      <pre class="overflow-x-auto bg-[#0b0f0e] p-5 font-mono text-[13px] leading-relaxed text-emerald-50/90">
        <code>{props.children}</code>
      </pre>
    </div>
  );
}

type Device = "desktop" | "tablet" | "mobile";

const DEVICE_W: Record<Device, number> = { desktop: 1280, tablet: 768, mobile: 390 };
const FRAME_H = 900;

const DEVICES: { id: Device; icon: string; label: string }[] = [
  { id: "desktop", icon: "i-mdi-monitor", label: "Desktop" },
  { id: "tablet", icon: "i-mdi-tablet", label: "Tablet" },
  { id: "mobile", icon: "i-mdi-cellphone", label: "Mobile" },
];

function LiveDemo() {
  const [device, setDevice] = createSignal<Device>("desktop");
  const [scale, setScale] = createSignal(1);
  let box: HTMLDivElement | undefined;

  const updateScale = () => {
    if (!box) return;
    // render at the device's real viewport width, scaled to fit the frame
    setScale(box.clientWidth / DEVICE_W[device()]);
  };

  const pick = (d: Device) => {
    setDevice(d);
    requestAnimationFrame(updateScale);
  };

  onMount(() => {
    const w = window.innerWidth;
    setDevice(w < 640 ? "mobile" : w < 1024 ? "tablet" : "desktop");
    const ro = new ResizeObserver(updateScale);
    if (box) ro.observe(box);
    updateScale();
  });

  return (
    <div
      ref={box}
      class="mx-auto w-full transition-[max-width] duration-300 ease-out"
      style={{ "max-width": device() === "desktop" ? "100%" : `${DEVICE_W[device()]}px` }}
    >
      <div class="overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl shadow-black/40 ring-1 ring-primary/10">
        <div class="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2">
          <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span class="ml-3 flex-1 truncate rounded-md bg-muted px-3 py-1 font-mono text-[11px] text-muted-foreground">
            create-bio-dev-demo.newkubise.workers.dev
          </span>
          <div class="flex items-center gap-0.5 rounded-lg border border-border bg-background/60 p-0.5">
            {DEVICES.map((d) => (
              <button
                type="button"
                aria-label={`${d.label} preview`}
                aria-pressed={device() === d.id}
                onClick={() => pick(d.id)}
                class={`grid h-6 w-7 place-items-center rounded-md transition-colors ${
                  device() === d.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span class={`${d.icon} text-sm`} />
              </button>
            ))}
          </div>
          <a
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open live demo"
            class="grid h-6 w-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
          >
            <span class="i-mdi-open-in-new text-sm" />
          </a>
        </div>
        <div class="relative" style={{ height: `${Math.round(FRAME_H * scale())}px` }}>
          <div
            class="absolute left-0 top-0 bg-background"
            style={{
              width: `${DEVICE_W[device()]}px`,
              height: `${FRAME_H}px`,
              transform: `scale(${scale()})`,
              "transform-origin": "top left",
            }}
          >
            <iframe
              src={SITE}
              title="create-bio-dev live demo"
              loading="lazy"
              tabIndex={-1}
              class="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfigTabs() {
  const [tab, setTab] = createSignal<"basic" | "plugins">("basic");
  const tabs = [
    { id: "basic" as const, label: "basic" },
    { id: "plugins" as const, label: "with plugins" },
  ];
  return (
    <div>
      <div class="mb-3 inline-flex gap-1 rounded-lg border border-border bg-muted/40 p-1">
        {tabs.map((t) => (
          <button
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab() === t.id}
            class={`rounded-md px-3 py-1 font-mono text-[11px] transition-colors ${
              tab() === t.id
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <Show
        when={tab() === "basic"}
        fallback={
          <CodeBlock label="vite.config.ts" text={VITE_PLUGINS_TEXT}>
            <>
              <K>import</K> <P>{"{ defineConfig, mergeConfig }"}</P> <K>from</K> <S>"vite"</S>
              <P>;</P>
              {"\n"}
              <K>import</K> <P>{"{ defineBioDevConfig }"}</P> <K>from</K> <S>"create-bio-dev/vite"</S>
              <P>;</P>
              {"\n"}
              <K>import</K> <P>mdx</P> <K>from</K> <S>"@mdx-js/rollup"</S>
              <P>;</P>
              {"\n\n"}
              <K>export default</K> <P>defineConfig</P>
              <P>(() =&gt;</P>
              {"\n  "}
              <P>mergeConfig</P>
              <P>(</P>
              <P>defineBioDevConfig</P>
              <P>(), {"{"}</P>
              {"\n    "}
              <S>"plugins"</S>
              <P>:</P> [
              {"\n      "}
              <P>mdx</P>
              <P>(),</P>
              {"\n      "}
              <C>{"// @vitejs/plugin-pwa,"}</C>
              {"\n      "}
              <C>{"// vite-plugin-sitemap,"}</C>
              {"\n    "}
              <P>],</P>
              {"\n  "}
              <P>{"}"}</P>
              <P>)</P>
              <P>,</P>
              {"\n"}
              <P>)</P>
              <P>;</P>
            </>
          </CodeBlock>
        }
      >
        <CodeBlock label="vite.config.ts" text={VITE_CONFIG_TEXT}>
          <>
            <K>import</K> <P>{"{ defineBioDevConfig }"}</P> <K>from</K> <S>"create-bio-dev/vite"</S>
            <P>;</P>
            {"\n\n"}
            <K>export default</K> <P>defineBioDevConfig</P>
            <P>({"{"}</P>
            {"\n  "}
            <S>"tanstack"</S>
            <P>:</P> {}<C>{"  // TanStack Start overrides"}</C>
            <P>,</P>
            {"\n  "}
            <S>"uno"</S>
            <P>:</P> {}<C>{"     // UnoCSS overrides"}</C>
            <P>,</P>
            {"\n  "}
            <S>"port"</S>
            <P>:</P> <K>undefined</K>
            <P>,</P>
            {"\n"}
            <P>{"}"}</P>
            <P>)</P>
            <P>;</P>
          </>
        </CodeBlock>
      </Show>
    </div>
  );
}

function VercelMark() {
  return (
    <svg viewBox="0 0 76 65" class="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
    </svg>
  );
}

function RepoMetaLine() {
  return (
    <Show when={REPO_META[REPO_URL]}>
      {(meta) => (
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary"
        >
          <span class="inline-flex items-center gap-1">
            <span class="i-mdi-star-outline" />
            {meta().stars}
          </span>
          <span class="inline-flex items-center gap-1">
            <span class="i-mdi-history" />
            pushed {timeAgo(meta().pushedAt)}
          </span>
          <Show when={meta().release}>
            {(r) => (
              <span class="inline-flex items-center gap-1 text-primary">
                <span class="i-mdi-tag-outline" />
                {r().tag}
              </span>
            )}
          </Show>
          <span class="max-w-56 truncate text-muted-foreground/60">↳ {meta().commit}</span>
        </a>
      )}
    </Show>
  );
}

function Home() {
  return (
    <main class="relative min-h-dvh overflow-x-clip bg-background text-foreground">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,var(--color-primary)/0.12,transparent)]"
      />

      {/* nav */}
      <header class="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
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
            <a href="#demo" class="btn-ghost px-3 py-1.5">Demo</a>
            <a href="#features" class="btn-ghost px-3 py-1.5">Features</a>
            <a href="#customize" class="btn-ghost px-3 py-1.5">Customize</a>
            <a href={REPO} target="_blank" rel="noopener noreferrer" class="btn-ghost px-3 py-1.5">
              <span class="i-mdi-github" />
              Star
            </a>
          </nav>
        </div>
      </header>

      {/* hero — split: pitch left, live site right */}
      <section id="demo" class="relative mx-auto grid max-w-6xl scroll-mt-6 items-center gap-12 px-6 pb-24 pt-14 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
        <div>
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] text-primary">
            <span class="relative flex h-1.5 w-1.5">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            v0.1.0 · site factory preset
          </div>
          <h1 class="heading-1">
            Ship a{" "}
            <span class="bg-gradient-to-r from-primary to-emerald-300 bg-clip-text text-transparent">
              bio/dev site
            </span>
            <br />
            in minutes
          </h1>
          <p class="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            TanStack Solid-Start + Vite + UnoCSS, pre-wired. You write{" "}
            <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-primary">src/routes/*.tsx</code>{" "}
            — the preset owns config, theme, shortcuts, and hydration fixes.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={DEPLOY_CF}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary px-6 py-2.5"
            >
              <span class="i-mdi-cloud-upload-outline" />
              Deploy to Cloudflare
            </a>
            <a
              href={DEPLOY_VERCEL}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary px-6 py-2.5"
            >
              <VercelMark />
              Deploy to Vercel
            </a>
            <a href={SITE} target="_blank" rel="noopener noreferrer" class="btn-ghost px-5 py-2.5">
              <span class="i-mdi-web" />
              Live demo
            </a>
            <a href={REPO} target="_blank" rel="noopener noreferrer" class="btn-ghost px-4 py-2.5" aria-label="GitHub repository">
              <span class="i-mdi-github text-base" />
            </a>
          </div>
          <div class="mt-8 max-w-md overflow-hidden rounded-lg border border-border bg-[#0b0f0e]">
            <pre class="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed text-emerald-100/80"><code>{
              <>
                <C>{"// vite.config.ts"}</C>
                {"\n"}
                <K>export default</K> <P>defineBioDevConfig</P>
                <P>()</P>
                <P>;</P>
              </>
            }</code></pre>
          </div>
          <RepoMetaLine />
        </div>

        <LiveDemo />
      </section>

      {/* stack strip */}
      <section class="border-y border-border bg-surface/40">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground/70">
          {STACK.map((s) => (
            <span class="flex items-center gap-2">
              <span class="h-1 w-1 rounded-full bg-primary/50" />
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* features */}
      <section id="features" class="scroll-mt-6">
        <div class="mx-auto max-w-6xl px-6 py-20">
          <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">features</p>
          <h2 class="max-w-lg text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            Everything wired, nothing to configure
          </h2>
          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div class="card group border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                <div class="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
                  <span class={`${f.icon} text-lg`} />
                </div>
                <h3 class="text-sm font-medium text-foreground">{f.title}</h3>
                <p class="mt-1 text-[13px] leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* customize */}
      <section id="customize" class="scroll-mt-6 border-t border-border bg-surface/40">
        <div class="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
          <div>
            <p class="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">customize</p>
            <h2 class="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              The preset is a starting point — everything is yours to change
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
              Routes, Vite plugins, theme tokens, dev port — override any layer without forking the
              preset. Upstream fixes keep flowing in.
            </p>
            <ul class="mt-6 space-y-2.5 text-sm text-muted-foreground">
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                <code class="font-mono text-[13px] text-foreground">src/routes/*.tsx</code> — your pages & layouts
              </li>
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                <code class="font-mono text-[13px] text-foreground">tanstack</code> /{" "}
                <code class="font-mono text-[13px] text-foreground">uno</code> — override sub-configs
              </li>
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                <code class="font-mono text-[13px] text-foreground">port</code> /{" "}
                <code class="font-mono text-[13px] text-foreground">host</code> — dev server
              </li>
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                <code class="font-mono text-[13px] text-foreground">plugins</code> — add via{" "}
                <code class="font-mono text-[13px] text-foreground">mergeConfig</code> in your own vite.config
              </li>
              <li class="flex items-center gap-2.5">
                <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <span class="i-mdi-check text-xs" />
                </span>
                <code class="font-mono text-[13px] text-foreground">theme.css</code> — colors, tokens, dark mode
              </li>
            </ul>
          </div>
          <ConfigTabs />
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
