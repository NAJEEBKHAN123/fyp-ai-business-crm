import Link from "next/link";
import { CrmPreview } from "../../components/crm-preview";
import { PublicSite } from "../../components/public-site";

export const metadata = { title: "About | AI Business CRM" };

const principles = [
  {
    number: "01",
    title: "Keep the client in context",
    text: "Connect a company, the people involved, and each separate project inquiry so a returning client does not feel like a stranger.",
  },
  {
    number: "02",
    title: "Preserve what was actually asked",
    text: "Store the original request with its lead. The team can return to the client’s words instead of relying on a vague summary from memory.",
  },
  {
    number: "03",
    title: "Make the next step visible",
    text: "Track where an inquiry stands and give the team a shared place to understand what has happened so far.",
  },
];

export default function AboutPage() {
  return (
    <PublicSite activePath="/about">
      <main className="bg-[#faf9f5] text-[#142e49]">
        <section className="relative overflow-hidden border-b border-[#dbe4ec]">
          <div aria-hidden="true" className="absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full border border-blue-200/70" />
          <div aria-hidden="true" className="absolute -right-12 -top-12 h-[25rem] w-[25rem] rounded-full border border-blue-200/70" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-blue-800">
                <span className="h-px w-8 bg-blue-700" /> About the project
              </p>
              <h1 className="max-w-3xl font-serif text-5xl leading-[.98] tracking-[-.045em] sm:text-6xl lg:text-7xl">
                Better software starts with <em className="text-blue-800">understanding the client.</em>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#4d6174]">
                The AI-Powered Business Operations and CRM Platform is a BS Information Technology final-year project for small and medium-sized software houses and IT service agencies. The pilot models one agency: sales staff record inquiries, project managers review proposals, and the owner oversees the pipeline.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/features" className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">Explore the features <span aria-hidden="true">→</span></Link>
                <Link href="/workflow" className="inline-flex items-center gap-2 rounded-md border border-[#b8c8d8] px-5 py-3 text-sm font-semibold text-[#24425d] transition hover:border-blue-500 hover:bg-white">See the proposed workflow</Link>
              </div>
            </div>

            <aside className="relative border-y border-[#cfdbe5] py-7 sm:px-2" aria-label="Project at a glance">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-800">The project, at a glance</p>
              <dl className="mt-5 divide-y divide-[#d9e3eb] border-y border-[#d9e3eb]">
                <div className="grid gap-1 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-5"><dt className="text-sm text-[#6c7e8f]">Built for</dt><dd className="font-semibold">Small and medium-sized software and IT firms</dd></div>
                <div className="grid gap-1 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-5"><dt className="text-sm text-[#6c7e8f]">Today</dt><dd className="font-semibold">Companies, contacts, and lead tracking</dd></div>
                <div className="grid gap-1 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-5"><dt className="text-sm text-[#6c7e8f]">Longer-term aim</dt><dd className="font-semibold">More structured, AI-assisted project intake</dd></div>
              </dl>
              <p className="mt-4 text-xs leading-5 text-[#738496]">AI-assisted requirements and proposal drafting are planned concepts, not features available in the current workspace.</p>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-blue-800">The problem we are solving</p>
              <h2 className="max-w-md font-serif text-4xl leading-tight tracking-tight sm:text-5xl">A good conversation shouldn’t disappear after the call.</h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#566c80] md:justify-self-end">
              A client explains a business problem; a software team must turn that conversation into a shared understanding of the work. When details live across email, chats, and someone’s memory, important context can get lost—especially when a colleague takes over.
            </p>
          </div>
          <div className="mt-12 grid border-y border-[#cfdbe5] md:grid-cols-3 md:divide-x md:divide-[#dbe4ec]">
            {principles.map((item) => (
              <article key={item.number} className="border-b border-[#dbe4ec] py-7 last:border-0 md:border-0 md:px-7 md:first:pl-0 md:last:pr-0">
                <p className="font-mono text-xs font-semibold tracking-wide text-blue-800">{item.number}</p>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5c7084]">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="example" className="border-y border-[#dbe4ec] bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-blue-800">A fictional client example</p>
              <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">One client. One inquiry. A clearer handoff.</h2>
              <p className="mt-5 max-w-lg leading-7 text-[#566c80]">
                Harbor Studio asks for help with design approvals. Explore how a team might capture the inquiry, identify what it still needs to learn, and plan a follow-up. This is an illustrative example, not a live customer record or an automated workflow.
              </p>
              <Link href="/workflow" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4">Read the proposed workflow <span aria-hidden="true">→</span></Link>
            </div>
            <CrmPreview />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-blue-800">Who it is for</p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">For the people who turn a client’s idea into a project.</h2>
            <p className="mt-5 max-w-xl leading-7 text-[#566c80]">The pilot models three staff roles within one agency. Their proposed responsibilities are described here. The CRM tracks sales work; it does not process payments, run payroll, or automatically send or sign contracts.</p>
          </div>
          <div className="divide-y divide-[#d7e0e8] border-y border-[#d7e0e8]">
            <article className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <h3 className="font-semibold">Sales employee</h3>
              <p className="text-sm leading-6 text-[#5c7084]">Capture the inquiry in the client’s words and keep the contact connected to their organization.</p>
            </article>
            <article className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <h3 className="font-semibold">Project manager / reviewer</h3>
              <p className="text-sm leading-6 text-[#5c7084]">Review the scope and draft, request changes, and assign work. Final approval requires explicit authority.</p>
            </article>
            <article className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <h3 className="font-semibold">Business owner / administrator</h3>
              <p className="text-sm leading-6 text-[#5c7084]">Oversee the sales pipeline, manage staff access, and review approved pricing and final proposal text.</p>
            </article>
          </div>
        </section>

        <section className="bg-[#102d49] text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-7 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-8 md:py-16">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#a9c8ee]">See the project in practice</p>
              <h2 className="font-serif text-3xl leading-tight sm:text-4xl">Start with the client record. Follow the inquiry.</h2>
              <p className="mt-3 max-w-2xl leading-7 text-[#d0dceb]">Explore the current workspace, or learn how the proposed client journey could grow beyond lead tracking.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/crm" className="rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">Open workspace →</Link>
              <Link href="/workflow" className="rounded-md border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">View workflow</Link>
            </div>
          </div>
        </section>
      </main>
    </PublicSite>
  );
}
