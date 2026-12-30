import Image from "next/image";
import Link from "next/link";
import { PublicSite } from "../../components/public-site";

export const metadata = {
  title: "About | Northline Studio",
  description: "Learn how Northline Studio works with businesses to design websites, mobile apps and tools for everyday operations.",
};

const frame = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const heading = "text-4xl font-semibold leading-[1.08] tracking-tighter sm:text-5xl lg:text-6xl";
const label = "flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-blue-700 before:h-0.5 before:w-8 before:bg-blue-600";

const steps = [
  {
    title: "Walk us through a typical day",
    body: "Show us a recent order, booking or support request. We’ll map who handles each step, where people wait and which details get lost.",
    result: "A shared outline of the problem and who it affects.",
  },
  {
    title: "Agree on the first release",
    body: "We’ll sketch the most important screens and explain the trade-offs. You decide what belongs in the first version and what can wait.",
    result: "A written scope, cost estimate and delivery milestones.",
  },
  {
    title: "Try the product as we build",
    body: "Your team can try working features with sample data. We’ll review feedback together and discuss any impact on budget or timing before changing the plan.",
    result: "Working software you can check against the agreed scope.",
  },
  {
    title: "Prepare your team for launch",
    body: "We’ll test the main tasks together, including what happens when something goes wrong. Then we’ll show the people who run the service how to manage it.",
    result: "A launch checklist, walkthrough and handover notes.",
  },
];

export default function AboutPage() {
  return (
    <PublicSite>
      <div className="bg-white font-sans text-[#0a2041]">
        <section className="bg-linear-to-b from-[#edf4ff] to-white">
          <div className={frame + " grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20"}>
            <div>
              <p className={label}>About Northline Studio</p>
              <h1 className="mt-6 text-5xl font-semibold leading-[1.03] tracking-[-.06em] sm:text-7xl lg:text-[clamp(4rem,5.7vw,5rem)]">
                Software for<br/>the way you <em className="font-serif font-normal text-blue-600">work.</em>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                Northline is a design and development studio. We build websites, mobile apps and internal tools for businesses that take orders, manage bookings and serve customers.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link href="/contact#inquiry" className="rounded-full bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700">Start a conversation ↗</Link>
                <a href="#process" className="font-semibold underline decoration-blue-300 underline-offset-8 hover:text-blue-700">How we work ↓</a>
              </div>
            </div>
            <div className="relative isolate pb-4 pr-4 sm:pb-6 sm:pr-6">
              <div aria-hidden className="absolute inset-0 -z-10 ml-4 mt-4 rounded-3xl bg-blue-600 sm:ml-6 sm:mt-6"/>
              <div className="relative aspect-[5/4] overflow-hidden rounded-3xl lg:aspect-square">
                <Image src="/images/team-workspace.jpg" alt="A team reviewing project ideas together at a shared table" fill preload sizes="(min-width: 1024px) 46vw, 95vw" className="object-cover"/>
              </div>
            </div>
          </div>
        </section>

        <section className={frame + " pb-16 lg:pb-24"}>
          <div className="grid gap-10 rounded-3xl bg-[#0b2850] p-6 text-white sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-200">Our approach</p>
              <h2 className={heading + " mt-5"}>Does every store <em className="font-serif font-normal text-blue-200">need an app?</em></h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-blue-100">
                Imagine a shop where the phone rings all day. Before suggesting an app, we’d ask the people answering those calls what customers want to know.
              </p>
              <Link href="/portfolio" className="mt-7 inline-block font-semibold underline decoration-blue-400 underline-offset-8 hover:text-blue-200">Try our portfolio demos ↗</Link>
            </div>
            <div className="self-center rounded-2xl bg-white p-6 text-[#0a2041] sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-700">Example customer question</p>
              <p className="my-5 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">“Is this in stock, and can I pick it up today?”</p>
              <div className="border-t border-blue-100 pt-5">
                <h3 className="text-lg font-semibold">What we’d build first</h3>
                <p className="mt-2 leading-7 text-slate-600">A mobile-friendly page with stock levels and pickup times. Customers could reserve an item from a link without downloading an app.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className={frame + " grid scroll-mt-24 gap-8 pb-16 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:pb-24"}>
          <div>
            <p className={label}>Working together</p>
            <h2 className={heading + " mt-5"}>What to <em className="font-serif font-normal text-blue-600">expect.</em></h2>
            <p className="mt-5 max-w-sm text-lg leading-8 text-slate-600">You’ll see what we’re building, what it costs and when we need your input.</p>
            <Link href="/services" className="mt-6 inline-block font-semibold text-blue-700 hover:underline">Explore our services ↗</Link>
          </div>
          <div className="border-t border-blue-200">
            {steps.map(({title,body,result},i)=>(
              <details key={title} open={i===0} className="group border-b border-blue-200">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 hover:text-blue-700 [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-sm text-blue-700">0{i+1}</span>
                  <span className="flex-1 text-xl font-semibold tracking-tight sm:text-2xl">{title}</span>
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-50 text-xl text-blue-700 group-open:bg-blue-600 group-open:text-white"><span className="group-open:rotate-45 motion-safe:transition-transform">+</span></span>
                </summary>
                <div className="pb-6 sm:pl-8">
                  <p className="leading-7 text-slate-600">{body}</p>
                  <p className="mt-4 rounded-xl bg-blue-50 p-4 leading-6 text-blue-950"><strong>You get: </strong>{result}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-blue-700 text-white">
          <div className={frame + " flex flex-wrap items-center justify-between gap-8 py-16"}>
            <div>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">What’s slowing your team down?</h2>
              <p className="mt-4 text-lg text-blue-100">Bring one example to a conversation. You don’t need a finished brief.</p>
            </div>
            <Link href="/consultation" className="rounded-full bg-white px-6 py-4 font-semibold text-blue-800 hover:bg-blue-50">Request a consultation ↗</Link>
          </div>
        </section>
      </div>
    </PublicSite>
  );
}
