"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PublicSite } from "../components/public-site";

const frame = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const title = "font-sans font-semibold text-4xl leading-[1.06] tracking-[-.055em] sm:text-5xl lg:text-6xl";
const button = "inline-flex min-h-13 items-center justify-center gap-6 rounded-full bg-[#205eff] px-7 font-semibold text-white transition hover:bg-blue-700";

const services = [
  ["Websites & stores", "Give customers a clear path from finding your products to placing an order."],
  ["Mobile apps", "Let people book appointments, check availability and manage their accounts on the go."],
  ["Custom software", "Bring orders, stock levels and staff assignments together in one workspace."],
  ["Product design", "Test a clickable prototype with real users before committing to a full build."],
];

const questions = [
  ["What if I only have an idea?", "Start with one task you want to make easier. Tell us who does it, how they do it today and where they get stuck. You don’t need a technical brief."],
  ["How do you estimate cost and timing?", "We review the features, integrations and deadlines with you. Then we put the scope, milestones and estimated cost in writing so you can decide what to build first."],
  ["Can you improve software I already use?", "Yes. Share a public link or describe the part that isn’t working. We can discuss whether a focused change or a larger redesign makes sense."],
  ["What happens after I request a consultation?", "Our team reviews your request and follows up by email to agree on a meeting time. Your preferred time isn’t reserved until it’s confirmed."],
];

function CourtDemo() {
  const [slot, setSlot] = useState("11:00");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <section id="work" className="scroll-mt-18 bg-[#edf4ff]">
      <div className={frame + " grid items-center gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-24"}>
        <div>
          <p className="mb-5 text-sm font-semibold text-blue-800">Interactive concept · Mobile booking</p>
          <h2 className={title}>A court booking<br/>without the phone call.</h2>
          <p className="my-6 max-w-md text-lg leading-8 text-slate-600">For a sports club, even a simple reservation can mean several calls. In Court Time, players see the available slots and choose one themselves.</p>
          <Link href="/portfolio" className="font-semibold text-blue-800 hover:underline">Explore more concepts ↗</Link>
        </div>
        <div className="relative isolate grid place-items-center overflow-hidden rounded-2xl bg-[#154fab] px-5 py-12 sm:py-16">
          <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full" viewBox="0 0 600 430" preserveAspectRatio="xMidYMid slice">
            <g transform="rotate(-22 300 215)" stroke="#c3e4ff" strokeWidth="3" opacity=".48" fill="none">
              <rect x="-70" y="25" width="740" height="380"/>
              <path d="M-70 73H670M-70 357H670M300 15V415M105 73V357M495 73V357M105 215H495"/>
            </g>
            <circle cx="524" cy="85" r="32" fill="#11274d" opacity=".3"/>
            <circle cx="530" cy="75" r="31" fill="#e0fa64"/>
            <path d="M506 55Q545 68 518 103M550 52Q528 73 557 89" fill="none" stroke="white" strokeWidth="3"/>
          </svg>
          <div className="w-full max-w-xs rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <strong className="text-xl tracking-tight">Court Time</strong>
              <span className="text-xs text-slate-500">Demo only</span>
            </div>
            <div aria-live="polite" className="mt-5">
              <p className="font-semibold">{confirmed ? "Example reservation" : "Choose a start time"}</p>
              <p className="mt-1 text-sm text-slate-600">Court A · Saturday · 60 minutes</p>
              {confirmed ? <p className="my-5 rounded-lg bg-blue-50 p-3 text-center font-semibold text-blue-900">{slot} · No real booking made</p> :
                <div className="my-5 flex gap-2">
                  {["08:30","11:00","16:30"].map(time =>
                    <button key={time} aria-pressed={slot===time} onClick={()=>setSlot(time)} className="min-w-0 flex-1 cursor-pointer rounded-lg border border-slate-200 py-3 text-sm font-semibold aria-pressed:border-blue-600 aria-pressed:bg-blue-50 aria-pressed:text-blue-800">{time}</button>
                  )}
                </div>}
            </div>
            <button onClick={()=>setConfirmed(!confirmed)} className="w-full cursor-pointer rounded-lg bg-[#102d49] py-3 text-sm font-semibold text-white hover:bg-blue-800">{confirmed ? "Try another time" : "Preview booking →"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductLayers() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 560" className="mx-auto w-full max-w-[620px] overflow-visible">
      <defs>
        <linearGradient id="edge">
          <stop stopColor="#1446cc"/><stop offset=".44" stopColor="#629aff"/><stop offset=".51" stopColor="#1751dd"/><stop offset="1" stopColor="#072690"/>
        </linearGradient>
        <linearGradient id="surface" x2=".85" y2="1">
          <stop stopColor="#86d6ff"/><stop offset=".48" stopColor="#346dff"/><stop offset="1" stopColor="#0825c6"/>
        </linearGradient>
        <linearGradient id="glass" x2="1" y2=".55">
          <stop stopColor="#fff"/><stop offset=".55" stopColor="#e5f3ff" stopOpacity=".85"/><stop offset="1" stopColor="#82b6ff"/>
        </linearGradient>
        <pattern id="grid" width="88" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 22 44 0 88 22 44 44Z" stroke="#719dff" strokeOpacity=".24" fill="none"/>
        </pattern>
        <filter id="blur" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="22"/></filter>
        <path id="plate" d="M73 158Q48 145 73 132L276 30Q300 18 324 30L527 132Q552 145 527 158L324 260Q300 272 276 260Z"/>
      </defs>
      <rect y="40" width="600" height="490" fill="url(#grid)"/>
      <ellipse cx="304" cy="417" rx="196" ry="72" fill="#2456ed" opacity=".32" filter="url(#blur)"/>
      {[236,130,24].map((y,i)=>(
        <g key={y} transform={"translate(0 "+y+")"}>
          <path d="M60.5 145V167Q61 174 73 180L276 282Q300 294 324 282L527 180Q539 174 539.5 167V145Z" fill="url(#edge)" opacity={i===1?.52:1}/>
          <use href="#plate" fill={i===1?"url(#glass)":"url(#surface)"} stroke="white" strokeWidth="2"/>
          <path d="M77 162L276 262Q300 274 324 262L522 163" fill="none" stroke="#abedff" strokeWidth="2"/>
          {[0,1,2].map(n=><circle key={n} cx={99+n*13} cy={183+n*6.5} r="3" fill="#cdfaff"/>)}
        </g>
      ))}
      <g transform="matrix(1 .5 -1 .5 300 169)" stroke="white" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-36 -38L-76 0 -36 38M36 -38L76 0 36 38M14 -60L-14 60"/>
      </g>
      <path d="M89 197V359M511 197V359M300 319V494" stroke="#2459ff" strokeDasharray="4 6"/>
      {[ [89,359],[511,359],[300,494] ].map(([x,y])=><circle key={x} cx={x} cy={y} r="6" fill="#205eff" stroke="white" strokeWidth="2"/>)}
    </svg>
  );
}

function Hero() {
  return (
    <section className="overflow-hidden bg-linear-to-br from-white via-[#f4f8ff] to-[#d4e5ff] font-sans text-[#0a2041]">
      <div className={frame+" grid items-center gap-4 pt-14 lg:min-h-[calc(100svh-73px)] lg:grid-cols-[1.05fr_1fr] lg:py-16"}>
        <div>
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-blue-700"><span className="h-0.5 w-8 bg-blue-600"/>Northline Studio</p>
          <h1 className="text-[clamp(2.55rem,10vw,5.4rem)] font-semibold leading-[1.02] tracking-[-.065em] lg:text-[clamp(3.6rem,6vw,5.4rem)]">
            Websites, apps<br/>and <span className="font-serif font-normal italic text-blue-600">custom</span><br/>software.
          </h1>
          <p className="mt-6 max-w-[29rem] text-lg leading-8 text-slate-600">We design and build online stores, booking apps and internal tools that fit the way your business works.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/contact#inquiry" className={button+" text-white shadow-lg shadow-blue-600/20"}>Start a project ↗</Link>
            <a href="#work" className="font-semibold underline decoration-blue-300 underline-offset-8 hover:text-blue-700">Try a demo ↓</a>
          </div>
        </div>
        <ProductLayers/>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PublicSite>
      <Hero/>
      <div className="bg-white font-sans">
      <section id="services" className={frame + " scroll-mt-18 py-16 lg:py-28"}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className={title}>What we build</h2>
          <Link href="/services" className="font-semibold text-blue-700 hover:underline">All services ↗</Link>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([name,copy],i)=><article key={name} className="border-t border-slate-200 pt-7">
            <svg aria-hidden width="42" height="42" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className="mb-7 text-blue-600">
              <path d={["M3 5H29V27H3ZM3 12H29M7 8.5H9M11 8.5H13","M8 2H24V30H8ZM13 6H19M14 26H18","M2 10L16 3L30 10L16 17ZM2 16L16 23L30 16M2 22L16 29L30 22","M3 3H19V19H3ZM29 20A9 9 0 1 1 11 20A9 9 0 1 1 29 20Z"][i]}/>
            </svg>
            <h3 className="text-2xl font-semibold tracking-tight">{name}</h3><p className="mt-3 leading-7 text-slate-600">{copy}</p>
          </article>)}
        </div>
      </section>
      <CourtDemo/>
      <section id="process" className={frame + " scroll-mt-18 py-16 lg:py-24"}>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div><h2 className={title}>From first call to launch</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-slate-600">You’ll see the plan before development starts and try the product as we build it.</p></div>
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl"><Image src="/images/team-workspace.jpg" alt="Team collaborating around a shared workspace" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover"/></div>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            ["Walk us through it","Show us how you work today. Together we’ll identify the biggest obstacle and choose the first problem to solve."],
            ["Review the plan","See what the first version will include, what it will cost and when you can expect each milestone."],
            ["Test it together","Try working features as we build. Before launch, we’ll check the key tasks with your team and walk you through the handover."],
          ].map(([name,copy],i)=><li className="border-t border-blue-300 pt-5" key={name}>
            <span className="text-sm font-semibold text-blue-700">0{i+1}</span><h3 className="mt-4 font-semibold tracking-tight text-2xl">{name}</h3><p className="mt-3 leading-7 text-slate-600">{copy}</p>
          </li>)}
        </ol>
      </section>
      <section id="questions" className={frame + " grid scroll-mt-18 gap-8 pb-20 lg:grid-cols-[2fr_3fr]"}>
        <h2 className={title}>Before we start</h2>
        <div className="border-t border-slate-300">{questions.map(([q,a])=>
          <details key={q} className="group border-b border-slate-300 py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{q}<span aria-hidden className="text-2xl font-normal text-blue-700 group-open:rotate-45">+</span></summary>
            <p className="mt-4 max-w-xl leading-7 text-slate-600">{a}</p>
          </details>)}</div>
      </section>
      <section className="bg-blue-700 text-white">
        <div className={frame+" flex flex-wrap items-center justify-between gap-8 py-16"}>
          <h2 className={title}>What would you like to build?</h2>
          <Link href="/consultation" className="rounded-full bg-white px-6 py-4 font-semibold text-blue-800 hover:bg-blue-50">Request a consultation ↗</Link>
        </div>
      </section>
      </div>
    </PublicSite>
  );
}
