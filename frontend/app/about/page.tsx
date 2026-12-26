import type { Metadata } from "next";
import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata: Metadata = { title: "About | AI Business CRM", description: "About the AI Business CRM final-year project and the customer workflow it is designed to support." };

const stages = ["Customer inquiry", "Lead record", "Requirements", "Proposal", "Follow-up"];

export default function AboutPage() {
  return (
    <PublicSite activePath="/about">
      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-[1fr_.8fr] items-center gap-16 px-7 py-16 max-[800px]:grid-cols-1 max-[800px]:gap-9 max-[640px]:px-5 max-[640px]:py-11">
            <div><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">About the project</p><h1 className="mt-5 max-w-2xl text-[clamp(38px,4.5vw,56px)] font-bold leading-[1.08] tracking-[-.04em] text-slate-950">Customer requests don’t stop at the first conversation.</h1><p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600">AI Business CRM is a final-year project for small software and IT service teams. It focuses on keeping a customer inquiry connected to requirements, proposal work, and follow-up.</p></div>
            <aside className="rounded-lg border border-slate-200 bg-[#f7f8fa] p-5"><div className="flex items-center justify-between border-b border-slate-200 pb-3"><h2 className="text-xs font-semibold text-slate-900">Project workflow</h2><span className="text-[9px] font-semibold uppercase tracking-[.08em] text-slate-500">5 linked stages</span></div><ol className="mt-3 grid gap-2">{stages.map((stage, index) => <li key={stage} className="flex items-center gap-3 rounded bg-white px-3 py-2.5"><span className="grid size-6 place-items-center rounded-full bg-blue-50 text-[9px] font-bold text-blue-700">{index + 1}</span><span className="text-xs font-medium text-slate-700">{stage}</span></li>)}</ol></aside>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl grid-cols-[.7fr_1.3fr] gap-16 px-7 py-16 max-[800px]:grid-cols-1 max-[800px]:gap-6 max-[640px]:px-5 max-[640px]:py-11">
          <div><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">Why build it</p><h2 className="mt-3 text-2xl font-bold leading-snug tracking-[-.03em] text-slate-950">Keep the details with the decision.</h2></div>
          <div className="max-w-3xl space-y-4 text-[14px] leading-7 text-slate-600"><p>Service teams can handle a single sales opportunity across email, notes, spreadsheets, and separate task lists. That makes it harder to see what the customer requested, what the team has confirmed, and what should happen next.</p><p>The proposed system gives those records a shared place. It is scoped to the software-service inquiry-to-proposal process; it is not intended to replace large commercial CRM suites.</p></div>
        </section>

        <section className="border-y border-slate-200 bg-[#f7f8fa]"><div className="mx-auto max-w-7xl px-7 py-14 max-[640px]:px-5">
          <div className="grid grid-cols-[.7fr_1.3fr] gap-16 max-[800px]:grid-cols-1 max-[800px]:gap-7"><div><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">Project principles</p><h2 className="mt-3 text-2xl font-bold tracking-[-.03em]">Useful before impressive.</h2></div><div className="grid grid-cols-3 gap-5 max-[700px]:grid-cols-1">{[{ title: "Connected records", text: "Keep customer, lead, and work details traceable." }, { title: "Reviewable assistance", text: "Let staff confirm requirements and proposal content." }, { title: "Human accountability", text: "People own prices, dates, approvals, and commitments." }].map((item, index) => <article key={item.title} className="border-t-2 border-blue-700 bg-white p-4"><span className="text-[10px] font-bold text-slate-400">0{index + 1}</span><h3 className="mt-3 text-sm font-semibold text-slate-900">{item.title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{item.text}</p></article>)}</div></div>
        </div></section>

        <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-7 py-12 max-[640px]:px-5"><div><h2 className="text-lg font-bold text-slate-950">See how the project works.</h2><p className="mt-1 text-sm text-slate-600">Follow an inquiry through the proposed workflow.</p></div><Link href="/workflow" className="text-sm font-semibold text-blue-700 hover:text-blue-900">View workflow →</Link></section>
      </main>
    </PublicSite>
  );
}
