import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Page } from "@/components/site-shell";
import { CALENDAR, HOSTS } from "@/lib/collective/data";

export const Route = createFileRoute("/hosts")({
  head: () => ({ meta: [{ title: "Hosts — The Collective" }] }),
  component: HostsPage,
});

function HostsPage() {
  return (
    <Page eyebrow="Welcome" title="Hosts">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        The hosts who keep the rooms open and everyone welcome.
      </p>
      <div className="border border-grid bg-surface/80 p-5">
        <h2 className="font-display text-xl tracking-[0.12em] text-fg uppercase">Who’s on tonight</h2>
        <p className="mt-3 font-mono text-sm leading-relaxed text-fg">
          Check the live DJ board for times and rooms.
        </p>
        <div className="mt-5">
          <ExternalLink href={CALENDAR}>DJ schedule</ExternalLink>
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HOSTS.map((host) => (
          <li key={host.name} className="border border-grid bg-surface/80">
            <img
              src={host.src}
              alt={`${host.role} ${host.name}`}
              className="aspect-square w-full object-cover object-top"
            />
            <div className="px-5 py-4">
              <p className="font-display text-xl tracking-[0.12em] text-fg uppercase">{host.role}</p>
              <p className="font-display text-xl tracking-[0.12em] text-fg uppercase">{host.name}</p>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
}
