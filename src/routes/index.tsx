import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, SiteHeader } from "@/components/site-shell";
import { ListenLive, NowPlaying } from "@/components/live-board";
import { HUB, SOUNDCLOUD } from "@/lib/collective/data";

export const Route = createFileRoute("/")({
  component: Home,
});

function Stat({ label, value, live = false }: { label: string; value: string; live?: boolean }) {
  return (
    <div className="border border-grid px-2 py-3 text-center sm:px-3">
      <dt>{label}</dt>
      <dd className="mt-1 flex items-center justify-center gap-2 text-fg">
        {live ? <span className="collective-pulse inline-block size-1.5 rounded-full bg-accent" /> : null}
        {value}
      </dd>
    </div>
  );
}

function Tile({ to, kicker, title, copy }: { to: string; kicker: string; title: string; copy: string }) {
  return (
    <Link
      to={to}
      className="border border-grid bg-surface/80 p-5 text-center transition-colors hover:border-accent"
    >
      <p className="font-mono text-xs tracking-[0.28em] text-fg">{kicker}</p>
      <h2 className="mt-2 font-display text-lg tracking-[0.12em] text-fg uppercase">{title}</h2>
      <p className="mt-2 font-mono text-sm leading-relaxed text-fg">{copy}</p>
    </Link>
  );
}

function Home() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-hidden text-fg">
      <div className="pointer-events-none absolute inset-0 collective-grid" aria-hidden="true" />
      <div
        className="collective-floor pointer-events-none absolute inset-x-0 bottom-[-18%] h-[52%] opacity-80"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 collective-scan mix-blend-screen" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 collective-vignette" aria-hidden="true" />
      <SiteHeader />
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-5 pt-10 pb-16 text-center sm:px-8">
        <p className="font-mono text-xs tracking-[0.42em] text-fg uppercase">
          Where music has no rules in Second Life
        </p>
        <h1 className="collective-title-fade collective-hero-title mt-5 font-display font-normal text-fg uppercase">
          Welcome To
          <br />
          The Collective
        </h1>
        <p className="mx-auto mt-6 max-w-2xl font-mono text-sm leading-relaxed text-fg sm:text-base">
          A community that welcomes everyone. Spreading love and sharing creativity is the main focus of
          our sims. There is no room for drama, hate, or discrimination. We take pride in living in
          harmony. Whether you are a visitor or a resident, you are always welcome.
        </p>
        <div className="mt-8 flex flex-wrap items-start justify-center gap-3">
          <div className="hero-action-visit">
            <ExternalLink href={HUB}>Visit in Second Life</ExternalLink>
          </div>
          <div className="hero-action-listen">
            <ListenLive />
          </div>
          <div className="hero-action-sound">
            <ExternalLink href={SOUNDCLOUD}>SoundCloud</ExternalLink>
          </div>
        </div>
        <div className="mt-10 w-full text-left">
          <NowPlaying oakRadio />
        </div>
        <dl className="mt-12 grid w-full max-w-lg grid-cols-3 gap-3 font-mono text-xs tracking-[0.22em] text-fg uppercase">
          <Stat label="sims" value="open" />
          <Stat label="rules" value="two" />
          <Stat label="drama" value="none" live />
        </dl>
        <section className="mt-14 grid w-full gap-4 sm:grid-cols-3">
          <Tile
            to="/clubs"
            kicker="01"
            title="Clubs"
            copy="The Pad, Pyramid, Dock, Lagoon, and Oak Bar — come as you are."
          />
          <Tile
            to="/rentals"
            kicker="02"
            title="Rentals"
            copy="Full land powers on sun-kissed sims. Build what you imagine."
          />
          <Tile
            to="/games"
            kicker="03"
            title="Games"
            copy="From cards to sci-fi. Don’t miss The Arc and War."
          />
        </section>
      </main>
    </div>
  );
}
