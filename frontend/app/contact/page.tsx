import type { Metadata } from "next";
import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata: Metadata = { title: "Contact | AI Business CRM", description: "Contact and development project information for AI Business CRM." };

export default function ContactPage() {
  return (
    <PublicSite activePath="/contact">
      <main>
        <section className="border-b border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-7 py-14 max-[640px]:px-5 max-[640px]:py-10"><p className="text-[11px] font-semibold uppercase tracking-[.1em] text-blue-700">Contact</p><h1 className="mt-4 max-w-3xl text-[clamp(38px,4.5vw,56px)] font-bold leading-[1.08] tracking-[-.04em] text-slate-950">Get in touch about the project.</h1><p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">AI Business CRM is being developed as a final-year project. We’ll publish a contact channel here once the project team confirms the details.</p></div></section>
        <section className="mx-auto grid max-w-7xl grid-cols-[1fr_1fr] gap-6 px-7 py-12 max-[760px]:grid-cols-1 max-[640px]:px-5">
          <article className="rounded-md border border-slate-200 bg-white p-6"><span className="grid size-9 place-items-center rounded bg-blue-50 text-sm font-bold text-blue-700">01</span><h2 className="mt-5 text-base font-bold text-slate-950">Project or research questions</h2><p className="mt-2 max-w-lg text-[13px] leading-6 text-slate-600">There is no public email or contact form configured yet. This page won’t collect information until the team has an official destination for it.</p></article>
          <article className="rounded-md border border-slate-200 bg-[#f7f8fa] p-6"><span className="grid size-9 place-items-center rounded bg-slate-200 text-sm font-bold text-slate-700">02</span><h2 className="mt-5 text-base font-bold text-slate-950">Explore the CRM workspace</h2><p className="mt-2 max-w-lg text-[13px] leading-6 text-slate-600">The project’s sign-in and registration entry is inside the CRM. The workspace is still under development.</p><Link href="/crm" className="mt-5 inline-flex items-center gap-2 rounded bg-blue-700 px-4 py-3 text-xs font-semibold text-white hover:bg-blue-800">Open the CRM <span aria-hidden="true">→</span></Link></article>
        </section>
      </main>
    </PublicSite>
  );
}
