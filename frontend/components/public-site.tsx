import Link from "next/link";
import type { ReactNode } from "react";

const pages = [
  ["Home", "/"],
  ["About", "/about"],
  ["Features", "/features"],
  ["How it works", "/workflow"],
  ["Contact", "/contact"],
] as const;

function PublicHeader({ activePath }: { activePath: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-8 px-7 max-[720px]:h-[68px] max-[720px]:px-5">
        <Link href="/" className="group flex items-center gap-3" aria-label="AI Business CRM home">
          <span className="grid h-10 w-[52px] place-items-center rounded bg-blue-700 text-[11px] font-extrabold tracking-[.08em] text-white transition group-hover:bg-blue-800">CRM</span>
          <span className="leading-tight">
            <span className="block text-[14px] font-bold tracking-[-.02em] text-slate-950">AI Business CRM</span>
            <span className="mt-1 block text-[10px] font-medium text-slate-500">Customer workflow platform</span>
          </span>
        </Link>

        <nav className="flex h-full items-center gap-7 max-[720px]:hidden" aria-label="Main navigation">
          {pages.map(([label, href]) => (
            <Link key={href} href={href} aria-current={activePath === href ? "page" : undefined} className={`relative flex h-full items-center text-[13px] transition hover:text-blue-700 ${activePath === href ? "font-semibold text-slate-950 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-blue-700" : "font-medium text-slate-600"}`}>
              {label}
            </Link>
          ))}
          <Link href="/crm" className="rounded bg-blue-700 px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-blue-800">Sign in</Link>
        </nav>

        <details className="relative hidden max-[720px]:block">
          <summary className="cursor-pointer list-none rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800">Menu <span aria-hidden="true">⌄</span></summary>
          <nav className="absolute top-[calc(100%+10px)] right-0 z-20 grid min-w-48 gap-1 rounded-md border border-slate-200 bg-white p-2 shadow-xl" aria-label="Mobile navigation">
            {pages.map(([label, href]) => <Link key={href} href={href} aria-current={activePath === href ? "page" : undefined} className={`rounded px-3 py-2.5 text-sm ${activePath === href ? "bg-blue-50 font-semibold text-blue-800" : "text-slate-700 hover:bg-slate-50"}`}>{label}</Link>)}
            <Link href="/crm" className="mt-1 rounded bg-blue-700 px-3 py-2.5 text-sm font-semibold text-white">Sign in</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-[1.4fr_1fr_1fr] gap-10 px-7 py-10 max-[640px]:grid-cols-1 max-[640px]:gap-7 max-[640px]:px-5">
        <div>
          <Link href="/" className="text-sm font-semibold text-slate-900">AI Business CRM</Link>
          <p className="mt-2 max-w-xs text-xs leading-5 text-slate-600">A customer-workflow project for software and IT service teams.</p>
        </div>
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[.1em] text-slate-500">Explore</h2>
          <div className="mt-3 grid gap-2 text-xs text-slate-700">
            <Link className="hover:text-blue-700" href="/about">About the project</Link>
            <Link className="hover:text-blue-700" href="/features">CRM features</Link>
            <Link className="hover:text-blue-700" href="/workflow">How it works</Link>
          </div>
        </div>
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[.1em] text-slate-500">Workspace</h2>
          <div className="mt-3 grid gap-2 text-xs text-slate-700">
            <Link className="hover:text-blue-700" href="/contact">Contact</Link>
            <Link className="hover:text-blue-700" href="/crm">Sign in to CRM</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-7 py-4 text-[10px] text-slate-500 max-[640px]:px-5">
          <span>Final-year project · AI-assisted, human-reviewed workflow</span>
          <span>© {new Date().getFullYear()} AI Business CRM</span>
        </div>
      </div>
    </footer>
  );
}

export function PublicSite({ activePath, children }: { activePath: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f7f8fa] font-sans text-slate-900">
      <PublicHeader activePath={activePath} />
      {children}
      <PublicFooter />
    </div>
  );
}
