import Link from "next/link";

const repository = "https://github.com/NAJEEBKHAN123/fyp-ai-business-crm";
const publicLinks = [["Home", "/"], ["Features", "/features"], ["Workflow", "/workflow"], ["About", "/about"], ["Contact", "/contact"]] as const;

export function SiteFooter({ headline = "", mono = "" }: { headline?: string; mono?: string }) {
  return (
    <footer className="bg-[#071c36] text-sm text-[#c7d8f4]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-18">
        <div className="grid gap-10 border-b border-white/10 pb-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_1fr] lg:gap-14">
          <div>
            <Link href="/" aria-label="AI Business CRM home" className={`${headline} flex w-fit items-center gap-3 text-xl font-semibold text-white`}>
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-md border border-blue-300/30 bg-blue-600 font-serif italic">AB</span>
              <span className="font-serif">AI Business CRM</span>
            </Link>
            <p className="mt-5 max-w-sm leading-7 text-[#b5c7dc]">A BS Information Technology final-year project on how software and IT service firms manage client inquiries, proposals, and follow-ups.</p>
            <Link href="/crm" className="mt-5 inline-flex items-center gap-2 font-semibold text-white underline decoration-blue-400 underline-offset-4 hover:text-blue-200">Go to the workspace <span aria-hidden="true">→</span></Link>
          </div>
          <nav aria-label="Public pages">
            <h2 className="text-xs font-bold uppercase tracking-[.16em] text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5">{publicLinks.map(([label, href]) => <li key={label}><Link href={href} className="transition hover:text-white hover:underline hover:underline-offset-4">{label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Project links">
            <h2 className="text-xs font-bold uppercase tracking-[.16em] text-white">Project links</h2>
            <ul className="mt-4 space-y-2.5">
              <li><a href={repository} target="_blank" rel="noreferrer" className="transition hover:text-white hover:underline hover:underline-offset-4">Source code <span aria-hidden="true">↗</span></a></li>
              <li><a href={`${repository}/issues`} target="_blank" rel="noreferrer" className="transition hover:text-white hover:underline hover:underline-offset-4">Report an issue <span aria-hidden="true">↗</span></a></li>
            </ul>
            <p className="mt-4 max-w-xs text-xs leading-5 text-[#91a9c3]">Please don’t post passwords or private customer information in public issues.</p>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-[#91a9c3] sm:flex-row sm:items-center">
          <p>AI Business CRM · Final-year project</p>
          <p className={`${mono} tracking-wide`}>Public site · Private CRM workspace</p>
        </div>
      </div>
    </footer>
  );
}
