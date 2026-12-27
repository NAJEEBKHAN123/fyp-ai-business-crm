import { PageTitle, PublicSite } from "../../components/public-site";

export const metadata = { title: "Contact | AI Business CRM" };

export default function ContactPage() {
  return (
    <PublicSite activePath="/contact">
      <main className="mx-auto grid min-h-[65vh] max-w-7xl items-center gap-10 px-5 py-12 md:px-10 md:py-20 lg:grid-cols-2">
        <PageTitle label="Contact" title="Questions about the project?">For feedback or a reproducible issue with the public prototype, use the project’s GitHub repository.</PageTitle>
        <section className="rounded-xl bg-[#ebf2ff] p-8 md:p-12">
          <h2 className="font-display text-3xl">Project feedback</h2>
          <p className="my-5 max-w-md leading-7 text-[#50617d]">Include the page you were on and what you expected to happen. GitHub issues are public, so leave out private customer and account details.</p>
          <a href="https://github.com/NAJEEBKHAN123/fyp-ai-business-crm/issues" className="inline-flex rounded-md bg-[#254ee8] px-5 py-3 font-semibold text-white hover:bg-[#1738ab]">Open GitHub issues ↗</a>
        </section>
        <section className="lg:col-span-full border-t border-blue-100 py-14 md:py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">What to include in your message</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">A short, specific report makes it easier to understand the issue. You do not need technical logs to describe what happened.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">Reporting a problem</h3>
              <p className="mt-3 leading-7 text-slate-700">Name the page, describe the action you took, and say what you saw instead of the expected result. If a layout looks wrong, include the screen size or device you used.</p>
            </article>
            <article className="rounded-xl bg-blue-50 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-blue-950">Suggesting an improvement</h3>
              <p className="mt-3 leading-7 text-slate-700">Describe the job you were trying to finish. For example, explain what information you wanted to see before a follow-up call, rather than just asking for another dashboard.</p>
            </article>
          </div>
        </section>
      </main>
    </PublicSite>
  );
}
