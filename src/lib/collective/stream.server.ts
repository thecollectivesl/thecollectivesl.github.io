import { STATION_STREAM } from "@/lib/collective/data";
import { djStreamUrl } from "@/lib/collective/now-playing.server";

export async function proxyAudio(upstream: string): Promise<Response> {
  try {
    const response = await fetch(upstream, {
      headers: {
        "user-agent": "TheCollective/1.0",
        "icy-metadata": "0",
      },
      redirect: "follow",
    });
    if (!response.ok || !response.body) {
      const text = await response.text().catch(() => "Not on air");
      return new Response(text || "Not on air", {
        status: response.status === 404 ? 404 : 409,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
      });
    }
    const type = response.headers.get("content-type") || "audio/mpeg";
    return new Response(response.body, {
      status: 200,
      headers: {
        "content-type": type,
        "cache-control": "no-store",
      },
    });
  } catch {
    return new Response("Not on air", {
      status: 409,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }
}

export function stationStream() {
  return proxyAudio(STATION_STREAM);
}

export function djStream(djId: string) {
  const url = djStreamUrl(djId);
  if (!url) {
    return Promise.resolve(
      new Response("Not on air", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
      }),
    );
  }
  return proxyAudio(url);
}
