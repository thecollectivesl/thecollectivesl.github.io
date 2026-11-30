import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { NAV } from "@/lib/collective/data";

const cta =
  "collective-cta inline-flex min-h-11 items-center justify-center border border-accent bg-surface px-5 font-mono text-xs tracking-[0.22em] text-fg uppercase active:scale-[0.96]";

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cta}>
      {children}
    </a>
  );
}

function NavLinks({ stacked, onNavigate }: { stacked?: boolean; onNavigate: () => void }) {
  return (
    <>
      {NAV.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          onClick={onNavigate}
          activeOptions={{ exact: item.to === "/" }}
          className={
            stacked
              ? "flex min-h-11 items-center font-mono text-sm tracking-widest text-fg uppercase"
              : "collective-nav-link font-mono text-xs tracking-widest text-fg uppercase"
          }
          activeProps={{ className: "text-fg" }}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-30 border-b border-grid bg-bg/80">
      <div className="flex w-full items-center justify-between gap-4 px-4 py-3 sm:px-5">
        <Link
          to="/"
          aria-label="Go to home"
          className="collective-nav-link inline-flex min-h-11 shrink-0 items-center font-display text-sm tracking-[0.2em] text-fg uppercase"
          onClick={() => setOpen(false)}
        >
          The Collective
        </Link>
        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center text-fg lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <nav
          className="hidden min-w-0 flex-1 items-center justify-end gap-x-3 whitespace-nowrap lg:flex"
          aria-label="Primary"
        >
          <NavLinks onNavigate={() => setOpen(false)} />
        </nav>
      </div>
      {open ? (
        <nav className="flex flex-col border-t border-grid px-4 py-3 lg:hidden" aria-label="Mobile">
          <NavLinks stacked onNavigate={() => setOpen(false)} />
        </nav>
      ) : null}
    </header>
  );
}

export function Page({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-hidden text-fg">
      <div className="pointer-events-none absolute inset-0 collective-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 collective-scan mix-blend-screen" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 collective-vignette" aria-hidden="true" />
      <SiteHeader />
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 pt-8 pb-16 sm:px-8 sm:pt-12">
        {eyebrow ? (
          <p className="font-mono text-xs tracking-[0.42em] text-fg uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="collective-glow collective-page-title mt-3 font-display font-normal text-fg uppercase">
          {title}
        </h1>
        <div className="mt-8 flex flex-col gap-8">{children}</div>
      </main>
    </div>
  );
}
