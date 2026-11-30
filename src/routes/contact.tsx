import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ExternalLink, Page } from "@/components/site-shell";
import { CONTACT_EMAIL, HUB, SOUNDCLOUD } from "@/lib/collective/data";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — The Collective" }] }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const sl = String(form.get("sl") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const body = encodeURIComponent(`Name: ${name}\nSecond Life: ${sl}\n\n${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=The%20Collective&body=${body}`;
    setSent(true);
  }

  return (
    <Page eyebrow="Uplink" title="Contact">
      <p className="max-w-2xl font-mono text-sm leading-relaxed text-fg">
        Best way to reach us is in-world. Drop a notecard, hop on voice, or teleport to the hub. You can
        also leave a note below — it opens in your email app so you can send it to us.
      </p>
      <div className="flex flex-wrap gap-3">
        <ExternalLink href={HUB}>Teleport to the hub</ExternalLink>
        <ExternalLink href={SOUNDCLOUD}>SoundCloud</ExternalLink>
      </div>
      <form onSubmit={submit} className="grid max-w-lg gap-4 border border-grid bg-surface/80 p-5">
        <label className="grid gap-2 font-mono text-xs tracking-[0.18em] text-fg uppercase">
          Name
          <input
            name="name"
            required
            className="min-h-11 border border-grid bg-bg px-3 font-mono text-sm tracking-normal text-fg normal-case outline-none focus:border-accent"
          />
        </label>
        <label className="grid gap-2 font-mono text-xs tracking-[0.18em] text-fg uppercase">
          Second Life name
          <input
            name="sl"
            className="min-h-11 border border-grid bg-bg px-3 font-mono text-sm tracking-normal text-fg normal-case outline-none focus:border-accent"
          />
        </label>
        <label className="grid gap-2 font-mono text-xs tracking-[0.18em] text-fg uppercase">
          Message
          <textarea
            name="message"
            required
            rows={5}
            className="border border-grid bg-bg px-3 py-3 font-mono text-sm tracking-normal text-fg normal-case outline-none focus:border-accent"
          />
        </label>
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center border border-accent bg-accent px-5 font-mono text-xs tracking-[0.22em] text-bg uppercase transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          Compose message
        </button>
        {sent ? (
          <p className="font-mono text-sm text-fg">
            If your mail app opened, send it when you’re ready. Otherwise, find us in Second Life.
          </p>
        ) : null}
      </form>
    </Page>
  );
}
