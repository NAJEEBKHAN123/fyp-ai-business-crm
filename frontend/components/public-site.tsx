import Link from "next/link";
import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export const wrap="mx-auto max-w-7xl px-3 sm:px-4 py-16 md:py-24";
export const heading="font-serif text-4xl tracking-tight md:text-5xl";
export const action="inline-block rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-800";

export function PublicSite({children}:{children:ReactNode}){
  return <div className="bg-[#faf9f5] text-[#142e49]"><SiteHeader/><main>{children}</main><SiteFooter/></div>
}

export function Intro({title,description}:{title:string;description:string}){
  return <section className="bg-[#eaf1fa]"><div className={wrap}>
    <h1 className="max-w-4xl font-serif text-5xl tracking-tight md:text-7xl">{title}</h1>
    <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-600">{description}</p>
  </div></section>
}

const services=[
  ["Websites & online stores","Help customers find your products, compare options and place an order.","Content management · Product catalogs · Checkout"],
  ["Mobile apps","Give people a simple way to book, track or manage a service from their phone.","iOS and Android · Push notifications · Account settings"],
  ["Custom software","Replace scattered spreadsheets with a shared view of orders, inventory and tasks.","Staff portals · Dashboards · API integrations"],
  ["Product design","Test a new idea with a clickable prototype before committing to development.","User flows · Interface design · Usability testing"],
];

export function Services(){
  return <section className={wrap}>
    <h2 className={heading}>What we build</h2>
    <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">{services.map(([title,copy,details])=>
      <article key={title} className="grid items-start gap-4 py-8 lg:grid-cols-[1fr_1.3fr_auto]">
        <h3 className="font-serif text-3xl tracking-tight">{title}</h3>
        <div><p className="max-w-lg text-lg text-slate-600">{copy}</p><p className="mt-3 text-sm text-slate-500">{details}</p></div>
        <Link className="font-semibold text-blue-700 hover:underline" href="/contact#inquiry">Discuss a project ↗</Link>
      </article>)}</div>
  </section>
}

export function Process(){
  return <section className="bg-blue-50"><div className={wrap}>
    <h2 className={heading}>How we work together</h2>
    <div className="mt-10 grid gap-8 md:grid-cols-3">{[
      ["Discovery","Tell us what’s slowing you down. We’ll identify who needs the software and what they need to do."],
      ["Scope and estimate","We agree on the essential features, then prepare a written estimate with deliverables and milestones."],
      ["Build and handover","Review working features as we build. Before launch, we test the main journeys and show your team how to use the product."]
    ].map(([title,text],i)=><article className="border-t-2 border-blue-600 pt-5" key={title}><h3 className="text-xl font-semibold">0{i+1} / {title}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p></article>)}</div>
  </div></section>
}
