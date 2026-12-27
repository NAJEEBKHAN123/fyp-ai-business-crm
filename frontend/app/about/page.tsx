import Image from "next/image";
import { CrmPreview } from "../../components/crm-preview";
import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata = { title: "About | AI Business CRM" };

export default function AboutPage() {
  return (
    <PublicSite activePath="/about">
      <main>
        <section className="relative isolate overflow-hidden bg-[#081a3b] text-white">
          <Image src="/images/architecture.jpg" alt="" fill sizes="100vw" loading="eager" className="-z-20 object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#071936]/95 via-[#102d63]/90 to-[#164fc6]/40" />
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
            <p className="mb-6 text-sm font-semibold text-blue-100">About AI Business CRM</p>
            <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-none tracking-[-.055em] sm:text-7xl">A better brief starts with a better conversation.</h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-blue-50">We’re building a CRM for software teams that need to carry the client’s original request from the first call into the project proposal.</p>
            <a href="#example" className="mt-8 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-blue-950 hover:bg-blue-50">Explore a client inquiry ↓</a>
          </div>
        </section>
        <section id="example" className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-16 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div><h2 className="max-w-md text-4xl font-semibold tracking-tight">One inquiry, from call to follow-up.</h2>
          <p className="mt-4 max-w-md text-lg leading-8 text-slate-600">Follow Harbor Studio’s request for a design approval portal. Select a stage to see what the team knows and what it still needs to ask.</p></div>
          <CrmPreview />
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[.8fr_1.2fr] md:px-10 md:py-20">
          <h2 className="max-w-sm text-4xl font-semibold tracking-tight">A request is only the beginning.</h2>
          <div className="max-w-2xl space-y-5 text-lg leading-8 text-slate-600">
            <p>A client describes a problem. A developer needs a scope. This final-year project focuses on the work between those moments: keeping the inquiry, the people involved, and the unanswered questions together.</p>
            <p>Our proposal includes AI-assisted requirements and drafts. The team, not the assistant, confirms the scope, sets prices and dates, and approves the final proposal.</p>
            <Link href="/features" className="inline-block font-semibold text-blue-700 underline underline-offset-4">See what’s available today →</Link>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 md:px-10 lg:col-span-full border-t border-blue-100 py-14 md:py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">Who we designed this for</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Small software and IT service teams often have the same person handling discovery, estimates, and customer calls. The handoff gets harder when another colleague takes over.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">For the person taking the call</h3>
              <p className="mt-3 leading-7 text-slate-700">Keep the request in the customer’s own words. A short note about a slow approval process is more useful than an early assumption that the customer needs a whole new portal.</p>
            </article>
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">For the person preparing the estimate</h3>
              <p className="mt-3 leading-7 text-slate-700">Look for decisions that still need an answer. The number of reviewers, the approval rules, and the existing tools can change the scope before anyone quotes a price.</p>
            </article>
          </div>
        </section>
      </main>
    </PublicSite>
  );
}
