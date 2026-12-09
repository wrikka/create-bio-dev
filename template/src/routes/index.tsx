import { createFileRoute } from "@tanstack/solid-router";

const LINKS = [
  { icon: "i-mdi-github", label: "GitHub", desc: "@your-handle", href: "https://github.com/wrikka" },
  { icon: "i-mdi-linkedin", label: "LinkedIn", desc: "in/your-handle", href: "https://linkedin.com" },
  { icon: "i-mdi-email-outline", label: "Email", desc: "hello@example.com", href: "mailto:hello@example.com" },
] as const;

const PROJECTS = [
  { name: "create-bio-dev", desc: "This preset — site factory for Solid-Start + Vite + UnoCSS", tag: "oss" },
  { name: "wrikka.com", desc: "Personal links page, same stack, same tokens", tag: "live" },
  { name: "ship-bot", desc: "Release automation for the wrikka packages workspace", tag: "tool" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "your name — bio/dev" },
      { name: "description", content: "Bio and dev links — built with create-bio-dev." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main class="min-h-dvh bg-background text-foreground">
      {/* hero */}
      <section class="mx-auto flex max-w-xl flex-col items-center px-6 pb-14 pt-20 text-center">
        <div class="mb-5 h-20 w-20 rounded-full bg-gradient-to-br from-primary to-emerald-300 shadow-lg shadow-primary/25" />
        <h1 class="heading-1">your name</h1>
        <p class="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Builder of small, fast web tools. Writing about SolidJS, Vite, and shipping on Cloudflare Workers.
        </p>
        <div class="mt-6 flex gap-2">
          <span class="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground">
            solidjs
          </span>
          <span class="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground">
            cloudflare
          </span>
          <span class="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground">
            bun
          </span>
        </div>
      </section>

      {/* links */}
      <section class="mx-auto max-w-xl space-y-3 px-6 pb-14">
        {LINKS.map((l) => (
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            class="card group flex items-center gap-4 border border-border bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-primary/50"
          >
            <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
              <span class={`${l.icon} text-xl`} />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block text-sm font-medium text-foreground">{l.label}</span>
              <span class="block truncate text-xs text-muted-foreground">{l.desc}</span>
            </span>
            <span class="i-mdi-arrow-right text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </a>
        ))}
      </section>

      {/* projects */}
      <section class="mx-auto max-w-xl px-6 pb-20">
        <p class="mb-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">projects</p>
        <div class="space-y-3">
          {PROJECTS.map((p) => (
            <div class="card border border-border bg-surface p-4">
              <div class="flex items-center justify-between gap-3">
                <h2 class="text-sm font-medium text-foreground">{p.name}</h2>
                <span class="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase text-primary">{p.tag}</span>
              </div>
              <p class="mt-1 text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer class="border-t border-border py-6 text-center font-mono text-[11px] text-muted-foreground">
        built with{" "}
        <a
          href="https://github.com/wrikka/create-bio-dev"
          target="_blank"
          rel="noopener noreferrer"
          class="text-primary hover:underline"
        >
          create-bio-dev
        </a>
      </footer>
    </main>
  );
}
