import { ProjectInquiry } from "../../components/project-inquiry";
import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata = { title: "Contact | AI Business CRM" };

const reportTips = [
  ["Where were you?", "Include the page or feature, such as the lead list or sign-in screen."],
  ["What did you do?", "Describe the steps you took just before the issue appeared."],
  ["What did you expect?", "Tell us what you thought would happen and what happened instead."],
  ["What device did you use?", "For visual issues, include your browser and approximate screen size."],
];

export default function ContactPage() {
  return (
    <PublicSite activePath="/contact">
      <main className="bg-[#faf9f5] text-[#142e49]">
        <ProjectInquiry />
        <section className="border-b border-[#dbe4ec]">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-blue-800"><span className="h-px w-8 bg-blue-700" /> Contact the project</p>
              <h2 className="max-w-3xl font-serif text-5xl leading-[.98] tracking-[-.045em] sm:text-6xl lg:text-7xl">Your feedback can make the next version <em className="text-blue-800">clearer.</em></h2>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#4d6174]">AI Business CRM is a final-year project prototype. Share a reproducible issue or an idea for improving how software teams manage client inquiries.</p>
            </div>
            <aside className="border-l-2 border-blue-600 py-2 pl-6 sm:pl-8">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-800">Public project feedback</p>
              <h2 className="mt-3 font-serif text-3xl">Use GitHub Issues</h2>
              <p className="mt-3 leading-7 text-[#566c80]">Use an issue to report a problem or suggest an improvement. GitHub feedback is public and does not create a sales lead.</p>
              <a href="https://github.com/NAJEEBKHAN123/fyp-ai-business-crm/issues" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">Open project issues <span aria-hidden="true">↗</span></a>
              <p className="mt-3 text-xs leading-5 text-[#718296]">GitHub issues are public. Do not include passwords, private customer data, or account information.</p>
            </aside>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <div><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-blue-800">Help us understand</p><h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">A useful report can be short.</h2></div>
            <p className="max-w-xl leading-7 text-[#566c80] md:justify-self-end">You do not need technical logs. A few concrete details help the project team understand what happened and decide what to improve.</p>
          </div>
          <ol className="mt-10 grid border-y border-[#cfdbe5] sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:divide-[#dbe4ec]">
            {reportTips.map(([title, detail], i) => <li key={title} className="border-b border-[#dbe4ec] py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0 [&:nth-child(n+3)]:border-0"><span className="font-mono text-xs font-semibold text-blue-800">0{i + 1}</span><h3 className="mt-3 font-serif text-2xl">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5c7084]">{detail}</p></li>)}
          </ol>
        </section>
        <section className="border-y border-[#dbe4ec] bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-2 md:px-8 md:py-16">
            <article><p className="text-xs font-bold uppercase tracking-[.16em] text-blue-800">Have an improvement idea?</p><h2 className="mt-3 font-serif text-3xl">Tell us about the task</h2><p className="mt-3 max-w-lg leading-7 text-[#566c80]">Explain what you were trying to accomplish and what information would have helped. This is more useful than requesting a feature without its context.</p></article>
            <article className="md:border-l md:border-[#dbe4ec] md:pl-8"><p className="text-xs font-bold uppercase tracking-[.16em] text-blue-800">Want to learn more?</p><h2 className="mt-3 font-serif text-3xl">Explore the project</h2><p className="mt-3 max-w-lg leading-7 text-[#566c80]">See what the current CRM can do, or read how the proposed client workflow could develop.</p><div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold text-blue-800"><Link href="/features" className="underline decoration-blue-300 underline-offset-4">Current features →</Link><Link href="/workflow" className="underline decoration-blue-300 underline-offset-4">Proposed workflow →</Link></div></article>
          </div>
        </section>
      </main>
    </PublicSite>
  );
}
