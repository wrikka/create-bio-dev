# create-bio-dev

Site factory preset for bio/dev sites — TanStack Solid-Start + Vite + UnoCSS + Cloudflare-ready SSR. **This repo is itself a working site**: the root app is the demo (wrikka.com-style links page), `web/` is the landing page, and `src/` is the shared preset that both consume.

Extracted from `wrikka-com` — the same stack that runs [wrikka.com](https://wrikka.com).

**Live:** [landing page](https://create-bio-dev.newkubise.workers.dev) · [demo site](https://create-bio-dev-demo.newkubise.workers.dev) (this repo deployed as-is)

## Repo layout

```
src/                  — the preset (published as `create-bio-dev`)
  vite.ts             — defineBioDevConfig() — TanStack + UnoCSS + Workers-ready Vite config
  uno.ts              — bioUnoConfig — UnoCSS preset (Wind4 dark-class, MDI, tokens, shortcuts)
  theme.css           — CSS custom-property tokens (light/dark, daypart accent)
  async-hooks-stub.ts — client stub for node:async_hooks
  client.tsx/router.tsx/server.ts/routes/  — the reference app (also the live demo)
  lib/repo-meta.ts    — generated GitHub repo metadata (scripts/repo-meta.ts)
web/                  — landing page (same preset, own worker: create-bio-dev)
wrangler.toml         — Workers config for the demo (create-bio-dev-demo)
scripts/repo-meta.ts  — pulls repo meta via `gh api` → src/lib/repo-meta.ts
```

## Consume the preset

```bash
bun add github:wrikka/create-bio-dev   # or the published package name later
# local dev: bun add file:../create-bio-dev — `prepare` compiles src/ → dist/ on install
```

```ts
// vite.config.ts
import { defineBioDevConfig } from "create-bio-dev/vite";

export default defineBioDevConfig({
  tanstack: {},             // TanStack Start overrides
  uno: {},                  // UnoCSS overrides
  port: undefined,          // dev server port
});
```

```tsx
// src/client.tsx
import "create-bio-dev/theme.css";
```

That's it — routing, SSR, icons, theme tokens, and the async_hooks fix are all baked in.

## Customize

- `src/routes/*.tsx` — your pages & layouts (file-based routing)
- `tanstack` / `uno` — override the sub-configs
- `port` — dev server port
- `theme.css` — colors, tokens, dark mode

## What the preset gives you

| Piece | Where |
|-------|-------|
| TanStack Solid-Start + Solid SSR + router code-splitting | `defineBioDevConfig` |
| UnoCSS — Wind4 dark-class, MDI icons, typography, Wrikka token palette, `card`/`btn-*` shortcuts | `bioUnoConfig` (injected automatically) |
| `node:async_hooks` client polyfill + `optimizeDeps` hydration exclusions | baked in, don't touch |
| Theme tokens (light/dark, daypart accent) | `import "create-bio-dev/theme.css"` in `client.tsx` |
| Fonts (Noto Sans Thai + JetBrains Mono), dark bootstrap, SEO head shape | `src/routes/__root.tsx` |
| `wrangler.toml` — deploys to Cloudflare Workers as-is | repo root |

## Exports

- `create-bio-dev/vite` — `defineBioDevConfig({ tanstack, uno, port, host, ssr })`
- `create-bio-dev/uno` — `bioUnoConfig({ cwd })` if you want UnoCSS standalone
- `create-bio-dev/theme.css` — the token stylesheet
- `create-bio-dev` — re-exports both

## Live repo metadata

`src/lib/repo-meta.ts` is generated — refresh it before deploys:

```bash
bun run meta:refresh   # `gh api` → stars, pushedAt, latest commit, latest release
```

`deploy`/`deploy:staging` run it automatically. The landing page (`web/`) has the same setup and renders stars/commit/release live in the hero.

## Rules for consumers

- Only edit `src/routes/**` — `client.tsx`, `server.ts`, `router.tsx`, `__root.tsx` are preset surfaces; upstream fixes flow by updating the package.
- `routeTree.gen.ts` is generated — never edit.
