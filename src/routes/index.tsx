import { createFileRoute } from "@tanstack/solid-router";
import { createMemo, createSignal, For, Show } from "solid-js";
import { REPO_META, type RepoMeta } from "~/lib/repo-meta";

/**
 * Demo — mirrors the wrikka.com GitHub-profile layout:
 * identity card left, filterable project grid/list right.
 */
const OG = "https://opengraph.githubassets.com/1";

type Kind = "product" | "tool" | "lib";

interface Link {
  title: string;
  description: string;
  href: string;
  repo: string;
  cover: string;
  kind: Kind;
  site?: string;
}

const PROFILE = {
  name: "newkub",
  handle: "@newkub",
  bio: "Building the Wrikka ecosystem — open-source tools, libraries, and products.",
  site: "https://wrikka.com",
  github: "https://github.com/newkub",
  avatar: "https://github.com/newkub.png",
  cover: `${OG}/newkub/wrikka-com`,
  donate: "https://github.com/sponsors/newkub",
  followers: 38,
  publicRepos: 43,
} as const;

const KIND_STYLE: Record<Kind, string> = {
  product: "bg-accent text-accent-foreground",
  tool: "bg-secondary/10 text-secondary",
  lib: "bg-muted text-muted-foreground",
};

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

function ReleaseTag(props: { meta?: RepoMeta }) {
  return (
    <Show when={props.meta?.release}>
      <p class="flex items-center gap-1 text-[10px] text-muted-foreground/60">
        <span class="i-mdi-tag-outline" />
        {props.meta?.release?.tag} · {timeAgo(props.meta?.release?.publishedAt ?? "")}
      </p>
    </Show>
  );
}

const LINKS: Link[] = [
  {
    title: "learn",
    description: "Course platform",
    kind: "product",
    href: "https://github.com/newkub/wrikka-com",
    repo: "https://github.com/newkub/wrikka-com",
    site: "https://wrikka.com",
    cover: `${OG}/newkub/wrikka-com`,
  },
  {
    title: "vite-devtools",
    description: "Vite devtools plugin",
    kind: "tool",
    href: "https://github.com/wrikka/vite-devtools",
    repo: "https://github.com/wrikka/vite-devtools",
    site: "https://opensource-wrikka-com.newkubise.workers.dev/wrikka-vite-devtools",
    cover: `${OG}/wrikka/vite-devtools`,
  },
  {
    title: "create-docs",
    description: "Docs site factory",
    kind: "tool",
    href: "https://github.com/wrikka/wrikka-docs",
    repo: "https://github.com/wrikka/wrikka-docs",
    cover: `${OG}/wrikka/wrikka-docs`,
  },
  {
    title: "create-cli",
    description: "CLI scaffolder",
    kind: "tool",
    href: "https://github.com/wrikka/packages/tree/main/apps/ts-tool-create-cli",
    repo: "https://github.com/wrikka/packages",
    cover: `${OG}/wrikka/packages`,
  },
  {
    title: "harness",
    description: "Agent skills & config store",
    kind: "tool",
    href: "https://github.com/wrikka/harness",
    repo: "https://github.com/wrikka/harness",
    site: "https://harness.newkubise.workers.dev",
    cover: `${OG}/wrikka/harness`,
  },
  {
    title: "ship-bot",
    description: "GitHub ship bots",
    kind: "tool",
    href: "https://github.com/wrikka/packages/tree/main/apps/ts-app-github-ship-bots",
    repo: "https://github.com/wrikka/packages",
    cover: `${OG}/wrikka/packages`,
  },
  {
    title: "fx",
    description: "Typed effect system",
    kind: "lib",
    href: "https://github.com/wrikka/fx",
    repo: "https://github.com/wrikka/fx",
    cover: `${OG}/wrikka/fx`,
  },
  {
    title: "agents-code",
    description: "AI agent SDK",
    kind: "lib",
    href: "https://github.com/wrikka/agents-sdk",
    repo: "https://github.com/wrikka/agents-sdk",
    cover: `${OG}/wrikka/agents-sdk`,
  },
  {
    title: "utils",
    description: "Shared utilities",
    kind: "lib",
    href: "https://github.com/wrikka/packages",
    repo: "https://github.com/wrikka/packages",
    cover: `${OG}/wrikka/packages`,
  },
  {
    title: "tui",
    description: "Terminal UI components",
    kind: "lib",
    href: "https://github.com/wrikka/packages",
    repo: "https://github.com/wrikka/packages",
    cover: `${OG}/wrikka/packages`,
  },
  {
    title: "cli",
    description: "CLI toolkit",
    kind: "lib",
    href: "https://github.com/wrikka/packages",
    repo: "https://github.com/wrikka/packages",
    cover: `${OG}/wrikka/packages`,
  },
  {
    title: "ui",
    description: "SolidJS design system",
    kind: "lib",
    href: "https://github.com/wrikka/ui",
    repo: "https://github.com/wrikka/ui",
    site: "https://solid-ui-wrikka-com.newkubise.workers.dev",
    cover: `${OG}/wrikka/ui`,
  },
  {
    title: "create-lint",
    description: "Lint setup skill",
    kind: "tool",
    href: "https://github.com/wrikka/harness/tree/main/skills/create-lint",
    repo: "https://github.com/wrikka/harness",
    cover: `${OG}/wrikka/harness`,
  },
  {
    title: "create-bio-dev",
    description: "Site factory preset",
    kind: "tool",
    href: "https://github.com/wrikka/create-bio-dev",
    repo: "https://github.com/wrikka/create-bio-dev",
    site: "https://create-bio-dev.newkubise.workers.dev",
    cover: `${OG}/wrikka/create-bio-dev`,
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "wrikka.com — built with create-bio-dev" },
      {
        name: "description",
        content: "Links to Wrikka projects and packages — live demo of the create-bio-dev preset",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://opengraph.githubassets.com" },
      { rel: "preconnect", href: "https://github.com" },
    ],
  }),
  component: Home,
});

function Home() {
  const [kind, setKind] = createSignal<Kind | "all">("all");
  const [view, setView] = createSignal<"grid" | "list">("grid");
  const counts = createMemo(() => {
    const c: Record<Kind, number> = { product: 0, tool: 0, lib: 0 };
    for (const l of LINKS) c[l.kind] += 1;
    return c;
  });
  const visible = createMemo(() =>
    kind() === "all" ? LINKS : LINKS.filter((l) => l.kind === kind()),
  );

  return (
    <main class="min-h-dvh bg-background">
      <a
        href="https://github.com/wrikka/create-bio-dev"
        target="_blank"
        rel="noopener noreferrer"
        class="mx-auto mt-4 flex w-fit items-center gap-1.5 rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
      >
        <span class="i-mdi-hammer-wrench" />
        Built with
        <span class="font-medium text-foreground">create-bio-dev</span>
        <span class="i-mdi-open-in-new text-xs" />
      </a>
      <div class="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row">
        {/* profile card — GitHub-profile style, sticks on desktop */}
        <aside class="w-full shrink-0 md:sticky md:top-6 md:w-80 md:self-start">
          <div class="overflow-hidden border border-border bg-surface">
            <img
              src={PROFILE.cover}
              alt=""
              width="1200"
              height="630"
              fetchpriority="high"
              class="aspect-[3/1] w-full object-cover"
            />
            <div class="flex flex-col items-center px-4 pb-5">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width="460"
                height="460"
                class="-mt-10 size-20 rounded-full border-4 border-surface bg-muted object-cover"
              />
              <h1 class="mt-3 text-xl font-medium text-foreground">{PROFILE.name}</h1>
              <p class="text-sm text-muted-foreground">{PROFILE.handle}</p>
              <p class="mt-3 text-center text-sm text-foreground/90">{PROFILE.bio}</p>
              <p class="mt-2 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <span class="i-mdi-account-group-outline" />
                <strong class="font-medium text-foreground">{PROFILE.followers}</strong>
                followers
                <span class="opacity-50">·</span>
                <strong class="font-medium text-foreground">{PROFILE.publicRepos}</strong>
                public repos
              </p>
              <p class="mt-1 font-mono text-xs text-muted-foreground">
                {new URL(PROFILE.site).hostname}
              </p>
              <div class="mt-3 flex flex-wrap items-center justify-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                >
                  <span class="i-mdi-github" />
                  GitHub
                </a>
                <a
                  href={PROFILE.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                >
                  <span class="i-mdi-web" />
                  wrikka.com
                </a>
              </div>
              <div class="mt-4 flex w-full gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-primary flex-1"
                >
                  <span class="i-mdi-account-plus-outline" />
                  Follow
                </a>
                <a
                  href={PROFILE.donate}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ea4aaa] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#d64f97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                >
                  <span class="i-mdi-heart-outline" />
                  Donate
                </a>
              </div>
            </div>
          </div>

        </aside>

        {/* project grid — flush cells, hairline separators */}
        <section class="min-w-0 flex-1">
          <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-lg font-medium text-foreground">
              Projects
              <span class="ml-2 text-sm font-normal text-muted-foreground">
                {visible().length} of {LINKS.length}
              </span>
            </h2>
            <div class="flex flex-wrap items-center gap-3">
              <fieldset class="flex flex-wrap gap-1.5 border-0 p-0">
                <legend class="sr-only">Filter by type</legend>
                <For
                  each={
                    [
                      ["all", LINKS.length],
                      ["product", counts().product],
                      ["tool", counts().tool],
                      ["lib", counts().lib],
                    ] as const
                  }
                >
                  {([k, n]) => (
                    <button
                      type="button"
                      aria-pressed={kind() === k}
                      onClick={() => setKind(k)}
                      class={`rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40 ${
                        kind() === k
                          ? "border-primary bg-accent text-accent-foreground"
                          : "border-border text-muted-foreground hover:border-border-hover hover:text-foreground"
                      }`}
                    >
                      {k === "all" ? "All" : k[0].toUpperCase() + k.slice(1)}
                      <span class="ml-1 opacity-70">{n}</span>
                    </button>
                  )}
                </For>
              </fieldset>
              <div class="flex overflow-hidden rounded-lg border border-border">
                <For each={["grid", "list"] as const}>
                  {(v) => (
                    <button
                      type="button"
                      aria-pressed={view() === v}
                      aria-label={`${v} view`}
                      onClick={() => setView(v)}
                      class={`grid h-7 w-8 place-items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40 ${
                        view() === v
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span
                        class={v === "grid" ? "i-mdi-view-grid-outline" : "i-mdi-view-list-outline"}
                      />
                    </button>
                  )}
                </For>
              </div>
            </div>
          </div>

          <Show when={view() === "grid"}>
            <div class="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-px bg-background">
              <For each={visible()}>
                {(link) => (
                  <div class="group flex flex-col bg-surface transition-colors hover:bg-surface-elevated">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus/40"
                      aria-label={link.title}
                    >
                      <div class="relative aspect-video w-full overflow-hidden border-b border-border bg-gradient-to-br from-accent via-muted to-border">
                        <img
                          src={link.cover}
                          alt=""
                          width="1200"
                          height="630"
                          loading="lazy"
                          decoding="async"
                          onError={(e) => e.currentTarget.remove()}
                          class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span
                        class="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded border border-white/30 bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                        aria-hidden="true"
                      >
                        <span class="i-mdi-open-in-new text-xs" />
                      </span>
                    </a>
                    <div class="flex flex-1 flex-col gap-1 p-3">
                      <div class="flex items-center justify-between gap-2">
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="min-w-0 truncate rounded-sm text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                        >
                          {link.title}
                        </a>
                        <span
                          class={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${KIND_STYLE[link.kind]}`}
                        >
                          {link.kind}
                        </span>
                      </div>
                      <p class="truncate text-xs text-muted-foreground">{link.description}</p>
                      <p class="flex items-center gap-2 text-[10px] text-muted-foreground/70">
                        <span class="inline-flex items-center gap-0.5">
                          <span class="i-mdi-star-outline" />
                          {REPO_META[link.repo]?.stars ?? 0}
                        </span>
                        <span class="inline-flex items-center gap-0.5">
                          <span class="i-mdi-history" />
                          {timeAgo(REPO_META[link.repo]?.pushedAt ?? "")}
                        </span>
                      </p>
                      <p class="truncate font-mono text-[10px] text-muted-foreground/60">
                        ↳ {REPO_META[link.repo]?.commit}
                      </p>
                      <ReleaseTag meta={REPO_META[link.repo]} />
                      <div class="mt-auto flex items-center gap-1 pt-2 text-muted-foreground">
                        <a
                          href={link.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="grid h-7 w-7 place-items-center rounded-md transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                          aria-label={`${link.title} on GitHub`}
                        >
                          <span class="i-mdi-github text-base" />
                        </a>
                        {link.site && (
                          <a
                            href={link.site}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="grid h-7 w-7 place-items-center rounded-md transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                            aria-label={`${link.title} website`}
                          >
                            <span class="i-mdi-web text-base" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </Show>

          <Show when={view() === "list"}>
            <div>
              <For each={visible()}>
                {(link) => {
                  const meta = REPO_META[link.repo];
                  return (
                    <section
                      aria-label={link.title}
                      class="group flex items-center gap-4 border-b border-border bg-surface p-4 transition-colors last:border-b-0 hover:bg-surface-elevated"
                    >
                      <div class="min-w-0 flex-1">
                        <div class="flex items-center gap-2">
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="min-w-0 truncate rounded-sm text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                          >
                            {link.title}
                          </a>
                          <span
                            class={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${KIND_STYLE[link.kind]}`}
                          >
                            {link.kind}
                          </span>
                        </div>
                        <p class="mt-0.5 truncate text-xs text-muted-foreground">
                          {link.description}
                        </p>
                        <p class="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground/70">
                          <span class="inline-flex items-center gap-0.5">
                            <span class="i-mdi-star-outline" />
                            {meta?.stars ?? 0}
                          </span>
                          <span class="inline-flex items-center gap-0.5">
                            <span class="i-mdi-history" />
                            {timeAgo(meta?.pushedAt ?? "")}
                          </span>
                        </p>
                        <p class="mt-0.5 truncate font-mono text-[10px] text-muted-foreground/60">
                          ↳ {meta?.commit}
                        </p>
                        <ReleaseTag meta={meta} />
                      </div>
                      <div class="flex shrink-0 flex-col items-end gap-2">
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="relative block w-24 overflow-hidden border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus/40 sm:w-32"
                          aria-label={`${link.title} — open`}
                        >
                          <div class="relative aspect-video bg-gradient-to-br from-accent via-muted to-border">
                            <img
                              src={link.cover}
                              alt=""
                              width="1200"
                              height="630"
                              loading="lazy"
                              decoding="async"
                              onError={(e) => e.currentTarget.remove()}
                              class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <span
                            class="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          >
                            <span class="i-mdi-open-in-new text-[10px]" />
                          </span>
                        </a>
                        <div class="flex items-center gap-1 text-muted-foreground">
                          <a
                            href={link.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="grid h-6 w-6 place-items-center rounded-md transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                            aria-label={`${link.title} on GitHub`}
                          >
                            <span class="i-mdi-github text-sm" />
                          </a>
                          {link.site && (
                            <a
                              href={link.site}
                              target="_blank"
                              rel="noopener noreferrer"
                              class="grid h-6 w-6 place-items-center rounded-md transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
                              aria-label={`${link.title} website`}
                            >
                              <span class="i-mdi-web text-sm" />
                            </a>
                          )}
                        </div>
                      </div>
                    </section>
                  );
                }}
              </For>
            </div>
          </Show>
        </section>
      </div>
    </main>
  );
}
