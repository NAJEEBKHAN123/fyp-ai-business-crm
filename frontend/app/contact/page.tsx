import { PublicSite } from "../../components/public-site";
import { ProjectInquiry } from "../../components/project-inquiry";

export const metadata = {
  title: "Contact | Northline Studio",
  description: "Send Northline Studio a project inquiry or request a consultation about your website, mobile app or custom software.",
};

export default function ContactPage() {
  return (
    <PublicSite>
      <div className="bg-linear-to-b from-[#edf4ff] via-white to-white font-sans text-[#0a2041]">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:py-16">
          <header className="mb-9 text-center">
            <p className="text-xs font-bold uppercase tracking-[.19em] text-blue-700">Contact Northline Studio</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-tighter sm:text-7xl">Let’s <em className="font-serif font-normal text-blue-600">talk.</em></h1>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-7 text-slate-600">Share an idea, ask a question or arrange a call with the studio.</p>
          </header>
          <ProjectInquiry/>
        </div>
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="border-t border-blue-100 pt-12">
            <h2 className="text-4xl font-semibold tracking-tighter sm:text-5xl">What happens <em className="font-serif font-normal text-blue-600">next?</em></h2>
            <ol className="mt-9 grid gap-8 md:grid-cols-3">
              {[
                ["We read your brief","We look at your goals, who will use the product and any deadlines you’ve shared."],
                ["We reply by email","We’ll ask about anything that’s unclear and suggest a call if it would help."],
                ["You decide how to proceed","If the project is a fit, we’ll outline the scope, estimated cost and timing for you to review before work starts."],
              ].map(([title,copy],i)=><li key={title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-50 font-mono text-sm text-blue-700">0{i+1}</span>
                <div><h3 className="pt-2 text-xl font-semibold tracking-tight">{title}</h3><p className="mt-2 leading-7 text-slate-600">{copy}</p></div>
              </li>)}
            </ol>
          </div>
        </section>
      </div>
    </PublicSite>
  );
}
