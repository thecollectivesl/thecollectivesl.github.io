import {
  STREAM_DJS,
  matchDj,
  matchVenue,
  smartCase,
  type Board,
  type Slot,
} from "@/lib/collective/data";
import { parseSlt, slotLabels, sltDay } from "@/lib/collective/time";

const BOARD = "https://carlyletheassolutions.com/xash/backend/actions.php";
const CLUB = "YglFEKeR";

type RawEvent = {
  id: string | number;
  title?: string;
  isVisible?: boolean;
  start?: string;
  end?: string;
  performerUserName?: string;
  performerName?: string;
};

let cache: { at: number; events: RawEvent[] } | null = null;

async function loadEvents(now: number): Promise<RawEvent[]> {
  if (cache && now - cache.at < 45_000) return cache.events;
  const start = sltDay(now - 86_400_000);
  const end = sltDay(now + 21 * 86_400_000);
  const url = `${BOARD}?action=get-events&club=${CLUB}&start=${start}&end=${end}`;
  const response = await fetch(url, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`calendar ${response.status}`);
  const body = (await response.json()) as { status?: string; events?: RawEvent[] };
  if (body.status !== "OK" || !Array.isArray(body.events)) throw new Error("calendar status");
  cache = { at: now, events: body.events };
  return body.events;
}

function toSlot(event: RawEvent): Slot | null {
  if (event.isVisible === false || !event.start || !event.end) return null;
  const startMs = parseSlt(event.start);
  const endMs = parseSlt(event.end);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) return null;
  const title = event.title?.trim() || "Live set";
  const performer = event.performerUserName || event.performerName || "";
  const [left, right] = title.split("@");
  const dj = matchDj(title, performer);
  const venueRaw = (right ?? "").trim();
  const venue = venueRaw ? matchVenue(venueRaw) : null;
  const labels = slotLabels(startMs, endMs);
  const displayName = dj?.display ?? smartCase((left ?? title).trim());
  return {
    id: String(event.id),
    djId: dj?.id ?? null,
    displayName,
    venue: venue?.name ?? null,
    teleportHref: venue?.href ?? null,
    teleportLabel: venue?.href && venue.name ? `Teleport to ${venue.name}` : null,
    startMs,
    endMs,
    calendarEndMs: endMs,
    ...labels,
    hasStream: dj ? STREAM_DJS.has(dj.id) : false,
  };
}

export async function getNowPlaying(now = Date.now(), exclude?: string | null): Promise<Board> {
  const events = await loadEvents(now);
  const slots = events
    .map(toSlot)
    .filter((slot): slot is Slot => slot !== null)
    .sort((a, b) => a.startMs - b.startMs);
  const live = slots.filter(
    (slot) => slot.startMs <= now && now < slot.endMs && slot.djId !== exclude,
  );
  const next = slots.find((slot) => slot.startMs > now) ?? null;
  return { live, next };
}

/** Per-DJ audio stays on the published board, which already gates “not on air”. */
export function djStreamUrl(djId: string): string | null {
  if (!STREAM_DJS.has(djId)) return null;
  return `https://thecollective.grok.me/api/dj-stream?dj=${encodeURIComponent(djId)}`;
}
