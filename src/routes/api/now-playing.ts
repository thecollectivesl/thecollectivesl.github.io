import { createFileRoute } from "@tanstack/react-router";
import { getNowPlaying } from "@/lib/collective/now-playing.server";

export const Route = createFileRoute("/api/now-playing")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const exclude = new URL(request.url).searchParams.get("exclude");
        try {
          const board = await getNowPlaying(Date.now(), exclude);
          return Response.json(board, { headers: { "cache-control": "no-store" } });
        } catch {
          return Response.json(
            { live: [], next: null, error: true },
            { status: 200, headers: { "cache-control": "no-store" } },
          );
        }
      },
    },
  },
});
