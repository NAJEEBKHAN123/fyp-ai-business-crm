import Link from "next/link";

const repository = "https://github.com/NAJEEBKHAN123/fyp-ai-business-crm";
const publicLinks = [
  ["Home", "/"],
  ["Features", "/features"],
  ["Workflow", "/workflow"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;
const projectLinks = [
  ["Open workspace (/crm)", "/crm"],
  ["Project repository on GitHub", repository],
  ["Report an issue on GitHub", `${repository}/issues`],
] as const;

export function SiteFooter({ headline = "", mono = "" }: { headline?: string; mono?: string }) {
  return (
    <footer className="bg-[#071c36] text-sm text-[#c7d8f4]">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-[72px]">
        <div className="grid gap-8 border-b border-[#1a3254] pb-8 md:grid-cols-[5fr_3fr_4fr]">
          <div>
            <Link href="/" aria-label="AI Business CRM home" className={`${headline} flex w-fit items-center gap-2 text-xl font-semibold text-white`}>
              <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d4ed8] text-sm">AB</span>
              AI Business CRM
            </Link>
            <p className="mt-4">A final-year software engineering project for small software companies that build websites, mobile apps, and custom software. Helps teams keep client context, open questions, and next steps clear.</p>
          </div>
          <nav aria-label="Public pages">
            <h2 className="font-semibold text-white">Public pages</h2>
            <ul className="mt-2 space-y-1">
              {publicLinks.map(([label, href]) => (
                <li key={label}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Workspace and project">
            <h2 className="font-semibold text-white">Workspace &amp; Project</h2>
            <ul className="mt-2 space-y-1">
              {projectLinks.map(([label, href]) => (
                <li key={label}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-2 pt-6 sm:flex-row">
          <p>AI Business CRM — Final-year project. Illustrative examples on public pages do not expose private CRM records.</p>
          <p className={`${mono} text-[13px]`}>Public site · Private CRM at /crm</p>
        </div>
      </div>
    </footer>
  );
}
