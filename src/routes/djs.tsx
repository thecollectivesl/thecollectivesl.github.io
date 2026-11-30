import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Page } from "@/components/site-shell";
import { ListenLive, NowPlaying } from "@/components/live-board";
import { CALENDAR, DJS } from "@/lib/collective/data";

export const Route = createFileRoute("/djs")({
  head: () => ({ meta: [{ title: "DJ's — The Collective" }] }),
  component: DjsPage,
});

function DjsPage() {
  return (
    <Page eyebrow="Signal" title="DJ's">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        Where music has no rules. Resident and guest sets keep the clubs alive — the full roster page is
        being rebuilt, but the music is already on.
      </p>
      <NowPlaying />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-grid bg-surface/80 p-5">
          <h2 className="font-display text-xl tracking-[0.12em] text-fg uppercase">
            The Collective live stream
          </h2>
          <div className="mt-5">
            <ListenLive />
          </div>
        </div>
        <div className="border border-grid bg-surface/80 p-5">
          <h2 className="font-display text-xl tracking-[0.12em] text-fg uppercase">Who’s on tonight</h2>
          <p className="mt-3 font-mono text-sm leading-relaxed text-fg">
            Check the live DJ board for times and rooms.
          </p>
          <div className="mt-5">
            <ExternalLink href={CALENDAR}>DJ schedule</ExternalLink>
          </div>
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DJS.map((dj) => (
          <li key={dj.name} className="border border-grid bg-surface/80">
            <img src={dj.src} alt={`DJ ${dj.name}`} className="aspect-square w-full object-cover object-top" />
            <div className="px-5 py-4">
              <p className="font-display text-xl tracking-[0.12em] text-fg uppercase">DJ</p>
              <p className="font-display text-xl tracking-[0.12em] text-fg uppercase">{dj.name}</p>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
}
