import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PublicSite({ activePath, children }: { activePath: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#eff5ff] via-white to-white font-sans text-[#101e40] antialiased">
      <a href="#public-content" className="sr-only focus:not-sr-only">Skip to content</a>
      <SiteHeader activePath={activePath} />
      <div id="public-content">{children}</div>
      <SiteFooter />
    </div>
  );
}

export function PageTitle({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <header className="max-w-3xl">
      <p className="mb-5 border-l-4 border-blue-600 pl-3 text-sm font-semibold text-blue-800">{label}</p>
      <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-.055em] md:text-7xl">{title}</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#50617d]">{children}</p>
    </header>
  );
}
