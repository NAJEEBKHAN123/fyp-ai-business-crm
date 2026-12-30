import Link from "next/link";
import { PublicSite } from "../../components/public-site";
import Portfolio from "../../components/portfolio";

export const metadata = {
  title: "Portfolio | Northline Studio",
  description: "Explore three Northline Studio concepts for online retail, court reservations and warehouse operations.",
};

export default function Page() {
  return (
    <PublicSite>
      <div className="bg-linear-to-b from-[#edf4ff] via-white to-white font-sans text-[#0a2041]">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:pt-14">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.18em] text-blue-700">
            <span className="h-0.5 w-9 bg-blue-600"/>Portfolio
          </p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-.06em] sm:text-7xl lg:text-[5.25rem]">
              Try our <em className="font-serif font-normal text-blue-600">work.</em>
            </h1>
            <p className="max-w-md text-lg leading-7 text-slate-600">Three interactive studio concepts. Try them here without an account or a real purchase.</p>
          </div>
          <div className="mt-6"><Portfolio/></div>
        </div>
        <section className="bg-[#102d49] text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-4 py-16 sm:px-6">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">What would you build?</h2>
              <p className="mt-4 text-lg text-blue-100">Tell us who it’s for and what they need to do.</p>
            </div>
            <Link href="/consultation" className="rounded-full bg-blue-600 px-6 py-4 font-semibold hover:bg-blue-700">Request a consultation ↗</Link>
          </div>
        </section>
      </div>
    </PublicSite>
  );
}
