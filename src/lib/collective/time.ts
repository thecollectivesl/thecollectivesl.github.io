const SLT = "America/Los_Angeles";

function sltOffsetMs(instant: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SLT,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(instant);
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  let hour = pick("hour");
  if (hour === 24) hour = 0;
  const asUtc = Date.UTC(
    pick("year"),
    pick("month") - 1,
    pick("day"),
    hour,
    pick("minute"),
    pick("second"),
  );
  return asUtc - instant.getTime();
}

/** Wall clock in Second Life Time (Pacific) → epoch ms. */
export function parseSlt(wall: string): number {
  const match = wall.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
  if (!match) return Number.NaN;
  const utc = Date.UTC(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
    Number(match[4]),
    Number(match[5]),
    Number(match[6]),
  );
  let instant = utc - sltOffsetMs(new Date(utc));
  instant = utc - sltOffsetMs(new Date(instant));
  return instant;
}

const startLabelFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: SLT,
  weekday: "long",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

const endLabelFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: SLT,
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

const timeFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: SLT,
  hour: "numeric",
  minute: "2-digit",
});

const dayFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: SLT,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function sltDay(ms: number): string {
  return dayFmt.format(new Date(ms));
}

export function slotLabels(startMs: number, endMs: number) {
  const startLabel = `${startLabelFmt.format(new Date(startMs))} SLT`;
  const endLabel = `${endLabelFmt.format(new Date(endMs))} SLT`;
  const rangeLabel = `${timeFmt.format(new Date(startMs))} – ${timeFmt.format(new Date(endMs))} SLT`;
  return { startLabel, endLabel, rangeLabel, atLabel: startLabel };
}
