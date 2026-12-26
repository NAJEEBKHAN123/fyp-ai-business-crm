import type { Metadata } from "next";
import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata: Metadata = { title: "How it works | AI Business CRM", description: "Follow the proposed CRM process from customer inquiry to reviewed requirements, proposal, and follow-up." };

const steps = [
  { number: "01", title: "Record the inquiry", detail: "Create the lead with the customer’s original request and company details." },
  { number: "02", title: "Capture what the customer needs", detail: "Turn the conversation into structured requirements and note unanswered questions." },
  { number: "03", title: "Review the requirements", detail: "An authorized employee checks and confirms the requirements before the team proceeds." },
  { number: "04", title: "Prepare a proposal draft", detail: "Use confirmed information as the basis for a draft. Staff set commercial terms and approve the final proposal." },
  { number: "05", title: "Assign follow-up", detail: "Create the next task, give it an owner, and keep it linked to the customer record." },
];

export default function WorkflowPage() {
  return (
    <PublicSite activePath="/workflow">
      <main>
        <section className="border-b border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-7 py-14 max-[640px]:px-5 max-[640px]:py-10"><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">How it works</p><h1 className="mt-4 max-w-3xl text-[clamp(38px,4.5vw,56px)] font-bold leading-[1.08] tracking-[-.04em] text-slate-950">A request becomes a proposal through a series of checks.</h1><p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">The CRM links each stage so the team can see what has been recorded, what needs review, and who owns the next action.</p></div></section>
        <section className="mx-auto grid max-w-7xl grid-cols-[1.2fr_.8fr] gap-14 px-7 py-12 max-[800px]:grid-cols-1 max-[800px]:gap-8 max-[640px]:px-5">
          <ol className="divide-y divide-slate-200 border-y border-slate-200">{steps.map((step) => <li key={step.number} className="grid grid-cols-[48px_1fr] gap-4 py-5"><span className="pt-0.5 text-[11px] font-bold text-blue-700">{step.number}</span><div><h2 className="text-sm font-bold text-slate-950">{step.title}</h2><p className="mt-2 text-[13px] leading-6 text-slate-600">{step.detail}</p></div></li>)}</ol>
          <aside className="h-fit rounded-md border border-slate-200 bg-[#f7f8fa] p-5"><p className="text-[10px] font-bold uppercase tracking-[.1em] text-blue-700">Where AI fits</p><h2 className="mt-3 text-lg font-bold leading-snug text-slate-950">AI can assist. It cannot approve.</h2><p className="mt-3 text-[13px] leading-6 text-slate-600">The proposal includes constrained assistants for requirements analysis and proposal drafting. Their output remains a suggestion until an employee reviews and approves it.</p><ul className="mt-4 grid gap-2 border-t border-slate-200 pt-4 text-xs text-slate-700"><li>• No AI-set prices or delivery dates</li><li>• Staff check customer-facing drafts</li><li>• CRM records remain useful if AI is unavailable</li></ul></aside>
        </section>
        <section className="border-t border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-7 py-9 max-[640px]:px-5"><Link href="/features" className="text-sm font-semibold text-blue-700 hover:text-blue-900">Review the feature scope →</Link></div></section>
      </main>
    </PublicSite>
  );
}
