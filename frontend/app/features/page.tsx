import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata = { title: "Features | AI Business CRM" };

const planned = [
  ["AI Requirements Analyzer", "Identify features the client explicitly requested and flag missing details for staff to clarify."],
  ["AI Proposal Assistant", "Prepare a first draft from reviewed requirements. Staff set the price, delivery dates, and final wording."],
  ["Management reports", "Summarize leads, proposals, and outstanding tasks for the business owner."],
  ["Follow-up tasks", "Give each follow-up an owner, due date, priority, and progress status."],
];

export default function FeaturesPage() {
  return (
    <PublicSite activePath="/features">
      <main className="bg-[#faf9f5] text-[#142e49]">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-5 text-sm font-semibold text-blue-800">Workspace features</p>
            <h1 className="font-serif text-5xl leading-none tracking-tight lg:text-7xl">One client.<br /><em className="text-blue-800">Many conversations.</em></h1>
            <p className="my-6 max-w-md text-lg leading-7 text-slate-700">Keep track of who called, what they asked for, and where each project stands. A returning client doesn’t have to start from scratch.</p>
            <Link href="/crm" className="inline-flex rounded-md bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Open workspace →</Link>
          </div>
          <figure className="overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm">
            <figcaption className="bg-[#142e49] px-6 py-5 text-sm text-blue-100">Client file · Fictional example</figcaption>
            <div className="p-6 sm:p-8">
              <h2 className="font-serif text-3xl">Harbor Studio</h2>
              <p className="mt-1 text-slate-600">Mira · Client producer</p>
              <dl className="mt-7 divide-y divide-blue-100 border-y border-blue-100">
                {[["Design approval portal", "Requirements gathering"], ["Inventory tool", "New inquiry"]].map(([project, stage]) => (
                  <div key={project} className="flex flex-wrap items-center justify-between gap-2 py-4">
                    <dt className="font-semibold">{project}</dt>
                    <dd className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">{stage}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </figure>
        </section>
        <section className="border-y border-blue-100 bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-3 md:py-16">
            <h2 className="font-serif text-4xl">Available today</h2>
            <div><h3 className="text-xl font-semibold">Customer records</h3><p className="mt-3 leading-7 text-slate-600">Record the customer company when creating a lead. The backend also supports company contacts and staff-entered interaction notes.</p></div>
            <div><h3 className="text-xl font-semibold">Lead tracking</h3><p className="mt-3 leading-7 text-slate-600">Save each inquiry in the client’s words and update its stage. Two projects for the same client can move at different speeds.</p></div>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[2fr_3fr] md:gap-16">
          <div>
            <p className="text-sm font-semibold text-blue-800">Planned · Not yet available</p>
            <h2 className="my-4 font-serif text-4xl">From inquiry to proposal.</h2>
            <Link href="/workflow" className="font-semibold text-blue-800 underline decoration-blue-300 underline-offset-4">Explore the proposed workflow →</Link>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {planned.map(([name, detail]) => (
              <div key={name} className="py-5"><dt className="text-lg font-semibold">{name}</dt><dd className="mt-1 leading-7 text-slate-600">{detail}</dd></div>
            ))}
          </dl>
        </section>
      </main>
    </PublicSite>
  );
}
