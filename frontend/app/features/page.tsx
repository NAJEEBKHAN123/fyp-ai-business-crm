import type { Metadata } from "next";
import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata: Metadata = { title: "Features | AI Business CRM", description: "Explore customer, lead, requirements, proposal, and follow-up capabilities in the AI Business CRM proposal." };

const groups = [
  { number: "01", label: "CRM", title: "Customer and lead management", text: "Create company, contact, and lead records. Keep the original inquiry attached and track its pipeline stage." },
  { number: "02", label: "Discovery", title: "Requirements capture and review", text: "Organize customer needs, surface missing details, and let an employee confirm the requirements." },
  { number: "03", label: "Proposal", title: "Drafts based on reviewed context", text: "Use confirmed requirements to prepare proposal content. Staff provide prices, delivery dates, and commitments." },
  { number: "04", label: "Coordination", title: "Tasks and customer follow-up", text: "Record a next action with an owner and due date, linked to the customer and lead." },
  { number: "05", label: "AI assistance", title: "Suggestions, never final authority", text: "The proposal includes two constrained AI assistants for requirements analysis and proposal drafting. Staff review their outputs." },
];

export default function FeaturesPage() {
  return (
    <PublicSite activePath="/features">
      <main>
        <section className="border-b border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-7 py-14 max-[640px]:px-5 max-[640px]:py-10"><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">Platform overview</p><h1 className="mt-4 max-w-3xl text-[clamp(38px,4.5vw,56px)] font-bold leading-[1.08] tracking-[-.04em] text-slate-950">Features for the work around a customer request.</h1><p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">The system combines CRM foundations with the requirements-to-proposal process described in the project proposal.</p></div></section>
        <section className="mx-auto max-w-7xl px-7 py-12 max-[640px]:px-5">
          <div className="grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">{groups.map((feature) => <article key={feature.number} className="grid grid-cols-[48px_1fr] gap-4 rounded-md border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-[0_8px_25px_rgba(15,23,42,.06)]"><span className="grid size-9 place-items-center rounded bg-blue-50 text-[10px] font-bold text-blue-700">{feature.number}</span><div><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-[14px] font-bold text-slate-950">{feature.title}</h2><span className="rounded-sm bg-slate-100 px-2 py-1 text-[9px] font-semibold uppercase tracking-[.06em] text-slate-600">{feature.label}</span></div><p className="mt-2 text-[13px] leading-6 text-slate-600">{feature.text}</p></div></article>)}</div>
          <p className="mt-5 text-[11px] leading-5 text-slate-500">This is the proposal scope. The implementation is in progress; features shown here are not all available in the current prototype.</p>
        </section>
        <section className="border-y border-slate-200 bg-slate-900 text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-7 py-9 max-[640px]:px-5"><div><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-blue-200">A core design rule</p><h2 className="mt-2 text-xl font-semibold">The employee reviews before customer-facing work moves forward.</h2></div><Link href="/workflow" className="rounded border border-white/30 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10">See the workflow →</Link></div></section>
      </main>
    </PublicSite>
  );
}
