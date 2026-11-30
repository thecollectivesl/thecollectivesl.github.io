import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Page } from "@/components/site-shell";
import { HUB } from "@/lib/collective/data";

export const Route = createFileRoute("/rentals")({
  head: () => ({ meta: [{ title: "Rentals — The Collective" }] }),
  component: RentalsPage,
});

function RentalsPage() {
  return (
    <Page eyebrow="Residences" title="Rentals">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        Four sun-kissed sims with a warm, casual beach theme — built for creative, friendly souls in a
        drama-free space guided by love and harmony.
      </p>
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        Every rental includes full land powers. Unleash your imagination and express yourself freely.
      </p>
      <div className="border border-grid bg-surface/80 p-6">
        <h2 className="font-display text-xl tracking-[0.12em] text-fg uppercase">Available parcels</h2>
        <p className="mt-3 max-w-xl font-mono text-sm leading-relaxed text-fg">
          Teleport to the main info hub and click the Available Rentals sign for current listings and
          community rules.
        </p>
        <div className="mt-5">
          <ExternalLink href={HUB}>Teleport to info hub</ExternalLink>
        </div>
      </div>
    </Page>
  );
}
