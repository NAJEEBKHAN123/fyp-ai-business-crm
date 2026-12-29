import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata = { title: "Workflow | AI Business CRM" };

const stages = [
  {
    number: "01",
    title: "Record the inquiry",
    phase: "INQUIRY",
    detail: "Mira asks how clients can approve designs without another email thread. Sales keeps her original wording.",
    output: "The original client request",
  },
  {
    number: "02",
    title: "Create the lead",
    phase: "LEAD",
    detail: "Link the design portal opportunity to Harbor Studio and name the employee responsible.",
    output: "A company-linked opportunity",
  },
  {
    number: "03",
    title: "Identify missing details",
    phase: "AI REQUIREMENTS ANALYSIS",
    detail: "The proposed analyzer would separate requested features from questions. Mira asked for approvals but did not specify who can approve.",
    output: "Suggested requirements and questions",
  },
  {
    number: "04",
    title: "Confirm the requirements",
    phase: "STAFF REVIEW",
    detail: "Sales asks Mira who signs off and whether a decision can be reversed. Staff confirm her answers before using them in the brief.",
    output: "A checked scope",
  },
  {
    number: "05",
    title: "Approve the estimate",
    phase: "ESTIMATE",
    detail: "Staff assess the work and supply the approved price and delivery assumptions. The model does not invent either.",
    output: "Staff-approved estimate inputs",
  },
  {
    number: "06",
    title: "Prepare the draft",
    phase: "AI PROPOSAL DRAFTING",
    detail: "The proposed assistant would use the confirmed brief and estimate to draft deliverables, assumptions, and milestones.",
    output: "An editable proposal",
  },
  {
    number: "07",
    title: "Review before sharing",
    phase: "MANAGER REVIEW",
    detail: "An authorized reviewer checks the draft against the agreed scope and requests edits or approves it. Staff decide what to send.",
    output: "A reviewed proposal",
  },
  {
    number: "08",
    title: "Follow up and close",
    phase: "FOLLOW-UP",
    detail: "Assign the next client conversation and a due date. When Harbor Studio makes its decision, mark the lead won or lost.",
    output: "A follow-up owner and recorded outcome",
  },
];

const discoveryQuestions = [
  "Who needs to review a design before it is approved?",
  "Can an approval be changed after new feedback arrives?",
  "Should reviewers respond in sequence or at the same time?",
  "What should happen when two reviewers disagree?",
];

export default function WorkflowPage() {
  return (
    <PublicSite activePath="/workflow">
      <main className="bg-[#faf9f5] text-[#142e49]">
        <section className="relative overflow-hidden border-b border-[#dbe4ec]">
          <div aria-hidden="true" className="absolute -right-32 -top-36 h-[32rem] w-[32rem] rounded-full border border-blue-200/70" />
          <div aria-hidden="true" className="absolute -right-16 -top-20 h-[24rem] w-[24rem] rounded-full border border-blue-200/70" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-blue-800">
                <span className="h-px w-8 bg-blue-700" /> The client journey
              </p>
              <h1 className="max-w-3xl font-serif text-5xl leading-[.98] tracking-[-.045em] sm:text-6xl lg:text-7xl">
                From first inquiry to a <em className="text-blue-800">clear next step.</em>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#4d6174]">
                A practical example of how a small software team can handle a client request—from the first inquiry to a proposal someone has actually reviewed.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/features" className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">
                  See workspace features <span aria-hidden="true">→</span>
                </Link>
                <span className="text-sm text-[#617487]">Proposed workflow · fictional client</span>
              </div>
            </div>

            <aside className="relative rounded-lg border border-[#d4dfeb] bg-white p-6 shadow-[0_20px_55px_-40px_rgba(20,46,73,.45)] sm:p-8" aria-label="Illustrative client request">
              <div className="flex items-start justify-between gap-4 border-b border-[#e7edf2] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-800">A request comes in</p>
                  <h2 className="mt-2 font-serif text-2xl">Harbor Studio</h2>
                  <p className="mt-1 text-sm text-[#64778a]">Mira · Client producer</p>
                </div>
                <span className="rounded-sm bg-[#edf3fb] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-blue-900">Example</span>
              </div>
              <blockquote className="py-6 font-serif text-[1.3rem] leading-8 text-[#203c57]">
                “We need one place where our clients can review designs and everyone can see what was approved.”
              </blockquote>
              <div className="flex items-center gap-3 border-t border-[#e7edf2] pt-5 text-sm text-[#566c80]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8f0fb] font-semibold text-blue-900">1</span>
                <span>One request. Several things to clarify.</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <div className="mb-12 grid gap-5 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-blue-800">The process, step by step</p>
              <h2 className="max-w-md font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Good projects begin with good questions.</h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-[#566c80] md:justify-self-end">
              The CRM helps the team keep client and inquiry context together. Discovery, scoping, pricing, and commitments remain conversations led and checked by people.
            </p>
          </div>

          <ol className="border-y border-[#cfdbe5]">
            {stages.map((stage, index) => (
              <li key={stage.number} className="grid gap-5 border-b border-[#dbe4ec] py-7 last:border-0 md:grid-cols-[5.5rem_minmax(0,1fr)_minmax(13rem,.55fr)] md:gap-8 md:py-9">
                <div className="flex items-center gap-3 md:block">
                  <span className="font-mono text-sm font-semibold tracking-wide text-blue-800">{stage.number}</span>
                  {index < stages.length - 1 && <span className="h-px w-8 bg-blue-200 md:hidden" />}
                </div>
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#75879a]">{stage.phase}</p>
                  <h3 className="font-serif text-2xl leading-tight sm:text-[1.75rem]">{stage.title}</h3>
                  <p className="mt-3 max-w-2xl leading-7 text-[#566c80]">{stage.detail}</p>
                </div>
                <div className="md:border-l md:border-[#dbe4ec] md:pl-6 md:pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#75879a]">What you leave with</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-[#24425d]">{stage.output}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs leading-5 text-[#718296]">The workspace supports lead tracking today. AI analysis, reviewed proposal drafts, and assigned follow-up tasks are planned.</p>
        </section>

        <section className="border-y border-[#dbe4ec] bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-20 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-blue-800">Discovery in practice</p>
              <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">One request can mean two very different projects.</h2>
              <p className="mt-5 max-w-lg leading-7 text-[#566c80]">The first email is a starting point—not a specification. A few careful questions can change the scope, effort, and solution entirely.</p>
            </div>
            <div className="grid gap-0 divide-y divide-[#dbe4ec] border-y border-[#dbe4ec]">
              <article className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-7">
                <h3 className="font-semibold text-[#183853]">One approver</h3>
                <p className="leading-7 text-[#566c80]">The brief may need a single reviewer, a decision record, and a notification to the designer. The team still confirms what happens if a design changes after approval.</p>
              </article>
              <article className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-7">
                <h3 className="font-semibold text-[#183853]">Several approvers</h3>
                <p className="leading-7 text-[#566c80]">The team must clarify review order, who can reject a design, and how conflicting feedback is resolved. Those answers can change the project substantially.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-blue-800">Questions worth asking</p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Before anyone estimates the work.</h2>
            <p className="mt-5 max-w-md leading-7 text-[#566c80]">Clear requirements protect both the client and the delivery team. Keep questions separate from confirmed decisions.</p>
          </div>
          <ul className="divide-y divide-[#d7e0e8] border-y border-[#d7e0e8]">
            {discoveryQuestions.map((question, index) => (
              <li key={question} className="flex gap-5 py-5 text-[#304b65]">
                <span className="font-mono text-xs font-semibold text-blue-800">Q{index + 1}</span>
                <span className="leading-6">{question}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#102d49] text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-7 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-8 md:py-16">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#a9c8ee]">Start with what works today</p>
              <h2 className="font-serif text-3xl leading-tight sm:text-4xl">Keep the client context. Make the next conversation count.</h2>
              <p className="mt-3 max-w-2xl leading-7 text-[#d0dceb]">Explore the current customer and lead tracking features, then see which parts of this workflow are planned for later.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/crm" className="rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">Open workspace →</Link>
              <Link href="/features" className="rounded-md border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Explore features</Link>
            </div>
          </div>
        </section>
      </main>
    </PublicSite>
  );
}
