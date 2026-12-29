import Image from "next/image";
import Link from "next/link";
import { StageTabs } from "../components/home-interactive";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

const records = [
  ["Company", "Harbor Studio", "The company asking about a possible project."],
  ["Contact", "Mira, producer", "The person to call when the scope is unclear."],
  ["Lead", "Design approval portal", "A potential project, not an approved order."],
];

export default function HomePage() {
  return (
    <div className="bg-[#faf9f5] text-[#142e49]">
      <SiteHeader activePath="/" />
      <main>
        <section className="relative isolate grid min-h-[calc(100dvh-4.5rem-1px)] items-center bg-slate-950 text-white">
          <Image src="/images/team-workspace.jpg" alt="" fill preload sizes="100vw" className="-z-20 object-cover object-[50%_64%]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/95 via-slate-950/75 to-slate-950/25" />
          <div className="mx-auto grid w-full max-w-7xl items-end gap-10 px-3 sm:px-4 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:py-24">
            <div>
            <p className="mb-6 border-l-2 border-blue-400 pl-3 text-sm font-semibold text-blue-100">CRM for software houses and IT service agencies</p>
            <h1 className="max-w-2xl font-serif text-5xl leading-none tracking-tight sm:text-7xl">From client inquiry <em className="block text-blue-200">to reviewed proposal.</em></h1>
            <p className="my-7 max-w-md text-lg leading-7 text-blue-50">Start with the client’s own words. The prototype lets you record an inquiry and track the lead. Requirements review, proposal drafting, and follow-up tasks are the next parts of the proposed workflow.</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/contact#inquiry" className="rounded-md bg-blue-700 px-5 py-3 font-semibold hover:bg-blue-800">Discuss a project →</Link>
              <a href="#example" className="underline decoration-blue-200 underline-offset-4 hover:decoration-white">Try the interactive example ↓</a>
            </div>
            </div>
            <figure className="max-w-md overflow-hidden rounded-xl border border-white/40 bg-white text-[#142e49] shadow-2xl">
              <figcaption className="flex justify-between gap-3 border-b border-blue-100 bg-blue-50 px-6 py-4 text-xs font-semibold text-blue-900"><span>Incoming inquiry</span><span>Fictional example</span></figcaption>
              <div className="px-6 py-7">
                <p className="font-semibold">Mira · Harbor Studio</p>
                <blockquote className="mt-4 font-serif text-2xl leading-tight">“Can our clients approve designs without another email thread?”</blockquote>
              </div>
              <a href="#client-story" className="block border-t border-slate-200 px-6 py-4 text-sm font-semibold text-blue-800 hover:bg-blue-50">View the client record ↓</a>
            </figure>
          </div>
        </section>
        <nav aria-label="On this page" className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-3 sm:px-4 py-1 text-sm font-semibold sm:gap-x-9">
            <span className="hidden font-normal text-slate-500 sm:inline">On this page</span>
            {[
              ["Client record", "#client-story"],
              ["Interactive demo", "#example"],
              ["Planned AI", "#planned-ai"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center text-blue-800 underline-offset-4 hover:underline focus-visible:underline">{label}</a>
            ))}
          </div>
        </nav>
        <section id="client-story" className="mx-auto grid max-w-7xl scroll-mt-16 items-center gap-9 px-3 sm:px-4 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold text-blue-700">Harbor Studio · Fictional client story</p>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">The company, the contact, and the lead.</h2>
            <p className="mt-5 max-w-md leading-7 text-slate-600">Mira speaks for Harbor Studio. Her question about design approvals becomes a lead: a possible project linked to the company. It is not yet a commitment to build a portal.</p>
            <Link href="/features" className="mt-5 inline-block font-semibold text-blue-700 hover:underline">See workspace features →</Link>
          </div>
          <article aria-label="Harbor Studio sample record" className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <header className="flex items-center gap-4 border-b border-blue-100 bg-[#eff4fc] px-5 py-5 sm:px-8">
              <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#193d75] font-serif text-xl italic text-white">Hs</span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-blue-800">Client record</p>
                <h3 className="font-serif text-2xl">Harbor Studio</h3>
              </div>
            </header>
          <dl className="divide-y divide-slate-200 px-5 sm:px-8">
            {records.map(([label, name, detail]) => (
              <div key={label} className="grid grid-cols-[5rem_1fr] gap-3 py-5">
                <dt className="pt-1 text-sm font-semibold text-blue-700">{label}</dt>
                <dd><strong className="text-xl">{name}</strong><p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p></dd>
              </div>
            ))}
          </dl>
            <a href="#example" className="flex min-h-12 items-center justify-between gap-4 border-t border-slate-200 px-5 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-50 focus-visible:bg-blue-50 sm:px-8">
              Follow this inquiry <span aria-hidden="true">↓</span>
            </a>
          </article>
        </section>
        <section id="example" className="scroll-mt-16 border-y border-blue-100 bg-[#eaf1fc]">
          <div className="mx-auto max-w-7xl px-3 sm:px-4 py-16 md:py-20">
            <p className="mb-4 text-sm font-semibold text-blue-700">Harbor Studio · Interactive example</p>
            <h2 className="font-serif text-4xl sm:text-5xl">What happens after the first email?</h2>
            <p className="mb-8 mt-4 max-w-xl leading-7 text-slate-700">Select a stage to follow this fictional conversation. The discovery and follow-up notes illustrate the team’s process; they are not live CRM records.</p>
            <StageTabs headline="" mono="font-mono" />
          </div>
        </section>
        <section id="planned-ai" className="mx-auto grid max-w-7xl scroll-mt-16 gap-6 px-3 sm:px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-sm font-semibold text-blue-700">AI assistance · Planned</p>
            <h2 className="max-w-sm font-serif text-4xl leading-tight sm:text-5xl">AI-assisted drafts.<br /><em>Human approval.</em></h2>
          </div>
          <div className="border-l-2 border-blue-200 pl-6">
            <p className="max-w-lg leading-7 text-slate-700">Two AI tools are planned. The Requirements Analyzer would identify requested features and flag missing details. After staff confirm the requirements, price, and dates, the Proposal Assistant would prepare a draft for an authorized reviewer to edit and approve.</p>
            <Link href="/workflow" className="mt-6 inline-block font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 hover:decoration-blue-700">Read the proposed workflow →</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
