"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const pages = [["Home", "/"], ["Features", "/features"], ["Workflow", "/workflow"], ["About", "/about"], ["Contact", "/contact"]] as const;

export function SiteHeader({ headline = "", activePath }: { headline?: string; activePath?: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = pages.map(([label, href]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={activePath === href ? "page" : undefined}
      className="flex min-h-11 items-center rounded-md px-3.5 text-sm font-medium text-[#d7e5f5] transition hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-[#133653] aria-[current=page]:shadow-sm lg:min-h-10">
      {label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#102d49]/95 text-white shadow-[0_8px_24px_-20px_rgba(7,28,54,.8)] backdrop-blur-md"
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={(event) => { if (open && event.key === "Escape") { setOpen(false); toggle.current?.focus(); } }}>
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-3 sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={() => setOpen(false)} aria-label="AI Business CRM home" className={`flex w-fit items-center gap-3 text-white ${headline}`}>
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-md border border-blue-300/40 bg-blue-600 font-serif text-lg italic">AB</span>
          <span className="font-serif text-lg tracking-tight sm:text-xl">AI Business CRM</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-1 lg:flex">{navigation}</nav>
        <div className="flex shrink-0 items-center gap-2 lg:justify-self-end">
          <Link href="/crm" className="inline-flex min-h-10 items-center gap-2 rounded-md bg-blue-100 px-4 text-sm font-semibold text-[#102d49] transition hover:bg-white">Staff sign-in <span aria-hidden="true">→</span></Link>
          <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="public-menu" className="relative grid size-10 place-items-center rounded-md border border-white/25 text-white hover:bg-white/10 lg:hidden">
            <span aria-hidden="true" className={`absolute h-0.5 w-5 bg-current transition-transform ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span aria-hidden="true" className={`absolute h-0.5 w-5 bg-current transition-transform ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </div>
      <nav id="public-menu" aria-label="Mobile primary" hidden={!open} className="absolute inset-x-3 top-full mt-2 max-h-[70dvh] overflow-y-auto rounded-lg border border-white/15 bg-[#102d49] p-2 shadow-xl sm:left-auto sm:right-6 sm:w-72 lg:hidden">{navigation}</nav>
    </header>
  );
}
