import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ExternalLink, Page } from "@/components/site-shell";
import { NowPlaying } from "@/components/live-board";
import { CALENDAR, EVENT_GALLERIES, type EventPhoto } from "@/lib/collective/data";
import { parseSlt } from "@/lib/collective/time";

export const Route = createFileRoute("/special-events")({
  head: () => ({ meta: [{ title: "Special Events \u2014 The Collective" }] }),
  component: SpecialEventsPage,
});

const GRAVEYARD_START = parseSlt("2026-10-23 00:00:00");
const GRAVEYARD_END = parseSlt("2026-11-01 02:00:00");

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function remain(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { days, clock: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}` };
}

function IdleStatus() {
  return (
    <div className="border border-grid bg-surface/80 p-6">
      <p className="font-mono text-xs tracking-[0.32em] text-fg uppercase">Status</p>
      <h2 className="mt-2 font-display text-2xl tracking-[0.1em] text-fg uppercase">Next event incoming</h2>
      <p className="mt-3 max-w-xl font-mono text-sm leading-relaxed text-fg">
        No posted special right now. Check the calendar for regular club sets, or teleport in \u2014 the floor
        is still open.
      </p>
      <div className="mt-5">
        <ExternalLink href={CALENDAR}>Open DJ schedule</ExternalLink>
      </div>
    </div>
  );
}

function Graveyard({ now }: { now: number }) {
  const open = now >= GRAVEYARD_START;
  const { days, clock } = remain(GRAVEYARD_START - now);
  return (
    <div className="border border-grid bg-surface/80 p-6">
      <p className="font-mono text-xs tracking-[0.32em] text-fg uppercase">Status</p>
      <h2 className="mt-2 font-display text-2xl tracking-[0.1em] text-fg uppercase">
        {open ? "Now open!" : "Next event incoming"}
      </h2>
      <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <img
            src="/images/event-graveyard-2026.jpg"
            alt="The Graveyard at The Collective, Halloween event, October 23rd through Halloween"
            className="w-full max-w-xl border border-grid"
          />
          <p className="mt-4 font-display text-2xl tracking-[0.08em] text-fg uppercase">The Graveyard</p>
          <p className="mt-1 font-mono text-sm leading-relaxed text-fg">
            Halloween event \u00b7 October 23rd through Halloween
          </p>
        </div>
        {open ? null : (
          <div className="lg:min-w-44 lg:text-right">
            <p className="font-mono text-xs tracking-[0.28em] text-fg uppercase">Until event</p>
            <p className="mt-1 font-mono text-3xl tracking-widest text-fg tabular-nums">
              {days > 0 ? `${days}d ${clock}` : clock}
            </p>
          </div>
        )}
      </div>
      {open ? (
        <div className="mt-6 border-t border-grid pt-6">
          <NowPlaying embedded excludeDjId="dalton" />
        </div>
      ) : null}
      <div className="mt-5">
        <ExternalLink href={CALENDAR}>Open DJ schedule</ExternalLink>
      </div>
    </div>
  );
}

function Lightbox({
  photos,
  index,
  onClose,
  onStep,
}: {
  photos: EventPhoto[];
  index: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const photo = photos[index];
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);
  if (!photo) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
    >
      <button
        type="button"
        aria-label="Previous photo"
        className="absolute top-1/2 left-3 z-10 flex size-11 -translate-y-1/2 items-center justify-center border border-accent bg-surface font-mono text-2xl text-fg sm:left-6"
        onClick={(event) => {
          event.stopPropagation();
          onStep(-1);
        }}
      >
        \u2039
      </button>
      <img src={photo.src} alt={photo.alt} className="max-h-[80vh] max-w-full object-contain" />
      <button
        type="button"
        aria-label="Next photo"
        className="absolute top-1/2 right-3 z-10 flex size-11 -translate-y-1/2 items-center justify-center border border-accent bg-surface font-mono text-2xl text-fg sm:right-6"
        onClick={(event) => {
          event.stopPropagation();
          onStep(1);
        }}
      >
        \u203a
      </button>
    </div>
  );
}

function SpecialEventsPage() {
  const [now, setNow] = useState(() => Date.now());
  const [open, setOpen] = useState<{ event: number; photo: number } | null>(null);
  const gallery = open ? EVENT_GALLERIES[open.event] : null;
  const duringGraveyard = now < GRAVEYARD_END;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function step(delta: number) {
    if (!open || !gallery) return;
    const count = gallery.photos.length;
    setOpen({ event: open.event, photo: (open.photo + delta + count) % count });
  }

  return (
    <Page eyebrow="Signal" title="Special Events">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        Seasonal nights, guest sets, and one-off gatherings land here. The weekly DJ board is still the
        live source for regular club sets.
      </p>
      {duringGraveyard ? <Graveyard now={now} /> : <IdleStatus />}
      {EVENT_GALLERIES.map((event, eventIndex) => (
        <section key={event.title}>
          <h2 className="font-mono text-sm tracking-[0.12em] text-fg uppercase">{event.title}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {event.photos.map((photo, photoIndex) => (
              <li key={photo.src}>
                <button
                  type="button"
                  onClick={() => setOpen({ event: eventIndex, photo: photoIndex })}
                  className="block w-full border border-grid bg-surface/80 transition-colors hover:border-accent"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={
                      photo.fit === "contain"
                        ? "aspect-square w-full bg-bg object-contain"
                        : "aspect-square w-full object-cover object-center"
                    }
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {open && gallery ? (
        <Lightbox photos={gallery.photos} index={open.photo} onClose={() => setOpen(null)} onStep={step} />
      ) : null}
    </Page>
  );
}
