import { createFileRoute } from "@tanstack/react-router";
import { djStream } from "@/lib/collective/stream.server";

export const Route = createFileRoute("/api/dj-stream")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const dj = new URL(request.url).searchParams.get("dj") ?? "";
        if (!/^[a-z0-9-]{1,32}$/.test(dj)) {
          return new Response("Not on air", {
            status: 404,
            headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
          });
        }
        return djStream(dj);
      },
    },
  },
});
