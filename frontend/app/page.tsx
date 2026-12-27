import { Instrument_Sans, Red_Hat_Mono, Red_Hat_Text } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { HomeProductPreview } from "../components/home-product-preview";
import { StageTabs } from "../components/home-interactive";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

const body = Instrument_Sans({ subsets: ["latin"] });
const headline = Red_Hat_Text({ subsets: ["latin"] });
const mono = Red_Hat_Mono({ subsets: ["latin"] });

const wrap = "mx-auto max-w-6xl px-4 md:px-6";
const h2 = `${headline.className} text-balance text-[26px] font-bold leading-tight tracking-tight md:text-4xl`;

const records = [
  ["company", "Company", "Know the business behind the request.", "Keep the client organization connected to its people and conversations."],
  ["contact", "Contact", "Keep the right person in the loop.", "See who raised the request, their role, and how your team can follow up."],
  ["lead", "Lead", "Preserve what the client actually asked.", "Store the original inquiry with its stage, so discovery starts from the client’s words."],
] as const;

const workflowSteps = [
  ["Capture the inquiry", "Keep the client’s original words attached to the lead, together with the company and contact involved."],
  ["Clarify what is known", "Record confirmed details separately from unanswered questions before the team estimates the work."],
  ["Give the next step an owner", "Make it clear who follows up. A person confirms scope and commercial details before a proposal is sent."],
] as const;

function RecordIcon({ kind }: { kind: (typeof records)[number][0] }) {
  const paths = {
    company: <><path d="M4 20V6.5L12 3l8 3.5V20M2.5 20h19" /><path d="M8 9v1m4-1v1m4-1v1M8 13v1m4-1v1m4-1v1M10 20v-3h4v3" /></>,
    contact: <><circle cx="12" cy="8" r="3.25" /><path d="M5 20v-1.25A5.75 5.75 0 0 1 10.75 13h2.5A5.75 5.75 0 0 1 19 18.75V20" /></>,
    lead: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M7.5 9h9M7.5 13h6M7.5 17h4M8 5V3.5m8 1.5V3.5" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg>;
}

export default function HomePage() {
  return (
    <div className={`${body.className} flex min-h-screen flex-col bg-white text-[#0b1f3a] antialiased`}>
      <SiteHeader headline={headline.className} activePath="/" />

      <main className="flex-1">
        <section className="relative isolate overflow-hidden bg-[#071c36] text-white">
          <Image src="/images/team-workspace.jpg" alt="A small software team collaborating around laptops on a client project" fill priority sizes="100vw" className="-z-20 object-cover object-[center_62%]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#071c36]/95 via-[#071c36]/84 to-[#071c36]/48" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-[#071c36]/20 via-transparent to-[#071c36]/40" />
          <div className={`${wrap} relative grid items-center gap-10 py-14 md:grid-cols-[.9fr_1.1fr] md:gap-6 md:py-16 lg:min-h-155 lg:gap-8 lg:py-20`}>
            <div className="flex max-w-xl flex-col items-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c7d8f4]/25 bg-[#142b50]/80 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-widest text-[#d8e5ff] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#78a2ff]" /> Client intake for software teams
              </span>
              <h1 className={`${headline.className} mt-6 text-balance text-[36px] font-bold leading-[1.06] tracking-[-.035em] sm:text-[40px] lg:text-[3.1rem] xl:text-[3.65rem]`}>
                Every client conversation, <span className="text-[#a9c4ff]">in context.</span>
              </h1>
              <p className="mt-5 max-w-lg text-pretty text-sm leading-7 text-[#e2ecff] sm:text-base sm:leading-8">
                Bring the company, the people, and the original project request together—so your team can understand what is known, what still needs a question, and who owns the next step.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/crm" className="group inline-flex items-center gap-3 rounded-lg bg-[#2860e8] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-14px_rgba(62,115,255,.9)] transition hover:-translate-y-0.5 hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Open workspace <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
                <Link href="/workflow" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/6 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Follow an example <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <p className="mt-6 text-xs text-[#b7c8e7]">Built around company · contact · lead records</p>
            </div>
            <div className="relative md:pl-1">
              <HomeProductPreview />
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 md:py-20">
          <div className={wrap}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#2452ba]">One place for client context</p>
              <h2 className={`${h2} mt-3`}>Three connected records keep intake clear.</h2>
              <p className="mt-4 text-pretty leading-7 text-[#52627b]">Keep people separate from opportunities, while making the relationship between them easy to see in your private <span className={`${mono.className} text-[13px] text-[#0037b0]`}>/crm</span> workspace.</p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {records.map(([kind, name, title, description], index) => (
                <article key={name} className="group rounded-xl border border-[#dce5f1] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#b4c8eb] hover:shadow-[0_20px_45px_-34px_rgba(11,31,58,.52)] md:p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4ff] text-[#1746ad] transition group-hover:bg-[#1746ad] group-hover:text-white"><RecordIcon kind={kind} /></span>
                    <span className={`${mono.className} text-xs font-medium text-[#98a5ba]`}>0{index + 1}</span>
                  </div>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[.14em] text-[#5674ae]">{name}</p>
                  <h3 className={`${headline.className} mt-2 text-lg font-semibold leading-snug text-[#0b1f3a]`}>{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#61718a]">{description}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <Link href="/features" className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-[#0037b0] transition hover:bg-[#eff4ff]">Explore the workspace features <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-white py-14 md:py-20">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#d5dfed] to-transparent" />
          <div className={wrap}>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex rounded-full bg-[#eff4ff] px-3 py-1 text-xs font-semibold text-[#0037b0]">A practical client workflow</span>
              <h2 className={`${h2} mt-4`}>From the first question to a responsible handoff.</h2>
              <p className="mt-4 text-pretty leading-7 text-[#364764]">Keep the conversation moving without turning early assumptions into a promise about scope, price, or delivery.</p>
            </div>
            <ol className="mt-9 grid gap-4 md:grid-cols-3">
              {workflowSteps.map(([title, description], index) => (
                <li key={title} className="relative rounded-xl border border-[#d5dfed] bg-[#fbfcff] p-5 md:p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1d4ed8] text-sm font-bold text-white">0{index + 1}</span>
                  <h3 className={`${headline.className} mt-5 text-lg font-semibold text-[#0b1f3a]`}>{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#364764]">{description}</p>
                </li>
              ))}
            </ol>
            <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-5 text-[#667897]">AI-assisted requirements and proposal drafting are part of the project’s proposed direction; staff remain responsible for reviewing details and approving what is shared.</p>
          </div>
        </section>

        <section className="bg-[#f7f9fc] py-12 md:py-18">
          <div className={wrap}>
            <div className="mb-8 flex max-w-2xl flex-col items-start gap-2">
              <span className="rounded-full bg-[#eff4ff] px-3 py-1 text-xs font-semibold text-[#002682]">Illustrative example — fictional data, not live customer records</span>
              <h2 className={h2}>Follow Harbor Studio from inquiry to follow-up</h2>
              <p className="text-[#364764]">Switch between stages to see how a client question becomes confirmed scope and clear next ownership.</p>
            </div>
            <StageTabs headline={headline.className} mono={mono.className} />
          </div>
        </section>

        <section className="bg-white px-4 py-14 md:py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl bg-[#071c36] px-6 py-8 text-white sm:px-8 md:flex-row md:items-center md:px-10 md:py-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#9dbaff]">Keep the context together</p>
              <h2 className={`${headline.className} mt-3 text-balance text-2xl font-bold leading-tight md:text-3xl`}>Make the next client conversation easier to pick up.</h2>
              <p className="mt-3 leading-7 text-[#c7d8f4]">Explore the workflow or open the private workspace to manage companies, contacts, and leads.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/crm" className="rounded-lg bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0037b0]">Open workspace →</Link>
              <Link href="/workflow" className="rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">View workflow</Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter headline={headline.className} mono={mono.className} />
    </div>
  );
}
