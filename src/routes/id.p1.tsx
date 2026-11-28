// /id/p1: the standalone trip builder in Bahasa Indonesia. Same component as
// /p1; the language comes from the /id path (like every other Indonesian page),
// so it survives the login round-trip, which returns to window.location.pathname.

import { createFileRoute } from "@tanstack/react-router";
import { P1Page } from "./p1";

export const Route = createFileRoute("/id/p1")({
  head: () => ({
    meta: [
      { title: "Susun perjalananmu di Indonesia, exploreindonesia.ai" },
      {
        name: "description",
        content:
          "Tempel ide atau itinerary liburanmu di Indonesia, lalu dapatkan rencana harian dengan harga asli yang bisa langsung dipesan.",
      },
      // Same as /p1: keep the builder out of the index.
      { name: "robots", content: "noindex,follow" },
    ],
    links: [{ rel: "canonical", href: "https://exploreindonesia.ai/id/p1" }],
  }),
  component: IdP1Page,
});

function IdP1Page() {
  return <P1Page lang="id" />;
}
