"use client";
import Link from "next/link";
import { routes } from "./site-header";

export function SiteFooter(){
  return <footer className="bg-[#102d49] text-white">
    <div className="mx-auto grid max-w-7xl gap-9 px-5 py-14 sm:grid-cols-[2fr_1fr_1fr]">
      <div><Link href="/" className="font-serif text-3xl tracking-tight">Northline Studio</Link>
        <p className="mt-3 max-w-xs leading-7 text-slate-300">Websites, mobile apps and custom software for growing businesses.</p></div>
      <nav aria-label="Footer" className="grid gap-3">{Object.entries(routes).map(([href,title])=><Link key={href} className="hover:underline" href={href}>{title}</Link>)}</nav>
      <div className="space-y-4"><p className="font-semibold">Have a project in mind?</p><Link href="/consultation" className="text-blue-300 hover:underline">Request a consultation ↗</Link></div>
    </div>
  </footer>
}
