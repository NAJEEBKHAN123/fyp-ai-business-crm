import Link from "next/link";
import { PublicSite } from "../../components/public-site";
import ServiceExplorer from "./service-explorer";

export const metadata = {
  title: "Services | Northline Studio",
  description: "Explore websites, online stores, mobile apps, custom software and product design with examples from Northline Studio.",
};

const steps = [
  ["Tell us what’s difficult", "Show us where customers get stuck or where your team spends time repeating the same task."],
  ["Choose a first release", "Together we’ll separate the essentials from later ideas and agree on deliverables, costs and milestones."],
  ["Review before launch", "Try the key tasks yourself, give feedback and walk through how to manage the finished product."],
];

export default function Page() {
  return (
    <PublicSite>
      <div className="bg-white font-sans text-[#0a2041]">
        <section className="bg-linear-to-b from-[#edf4ff] to-white">
          <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-20">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.18em] text-blue-700"><span className="h-0.5 w-9 bg-blue-600"/>Our services</p>
            <div className="mt-5 grid items-end gap-5 lg:grid-cols-[1.6fr_1fr]">
              <h1 className="text-5xl font-semibold leading-[1.03] tracking-[-.06em] sm:text-7xl lg:text-[5.25rem]">What can we <em className="font-serif font-normal text-blue-600">build?</em></h1>
              <p className="max-w-md text-lg leading-7 text-slate-600">Explore four ways we can help, from testing a first idea to replacing a system your team has outgrown.</p>
            </div>
            <ServiceExplorer/>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <h2 className="text-4xl font-semibold tracking-[-.05em] sm:text-5xl">How we work together</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map(([name,copy],i)=><li key={name} className="border-t border-blue-200 pt-5">
              <span className="font-mono text-sm text-blue-700">0{i+1}</span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{name}</h3>
              <p className="mt-3 leading-7 text-slate-600">{copy}</p>
            </li>)}
          </ol>
        </section>
        <section className="bg-blue-700 text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-7 px-4 py-14 sm:px-6">
            <div><h2 className="text-4xl font-semibold tracking-tight">Not sure where to start?</h2>
              <p className="mt-3 text-blue-100">Bring a question, a sketch or a process you want to improve.</p></div>
            <Link href="/consultation" className="rounded-full bg-white px-6 py-4 font-semibold text-blue-800 hover:bg-blue-50">Request a consultation ↗</Link>
          </div>
        </section>
      </div>
    </PublicSite>
  );
}
