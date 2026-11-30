import { createFileRoute } from "@tanstack/react-router";
import { stationStream } from "@/lib/collective/stream.server";

export const Route = createFileRoute("/api/live")({
  server: {
    handlers: {
      GET: () => stationStream(),
    },
  },
});
