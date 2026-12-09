import { createStartHandler } from "@tanstack/start-server-core";
import { defaultStreamHandler } from "@tanstack/solid-start/server";

const handler = createStartHandler({
  handler: defaultStreamHandler,
});

export default {
  fetch: (req: Request) => handler(req),
};
