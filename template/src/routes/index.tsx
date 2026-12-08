import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "my site" }] }),
  component: Home,
});

function Home() {
  return (
    <main class="flex min-h-dvh items-center justify-center bg-background px-6">
      <div class="max-w-md text-center">
        <p class="mb-3 font-mono text-xs text-muted-foreground">built with create-bio-dev</p>
        <h1 class="heading-1">my site</h1>
        <p class="mt-3 text-sm text-muted-foreground">
          Edit <code class="font-mono text-primary">src/routes/index.tsx</code> — everything else is
          preset.
        </p>
        <a
          href="https://github.com/wrikka/create-bio-dev"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary mt-6"
        >
          <span class="i-mdi-open-in-new" />
          create-bio-dev
        </a>
      </div>
    </main>
  );
}
