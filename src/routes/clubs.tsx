import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Page } from "@/components/site-shell";
import { CLUBS } from "@/lib/collective/data";

export const Route = createFileRoute("/clubs")({
  head: () => ({ meta: [{ title: "Clubs — The Collective" }] }),
  component: ClubsPage,
});

function ClubsPage() {
  return (
    <Page eyebrow="Venues" title="Clubs">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        A world of its own, where music and self-expression reign. Each club has its own vibe. Everyone
        is welcome. Come as you are — no judgements.
      </p>
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        Two rules: leave the drama at the door, and no child avatars. This is a grown-up playground, and
        we keep it that way.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {CLUBS.map((club) => (
          <li key={club.name} className="flex flex-col border border-grid bg-surface/80 p-5">
            <h2 className="font-display text-xl tracking-[0.12em] text-fg uppercase">{club.name}</h2>
            <p className="mt-3 flex-1 font-mono text-sm leading-relaxed text-fg">{club.blurb}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ExternalLink href={club.href}>Teleport</ExternalLink>
              {club.radio ? <ExternalLink href={club.radio}>Oak Radio</ExternalLink> : null}
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
}
