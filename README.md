# create-bio-dev

Site factory preset for bio/dev sites — TanStack Solid-Start + Vite + UnoCSS + Cloudflare-ready SSR. **This repo is itself a working site**: the root app is the demo (wrikka.com-style links page), `web/` is the landing page, and `src/` is the shared preset that both consume.

Extracted from `wrikka-com` — the same stack that runs [wrikka.com](https://wrikka.com).

**Live:** [landing page](https://create-bio-dev.newkubise.workers.dev) · [demo site](https://create-bio-dev-demo.newkubise.workers.dev) (this repo deployed as-is)

[API References](#api-references) · [Development](#development) · [License](#license)

## Introduction

A batteries-included Vite preset for bio/dev link-in-bio sites on Cloudflare Workers.

`create-bio-dev` packages the wrikka.com stack — TanStack Solid-Start SSR, UnoCSS theming, async_hooks client stub — as an installable preset (`create-bio-dev/vite`, `/uno`, `/theme.css`). Consume three exports and get routing, SSR, icons, theme tokens, and deploy-ready `wrangler.toml`.

## Features

What the preset gives you.

| Feature | Description | Concept | Principle |
|---|---|---|---|
| TanStack Solid-Start SSR | Solid SSR + router code-splitting via `defineBioDevConfig` | `defineBioDevConfig({ tanstack })` | Convention over config |
| UnoCSS preset | Wind4 dark-class, MDI icons, typography, Wrikka token palette, `card`/`btn-*` shortcuts | `bioUnoConfig` injected automatically | One styling surface |
| `node:async_hooks` fix | Client polyfill + `optimizeDeps` hydration exclusions | baked in | Don't touch |
| Theme tokens | Light/dark, daypart accent via CSS custom properties | `import "create-bio-dev/theme.css"` | Tokens over hardcoded colors |
| Fonts + SEO | Noto Sans Thai + JetBrains Mono, dark bootstrap, SEO head shape | `src/routes/__root.tsx` | Accessible by default |
| Workers deploy | `wrangler.toml` deploys to Cloudflare Workers as-is | `bun run deploy` | Zero-config edge hosting |

## How it Works

Consumers call `defineBioDevConfig` in `vite.config.ts` and import `theme.css` in `client.tsx`; the preset merges TanStack + UnoCSS sub-configs into a Workers-ready Vite config. This repo dogfoods it: root app = demo site, `web/` = landing page.

```text
consumer vite.config.ts ──► defineBioDevConfig({tanstack, uno, port})
consumer client.tsx     ──► import "create-bio-dev/theme.css"
        │
        ▼
dist-preset/  vite.js · uno.js · index.js   (built by `bun run build:preset`)
src/theme.css                                (tokens, shipped raw)
        │
        ▼
Cloudflare Workers via wrangler deploy
```

## Get Started

Prerequisites — Bun (`bun --version`); a Cloudflare account for deploys.

```bash
git clone https://github.com/wrikka/create-bio-dev && cd create-bio-dev
bun install
bun run dev        # vite dev server — the demo site
```

To consume the preset in another project:

```bash
bun add github:wrikka/create-bio-dev   # or the published package name later
# local dev: bun add file:../create-bio-dev — `prepare` compiles src/ → dist/ on install
```

## Usage

Three exports wire the preset into a consumer app.

### `vite.config.ts`

```ts
import { defineBioDevConfig } from "create-bio-dev/vite";

export default defineBioDevConfig({
  tanstack: {},             // TanStack Start overrides
  uno: {},                  // UnoCSS overrides
  port: undefined,          // dev server port
});
```

### `src/client.tsx`

```tsx
import "create-bio-dev/theme.css";
```

That's it — routing, SSR, icons, theme tokens, and the async_hooks fix are all baked in.

### Customize

- `src/routes/*.tsx` — your pages & layouts (file-based routing)
- `tanstack` / `uno` — override the sub-configs
- `port` — dev server port
- `theme.css` — colors, tokens, dark mode

## Configuration

`defineBioDevConfig` options and deploy environment.

| Variable / file | Required | Purpose |
|---|---|---|
| `tanstack` | no | TanStack Start config overrides |
| `uno` | no | UnoCSS config overrides |
| `port` / `host` / `ssr` | no | Dev server and SSR options |
| `wrangler.toml` | no | Workers config (root = demo, `web/` = landing) |
| `.env` / `.env.*` | no | local secrets — gitignored, never committed |
| `.env.example` | no | committed template — real keys, placeholder values |

## For Agents

Agent-facing contract for contributors.

- `.agents/` — agent state (plans, reports, temp)
- `scripts/repo-meta.ts` — regenerates `src/lib/repo-meta.ts` via `gh api`
- Only edit `src/routes/**` — `client.tsx`, `server.ts`, `router.tsx`, `__root.tsx` are preset surfaces; upstream fixes flow by updating the package.
- `routeTree.gen.ts` is generated — never edit.

## API References

Package exports.

### `create-bio-dev`

| API | Option | Description |
|---|---|---|
| `create-bio-dev` | `--` | Root export — re-exports `vite` and `uno` helpers |
| `create-bio-dev/vite` | `--` | `defineBioDevConfig({ tanstack, uno, port, host, ssr })` |
| `create-bio-dev/uno` | `--` | `bioUnoConfig({ cwd })` for standalone UnoCSS use |
| `create-bio-dev/theme.css` | `--` | Token stylesheet (CSS custom properties) |

## Resources

Documentation and project files.

- `src/` — the preset source (published package)
- `web/` — landing page consuming the same preset (own worker: `create-bio-dev`)
- `wrangler.toml` — Workers config for the demo (`create-bio-dev-demo`)
- `dist-preset/` — compiled preset output (`tsc -p tsconfig.build.json`)

### Repo layout

```text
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

## Development

```bash
git clone https://github.com/wrikka/create-bio-dev && cd create-bio-dev
bun install
bun run dev              # vite dev — the demo site
bun run build            # vite build
bun run build:preset     # tsc → dist-preset (runs via `prepare` on install)
bun run typecheck        # tsc --noEmit
bun run check            # bunx biome lint src
```

| Task | Command |
|---|---|
| Dev | `bun run dev` |
| Build site | `bun run build` |
| Build preset | `bun run build:preset` |
| Typecheck | `bun run typecheck` |
| Lint | `bun run check` |
| Refresh repo meta | `bun run meta:refresh` (`gh api` → stars, pushedAt, latest commit, latest release) |
| Deploy | `bun run deploy` / `bun run deploy:staging` (meta:refresh + build + wrangler) |

`src/lib/repo-meta.ts` is generated — refresh it before deploys; `deploy`/`deploy:staging` run it automatically.

## License

MIT — declared in `package.json` (`"license": "MIT"`).
