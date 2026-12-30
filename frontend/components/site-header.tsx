"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const routes = {"/":"Home","/services":"Services","/portfolio":"Portfolio","/about":"About","/contact":"Contact"};

export function SiteHeader() {
  const path = usePathname();
  const [open,setOpen] = useState(false);
  return <header className="sticky top-0 z-30 border-b border-white/10 bg-[#102d49] text-white">
    <div className="relative mx-auto flex h-18 max-w-7xl items-center justify-between px-3 sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <Link href="/" className="flex items-center gap-3 font-serif text-xl tracking-tight">
        <span className="grid size-10 place-items-center rounded-md border border-blue-300/40 bg-blue-600 font-serif italic">N</span>Northline Studio
      </Link>
      <button aria-expanded={open} aria-controls="navigation" className="rounded-lg border border-slate-200 px-3 py-2 lg:hidden" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</button>
      <nav id="navigation" className={(open?"flex":"hidden")+" absolute inset-x-0 top-full flex-col gap-5 bg-[#102d49] p-6 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:rounded-lg lg:border lg:border-white/10 lg:bg-white/5 lg:p-1 lg:shadow-none"}>
        {Object.entries(routes).map(([href,title])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={path===href?"page":undefined} className="rounded-md px-3.5 py-2.5 text-sm font-medium text-blue-100 hover:bg-white/10 aria-[current=page]:bg-white aria-[current=page]:text-[#133653]">{title}</Link>)}
        <Link href="/consultation" onClick={()=>setOpen(false)} className="rounded-md bg-blue-100 px-4 py-3 text-sm font-semibold text-[#102d49] hover:bg-white lg:absolute lg:right-4">Request a consultation ↗</Link>
      </nav>
    </div>
  </header>;
}
