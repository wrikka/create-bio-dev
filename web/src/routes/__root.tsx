import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/solid-router";
import { HydrationScript } from "solid-js/web";
import type { JSX } from "solid-js";

const themeScript = `
(function() {
  try {
    var de = document.documentElement;
    de.classList.add('dark');
    de.style.backgroundColor = '#0b1210';
    var h = new Date().getHours();
    var part = h < 6 ? 'night' : h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
    de.setAttribute('data-daypart', part);
    de.setAttribute('data-weekday', String(new Date().getDay()));
  } catch (e) {}
})();
`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "create-bio-dev — site factory preset" },
      { name: "description", content: "Site factory preset — TanStack Solid-Start + Vite + UnoCSS. A workspace ships just routes + one-line vite config." },
      { name: "theme-color", content: "#0b1210" },
      { name: "color-scheme", content: "dark" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap",
      },
    ],
    scripts: [{ children: themeScript }],
  }),
  pendingComponent: () => (
    <div class="flex min-h-80 items-center justify-center" role="status" aria-live="polite">
      <div class="h-9 w-9 motion-safe:animate-spin rounded-full border-2 border-border border-t-primary" />
    </div>
  ),
  component: RootDocument,
});

function RootDocument(): JSX.Element {
  return (
    <html lang="en" class="dark" data-daypart="morning">
      <head>
        <HydrationScript />
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
