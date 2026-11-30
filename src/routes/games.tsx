import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Page } from "@/components/site-shell";
import { ARC, HUB, WAR } from "@/lib/collective/data";

export const Route = createFileRoute("/games")({
  head: () => ({ meta: [{ title: "Games — The Collective" }] }),
  component: GamesPage,
});

function GamesPage() {
  return (
    <Page eyebrow="Play" title="Games">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        The sim is packed with games and activities for every playstyle — team up with friends or hunt as
        a solo. From classic cards to cutting-edge sci-fi, they are scattered through the region waiting
        to be found.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        <li className="border border-grid bg-surface/80 p-5">
          <p className="font-mono text-xs tracking-[0.28em] text-fg uppercase">Crown jewel</p>
          <h2 className="mt-2 font-display text-2xl tracking-[0.12em] text-fg uppercase">The Arc</h2>
          <p className="mt-3 font-mono text-sm leading-relaxed text-fg">
            Hi-tech immersion. New worlds, racing pulse, skills pushed to the limit.
          </p>
          <div className="mt-5">
            <ExternalLink href={ARC}>Teleport to The Arc</ExternalLink>
          </div>
        </li>
        <li className="border border-grid bg-surface/80 p-5">
          <p className="font-mono text-xs tracking-[0.28em] text-fg uppercase">Crown jewel</p>
          <h2 className="mt-2 font-display text-2xl tracking-[0.12em] text-fg uppercase">War</h2>
          <p className="mt-3 font-mono text-sm leading-relaxed text-fg">
            Futuristic combat energy. Must-play if you want the sharpest thrill on the sim.
          </p>
          <div className="mt-5">
            <ExternalLink href={WAR}>Teleport to War</ExternalLink>
          </div>
        </li>
      </ul>
      <div>
        <ExternalLink href={HUB}>Find them in-world</ExternalLink>
      </div>
    </Page>
  );
}
