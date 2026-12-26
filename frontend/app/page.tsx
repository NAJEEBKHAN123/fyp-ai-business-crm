import Link from "next/link";
import { CrmPreview } from "../components/crm-preview";
import { PublicSite } from "../components/public-site";

const features = [
  { label: "01", kind: "customer", title: "Customer records", text: "Companies and contacts stay linked to the work they are discussing." },
  { label: "02", kind: "pipeline", title: "Lead pipeline", text: "Track each inquiry through the stages your service team uses." },
  { label: "03", kind: "requirements", title: "Requirements review", text: "Carry confirmed customer needs into proposal drafting." },
  { label: "04", kind: "followup", title: "Tasks and follow-up", text: "Give the next action an owner and keep it with the customer record." },
];

function FeaturePreview({ kind }: { kind: string }) {
  if (kind === "customer") return <div className="flex h-[62px] items-center gap-3 rounded border border-slate-200 bg-slate-50 px-3"><span className="grid size-8 place-items-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-800">CR</span><span className="min-w-0"><b className="block truncate text-[10px] text-slate-800">Customer record</b><small className="mt-1 block text-[9px] text-slate-500">Company · contact · leads</small></span><span className="ml-auto text-xs text-blue-700">↗</span></div>;
  if (kind === "pipeline") return <div className="flex h-[62px] items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3"><span className="rounded bg-slate-200 px-2 py-1 text-[8px] font-semibold text-slate-700">New</span><span className="text-[9px] text-slate-400">→</span><span className="rounded bg-blue-100 px-2 py-1 text-[8px] font-semibold text-blue-800">Review</span><span className="text-[9px] text-slate-400">→</span><span className="rounded bg-slate-200 px-2 py-1 text-[8px] font-semibold text-slate-700">Proposal</span></div>;
  if (kind === "requirements") return <div className="grid h-[62px] content-center gap-2 rounded border border-slate-200 bg-slate-50 px-3"><span className="flex items-center gap-2 text-[9px] text-slate-700"><i className="grid size-3 place-items-center rounded border border-blue-600 bg-blue-600 text-[8px] text-white">✓</i>Requirements captured</span><span className="flex items-center gap-2 text-[9px] text-slate-500"><i className="size-3 rounded border border-slate-300 bg-white" />Employee review</span></div>;
  return <div className="flex h-[62px] items-center gap-3 rounded border border-slate-200 bg-slate-50 px-3"><span className="grid size-8 place-items-center rounded bg-amber-100 text-xs text-amber-800">✓</span><span className="min-w-0"><b className="block truncate text-[10px] text-slate-800">Follow up with customer</b><small className="mt-1 block text-[9px] text-slate-500">Assigned task · due date</small></span></div>;
}

export default function HomePage() {
  return (
    <PublicSite activePath="/">
      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-[.9fr_1.1fr] items-center gap-12 px-7 py-[76px] max-[900px]:grid-cols-[.86fr_1.14fr] max-[900px]:gap-6 max-[900px]:py-12 max-[760px]:grid-cols-1 max-[760px]:gap-10 max-[640px]:px-5 max-[640px]:py-11">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">For software and IT service teams</p>
              <h1 className="mt-5 text-[clamp(40px,5vw,62px)] font-bold leading-[1.08] tracking-[-.045em] text-slate-950 max-[900px]:text-[34px] max-[760px]:text-[clamp(40px,9vw,54px)]">From first inquiry to proposal, <span className="text-blue-700">one connected CRM.</span></h1>
              <p className="mt-5 max-w-lg text-[15px] leading-7 text-slate-600">Capture leads, organize requirements, prepare proposal drafts, and assign follow-up tasks for your software or IT service team.</p>
              <div className="mt-7 flex flex-wrap items-center gap-4"><Link href="/crm" className="rounded bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">View the CRM workspace <span aria-hidden="true">→</span></Link><Link href="/workflow" className="px-1 py-3 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-blue-700">How it works</Link></div>
            </div>
            <div className="min-w-0"><CrmPreview /></div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-[#f7f8fa]">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-slate-200 px-7 py-5 max-[640px]:grid-cols-1 max-[640px]:divide-x-0 max-[640px]:divide-y max-[640px]:px-5">
            <div className="px-5 first:pl-0 max-[640px]:py-3 max-[640px]:pl-0"><span className="text-[10px] font-bold uppercase tracking-[.09em] text-slate-500">Built for</span><p className="mt-1 text-xs font-semibold text-slate-800">Software and IT service teams</p></div>
            <div className="px-5 max-[640px]:py-3 max-[640px]:pl-0"><span className="text-[10px] font-bold uppercase tracking-[.09em] text-slate-500">Organizes</span><p className="mt-1 text-xs font-semibold text-slate-800">The inquiry-to-proposal workflow</p></div>
            <div className="px-5 max-[640px]:py-3 max-[640px]:pl-0"><span className="text-[10px] font-bold uppercase tracking-[.09em] text-slate-500">AI approach</span><p className="mt-1 text-xs font-semibold text-slate-800">Suggestions reviewed by employees</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-7 py-16 max-[640px]:px-5 max-[640px]:py-11">
          <div className="flex items-end justify-between gap-8 max-[700px]:block"><div><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">What the platform covers</p><h2 className="mt-3 text-3xl font-bold tracking-[-.035em] text-slate-950">The details your team needs, in one place.</h2></div><Link href="/features" className="shrink-0 text-sm font-semibold text-blue-700 hover:text-blue-900 max-[700px]:mt-4 max-[700px]:inline-block">Explore all features →</Link></div>
          <p className="mt-3 text-xs text-slate-500">Illustrative examples of the records and workflow in the proposal.</p>
          <div className="mt-6 grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">{features.map((feature) => <article key={feature.label} className="rounded-md border border-slate-200 bg-white p-4 shadow-[0_2px_6px_rgba(15,23,42,.03)] transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_8px_22px_rgba(15,23,42,.07)]"><div className="flex items-center justify-between"><span className="text-[10px] font-bold text-blue-700">{feature.label}</span><span className="text-[9px] font-medium uppercase tracking-[.06em] text-slate-400">CRM</span></div><div className="mt-3"><FeaturePreview kind={feature.kind} /></div><h3 className="mt-4 text-sm font-semibold text-slate-950">{feature.title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{feature.text}</p></article>)}</div>
        </section>

        <section className="bg-slate-900 text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-7 py-10 max-[640px]:px-5"><div><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-blue-200">Human review stays in the workflow</p><h2 className="mt-2 text-xl font-semibold tracking-[-.02em]">AI can draft. Your team checks and decides.</h2></div><Link href="/about" className="rounded border border-white/30 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10">About the project <span aria-hidden="true">→</span></Link></div>
        </section>
      </main>
    </PublicSite>
  );
}
