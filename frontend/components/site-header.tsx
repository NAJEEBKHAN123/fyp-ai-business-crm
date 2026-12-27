"use client";

import Link from "next/link";
import { useState } from "react";

const publicPages = [
  ["Features", "/features"],
  ["Workflow", "/workflow"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader({ headline = "", activePath }: { headline?: string; activePath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#d5dfed] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" aria-label="AI Business CRM home" className={`${headline} inline-flex items-center gap-2.5 rounded text-base font-bold tracking-tight text-[#0b1f3a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0037b0]`}>
          <span aria-hidden="true" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b1f3a] text-xs font-bold text-white">AB</span>
          AI Business CRM
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {publicPages.map(([label, href]) => (
            <Link key={href} href={href} aria-current={activePath === href ? "page" : undefined} className="rounded py-2 text-sm font-semibold text-[#364764] transition hover:text-[#0037b0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0037b0] aria-[current=page]:text-[#0037b0]">{label}</Link>
          ))}
          <Link href="/crm" className="rounded-lg bg-[#1d4ed8] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0037b0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0037b0]">Sign in</Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href="/crm" className="rounded-lg bg-[#1d4ed8] px-3 py-2 text-sm font-semibold text-white hover:bg-[#0037b0]">Sign in</Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-public-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5dfed] bg-white text-lg text-[#0b1f3a] hover:bg-[#f7f9fc]"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-public-navigation" aria-label="Mobile navigation" className="border-t border-[#d5dfed] bg-white px-4 py-2 md:hidden">
          {publicPages.map(([label, href]) => (
            <Link key={href} href={href} aria-current={activePath === href ? "page" : undefined} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-[#364764] hover:bg-[#eff4ff] hover:text-[#0037b0]">{label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
