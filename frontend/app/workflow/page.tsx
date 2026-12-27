import { PageTitle, PublicSite } from "../../components/public-site";

export const metadata = { title: "Workflow | AI Business CRM" };

const steps = [
  ["Capture the inquiry", "Harbor Studio asks for a way to approve designs outside email. Record the request against the company and its studio manager."],
  ["Ask what is missing", "Who can approve a design? Can that approval be withdrawn? Keep open questions separate from confirmed requirements."],
  ["Confirm the scope", "A team member checks the answers with the studio before using them in a proposal."],
  ["Prepare the proposal", "Draft from the reviewed requirements. A person supplies the price, delivery dates, and final approval."],
  ["Agree on a follow-up", "Record who will contact the studio and when, so the conversation has a clear owner."],
];

export default function WorkflowPage() {
  return (
    <PublicSite activePath="/workflow">
      <main className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-12 md:px-10 md:py-20 lg:grid-cols-2">
        <PageTitle label="Proposed workflow" title="Follow Harbor Studio’s inquiry.">An example of how a request for a client portal moves from the first conversation to a reviewed proposal.</PageTitle>
        <ol className="border-t border-[#bccce6]">
          {steps.map(([title, detail], index) => (
            <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#d9e3f1] py-5">
              <span className="font-mono text-[#254cc4]">{String(index + 1).padStart(2, "0")}</span>
              <div><h2 className="text-xl font-semibold">{title}</h2><p className="mt-2 leading-relaxed text-[#50617d]">{detail}</p></div>
            </li>
          ))}
        </ol>
        <section className="lg:col-span-full border-t border-blue-100 py-14 md:py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">What changes after discovery?</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Consider two possible answers from Harbor Studio. Both start with the same email, but they lead to different project briefs.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">If one manager approves</h3>
              <p className="mt-3 leading-7 text-slate-700">The brief can describe a single reviewer, a decision, and a notification back to the designer. Staff still need to confirm what happens if a design changes after approval.</p>
            </article>
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">If several clients must agree</h3>
              <p className="mt-3 leading-7 text-slate-700">The team needs to ask whether reviews happen in order, who can reject a design, and how conflicting feedback is resolved. Those questions belong in discovery, not in a promised delivery date.</p>
            </article>
          </div>
        </section>
      </main>
    </PublicSite>
  );
}
