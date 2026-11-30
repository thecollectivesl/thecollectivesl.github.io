import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Page } from "@/components/site-shell";
import { CALENDAR } from "@/lib/collective/data";

export const Route = createFileRoute("/calendar")({
  head: () => ({ meta: [{ title: "Calendar — The Collective" }] }),
  component: CalendarPage,
});

function CalendarPage() {
  return (
    <Page eyebrow="Schedule" title="Calendar">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        The Collective DJ schedule — live from the club board. If the embed is blocked on your device,
        open it in a new tab.
      </p>
      <div>
        <ExternalLink href={CALENDAR}>Open full schedule</ExternalLink>
      </div>
      <div className="overflow-hidden border border-grid bg-surface">
        <iframe
          title="The Collective DJ Schedule"
          src={CALENDAR}
          className="h-[70vh] min-h-[480px] w-full bg-bg"
        />
      </div>
    </Page>
  );
}
