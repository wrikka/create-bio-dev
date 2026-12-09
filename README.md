# create-bio-dev

Site factory preset for bio/dev sites — TanStack Solid-Start + Vite + UnoCSS + Cloudflare-ready SSR. A consumer workspace ships **just `src/routes/*.tsx` + a one-line `vite.config.ts`**; the preset owns the plugins, theme, shortcuts, and hydration fixes.

Extracted from `wrikka-com` — the same stack that runs wrikka.com.

## Use

```bash
cp -r create-bio-dev/template my-site
cd my-site
bun add ../../opensource/create-bio-dev   # or the published package name later
bun install
bun run dev
```

That's it. `vite.config.ts` is already wired:

```ts
import { defineBioDevConfig } from "create-bio-dev/vite";

export default defineBioDevConfig({
  // plugins: [mdx()],   // extra Vite plugins go here
});
```

## What the preset gives you

| Piece | Where |
|-------|-------|
| TanStack Solid-Start + Solid SSR + router code-splitting | `defineBioDevConfig` |
| UnoCSS — Wind4 dark-class, MDI icons, typography, Wrikka token palette, `card`/`btn-*` shortcuts | `bioUnoConfig` (injected automatically) |
| `node:async_hooks` client polyfill + `optimizeDeps` hydration exclusions | baked in, don't touch |
| Theme tokens (light/dark, daypart accent) | `import "create-bio-dev/theme.css"` in `client.tsx` |
| Fonts (Noto Sans Thai + JetBrains Mono), dark bootstrap, SEO head shape | `template/src/routes/__root.tsx` |

## Exports

- `create-bio-dev/vite` — `defineBioDevConfig({ plugins, tanstack, uno, port, host, ssr })`
- `create-bio-dev/uno` — `bioUnoConfig({ cwd })` if you want UnoCSS standalone
- `create-bio-dev/theme.css` — the token stylesheet
- `create-bio-dev` — re-exports both

## Layout

```
src/
  vite.ts            — defineBioDevConfig (the preset)
  uno.ts             — bioUnoConfig (shared UnoCSS config)
  theme.css          — CSS custom-property tokens
  async-hooks-stub.ts— client stub for node:async_hooks
template/            — copy this to start a site; only routes/*.tsx is yours
web/                 — this preset's own site (create-bio-dev landing page), deployed to Workers
```

## Rules for consumers

- Only edit `src/routes/**` — `client.tsx`, `server.ts`, `router.tsx`, `__root.tsx` are preset surfaces; upstream fixes flow by re-copying.
- Extra Vite plugins go in the `plugins` array — never edit generated config.
- `routeTree.gen.ts` is generated — never edit.
