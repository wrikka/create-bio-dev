/// <reference types="@tanstack/solid-start" />
import "virtual:uno.css";
import "create-bio-dev/theme.css";
import { hydrateStart } from "@tanstack/solid-start/client";
import { StartClient } from "@tanstack/solid-start-client";
import { hydrate } from "solid-js/web";

// hydrateStart() returns the same router instance TanStack Start set up —
// creating a second router via getRouter() breaks client-side navigation.
hydrateStart()
  .then((router) => {
    hydrate(() => <StartClient router={router} />, document);
  })
  .catch((err) => {
    console.error("[hydrateStart] failed:", err);
  });
