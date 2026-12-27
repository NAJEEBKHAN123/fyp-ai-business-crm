import Link from "next/link";
import { PageTitle, PublicSite } from "../../components/public-site";

export const metadata = { title: "Features | AI Business CRM" };
const groups = [
  { title: "In the workspace", color: "bg-[#d9e6ff]", items: [
    ["Customer records", "Connect companies with the people who speak on their behalf."],
    ["Lead tracking", "Save the original inquiry and see where each opportunity stands."],
  ] },
  { title: "In the proposal", color: "bg-[#edf2fa]", items: [
    ["Requirements review", "Organize customer needs and flag questions for staff to confirm."],
    ["Proposal drafting", "Prepare a draft from reviewed information, with staff setting commercial terms."],
    ["Follow-up tasks", "Give each next action an owner and due date."],
  ] },
];

export default function FeaturesPage() {
  return (
    <PublicSite activePath="/features">
      <main className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-20">
        <PageTitle label="Features" title="What can I use today?">Start with customers and leads. The planned tools build on those records as the project develops.</PageTitle>
        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          {groups.map(group => (
            <section key={group.title} className="overflow-hidden rounded-lg border border-[#d9e3f1]">
              <h2 className={group.color + " px-6 py-4 text-xl font-semibold"}>{group.title}</h2>
              <dl className="divide-y divide-[#d9e3f1] px-6">
                {group.items.map(([name, detail]) => <div key={name} className="py-5"><dt className="font-bold">{name}</dt><dd className="mt-1 leading-relaxed text-[#50617d]">{detail}</dd></div>)}
              </dl>
            </section>
          ))}
        </div>
        <Link href="/crm" className="mt-8 inline-block font-bold underline underline-offset-4">Open workspace ↗</Link>
        <section className="lg:col-span-full border-t border-blue-100 py-14 md:py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">How the records fit together</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">A company, a contact, and a lead describe different parts of the same conversation. Keeping them separate helps when a returning customer asks for something new.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">One company, several people</h3>
              <p className="mt-3 leading-7 text-slate-700">Harbor Studio is the company. Its studio manager can explain how approvals work today, while a different contact may be responsible for signing off on a proposal.</p>
            </article>
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">A new request is a new opportunity</h3>
              <p className="mt-3 leading-7 text-slate-700">A design portal and an inventory tool are different pieces of work, even if the same customer requests both. Give each lead its own title and inquiry so their requirements stay distinct.</p>
            </article>
          </div>
        </section>
      </main>
    </PublicSite>
  );
}
