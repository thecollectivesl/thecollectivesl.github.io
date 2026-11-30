import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink } from "@/components/site-shell";
import { DJ_PHOTOS, OAK_RADIO, type Board, type Slot } from "@/lib/collective/data";

const cta =
  "collective-cta inline-flex min-h-11 items-center justify-center border border-accent bg-surface px-5 font-mono text-xs tracking-[0.22em] text-fg uppercase active:scale-[0.96]";

const DEFAULT_VOLUME = 0.15;

function bust(src: string) {
  return `${src}${src.includes("?") ? "&" : "?"}t=${Date.now()}`;
}

export function ListenLive({ src = "/api/live", align = "center" }: { src?: string; align?: "center" | "start" }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const wantRef = useRef(false);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);

  useEffect(() => {
    volumeRef.current = volume;
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    wantRef.current = false;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    setPlaying(false);
    let retries = 0;
    let timer = 0;
    function retry() {
      if (!audio || !wantRef.current) return;
      if (retries >= 6) {
        wantRef.current = false;
        setPlaying(false);
        return;
      }
      retries += 1;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!wantRef.current) return;
        audio.volume = volumeRef.current;
        audio.src = bust(src);
        audio.play().then(() => {
          retries = 0;
          setPlaying(true);
        }).catch(() => retry());
      }, 800);
    }
    function onFail() {
      if (wantRef.current) retry();
    }
    audio.addEventListener("ended", onFail);
    audio.addEventListener("error", onFail);
    return () => {
      window.clearTimeout(timer);
      audio.removeEventListener("ended", onFail);
      audio.removeEventListener("error", onFail);
    };
  }, [src]);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing || wantRef.current) {
      wantRef.current = false;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      setPlaying(false);
      return;
    }
    wantRef.current = true;
    audio.volume = volume;
    audio.src = bust(src);
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      wantRef.current = false;
      setPlaying(false);
    }
  }

  return (
    <div className={align === "start" ? "flex flex-col items-start gap-2" : "flex flex-col items-center gap-2"}>
      <button type="button" className={cta} onClick={toggle} aria-pressed={playing}>
        {playing ? "Stop live" : "Listen Live"}
      </button>
      {playing ? (
        <label className="flex min-h-11 items-center gap-2 font-mono text-xs tracking-[0.18em] text-fg uppercase">
          Vol
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            className="h-2 w-24 cursor-pointer accent-accent"
            aria-label="Volume"
          />
        </label>
      ) : null}
      <audio ref={audioRef} preload="none" />
    </div>
  );
}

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

function Countdown({
  startMs,
  photo,
  name,
  onZero,
}: {
  startMs: number;
  photo: string | null;
  name: string;
  onZero: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  const fired = useRef(false);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const left = startMs - now;
  const due = left <= 0;
  const { days, clock } = remain(left);
  useEffect(() => {
    if (!due) {
      fired.current = false;
      return;
    }
    if (!fired.current) {
      fired.current = true;
      onZero();
    }
  }, [due, onZero]);
  return (
    <div className="sm:min-w-40 sm:text-right">
      {photo ? <img src={photo} alt={name} className="mb-3 size-20 object-cover object-top sm:ml-auto" /> : null}
      <p className="font-mono text-xs tracking-[0.28em] text-fg uppercase">Until set</p>
      <p className="mt-1 font-mono text-3xl tracking-widest text-fg tabular-nums">
        {days > 0 ? `${days}d ${clock}` : clock}
      </p>
    </div>
  );
}

function LiveSlot({ slot, oakRadio }: { slot: Slot; oakRadio: boolean }) {
  const photo = slot.djId ? (DJ_PHOTOS[slot.djId] ?? null) : null;
  const showOak = oakRadio && slot.djId === "dalton";
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-xs tracking-[0.28em] text-fg uppercase">
        <span className="collective-pulse inline-block size-1.5 rounded-full bg-accent" />
        On now
      </p>
      {photo ? (
        <img src={photo} alt={slot.displayName} className="mt-3 size-20 object-cover object-top" />
      ) : null}
      <p className="mt-2 font-display text-2xl tracking-[0.08em] text-fg uppercase">{slot.displayName}</p>
      {slot.teleportLabel || showOak ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {slot.teleportHref && slot.teleportLabel ? (
            <ExternalLink href={slot.teleportHref}>{slot.teleportLabel}</ExternalLink>
          ) : null}
          {showOak ? <ExternalLink href={OAK_RADIO}>Oak Radio</ExternalLink> : null}
        </div>
      ) : null}
      <p className="mt-3 font-mono text-sm text-fg">{slot.rangeLabel}</p>
      {slot.hasStream && slot.djId ? (
        <div className="mt-4">
          <ListenLive src={`/api/dj-stream?dj=${slot.djId}`} align="start" />
        </div>
      ) : (
        <p className="mt-3 font-mono text-sm text-fg">No stream on file for this set.</p>
      )}
    </div>
  );
}

export function NowPlaying({
  oakRadio = false,
  embedded = false,
  excludeDjId,
}: {
  oakRadio?: boolean;
  embedded?: boolean;
  excludeDjId?: string;
}) {
  const [board, setBoard] = useState<Board | null>(null);
  const load = useCallback(async () => {
    try {
      const query = excludeDjId ? `?exclude=${encodeURIComponent(excludeDjId)}` : "";
      const response = await fetch(`/api/now-playing${query}`);
      setBoard((await response.json()) as Board);
    } catch {
      setBoard({ live: [], next: null, error: true });
    }
  }, [excludeDjId]);

  useEffect(() => {
    void load();
    const timer = window.setInterval(() => void load(), 60_000);
    return () => window.clearInterval(timer);
  }, [load]);

  const heading =
    board && board.live.length === 0 && board.next ? "Next live performance" : "Current live performance";

  const body = (
    <>
      {embedded ? null : (
        <h2 className="font-display text-xl tracking-[0.12em] text-fg uppercase">{heading}</h2>
      )}
      <div className={embedded ? undefined : "mt-4"}>
        {!board ? (
          <p className="font-mono text-sm leading-relaxed text-fg">Checking the board…</p>
        ) : board.error ? (
          <p className="font-mono text-sm leading-relaxed text-fg">
            Schedule unavailable right now. Try the calendar.
          </p>
        ) : board.live.length > 0 ? (
          <div className="flex flex-col gap-6">
            {board.live.map((slot) => (
              <LiveSlot key={slot.id} slot={slot} oakRadio={oakRadio} />
            ))}
          </div>
        ) : board.next ? (
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-sm leading-relaxed text-fg">
                Next live performance at {board.next.atLabel}
              </p>
              <p className="mt-2 font-display text-2xl tracking-[0.08em] text-fg uppercase">
                {board.next.displayName}
              </p>
              {board.next.venue ? (
                <p className="mt-1 font-mono text-sm text-fg">{board.next.venue}</p>
              ) : null}
            </div>
            <Countdown
              startMs={board.next.startMs}
              photo={board.next.djId ? (DJ_PHOTOS[board.next.djId] ?? null) : null}
              name={board.next.displayName}
              onZero={load}
            />
          </div>
        ) : (
          <p className="font-mono text-sm leading-relaxed text-fg">
            Next live performance at — none posted on the board yet.
          </p>
        )}
      </div>
    </>
  );

  if (embedded) return body;
  return <section className="border border-grid bg-surface/80 p-5">{body}</section>;
}
