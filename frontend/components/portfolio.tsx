"use client";

import Link from "next/link";
import { useState } from "react";

const control = "cursor-pointer rounded-lg border border-current/20 px-3 py-2 text-sm font-semibold aria-pressed:bg-slate-900 aria-pressed:text-white";

function Store() {
  const [size,setSize] = useState("M");
  const [added,setAdded] = useState(false);
  return (
    <div className="w-full max-w-xl rounded-xl bg-[#fffaf2] p-5 text-[#392b21] shadow-2xl sm:p-7">
      <div className="flex items-center justify-between border-b border-stone-300 pb-4">
        <strong className="font-serif text-2xl">Thread & Loom</strong>
        <span aria-live="polite" className="text-sm">Bag ({added ? 1 : 0})</span>
      </div>
      <div className="mt-5 grid items-center gap-5 sm:grid-cols-2">
        <div className="grid place-items-center overflow-hidden rounded-lg bg-[#f0e5d6]">
          <svg viewBox="0 0 160 195" className="h-52 max-w-full drop-shadow-xl sm:h-72">
          <defs><linearGradient id="fabric"><stop stopColor="#71301d"/><stop offset=".34" stopColor="#c9714f"/><stop offset=".8" stopColor="#ab4e30"/><stop offset="1" stopColor="#6d2e20"/></linearGradient></defs>
          <path d="M59 24Q80 38 101 24L132 37 154 81 126 94 119 78 122 168Q80 175 38 168L41 78 34 94 6 81 28 37Z" fill="url(#fabric)"/>
          <path d="M59 24Q80 60 101 24M28 37L41 78M132 37L119 78M39 161Q80 168 121 161M88 71H110V91L99 96 88 91Z" fill="none" stroke="#773622" strokeWidth="1.5"/>
        </svg>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest">Cotton essentials</p>
          <p className="mt-2 font-serif text-3xl">Pocket tee</p>
          <p className="mt-1">Clay · $32</p>
          <div className="my-5 flex gap-2" role="group" aria-label="Shirt size">
            {["S","M","L"].map(value=><button key={value} className={control} aria-pressed={size===value} onClick={()=>{setSize(value);setAdded(false)}}>{value}</button>)}
          </div>
          <button onClick={()=>setAdded(!added)} className="w-full cursor-pointer rounded-lg bg-[#392b21] p-3 text-sm font-semibold text-white hover:bg-black">{added ? "Remove size "+size : "Add to bag"}</button>
        </div>
      </div>
    </div>
  );
}

function Booking() {
  const [time,setTime]=useState("11:00");
  const [booked,setBooked]=useState(false);
  return (
    <div className="w-full max-w-72 rounded-[2.5rem] border-[7px] border-[#102722] bg-white p-5 text-[#103e35] shadow-2xl">
      <div className="mx-auto mb-5 h-2 w-16 rounded-full bg-black"/>
      <strong className="text-2xl tracking-tight">Court Time</strong>
      <svg viewBox="0 0 160 195" className="bg-[#eee5d8]">
          <defs><linearGradient id="fabric"><stop stopColor="#71301d"/><stop offset=".34" stopColor="#c9714f"/><stop offset=".8" stopColor="#ab4e30"/><stop offset="1" stopColor="#6d2e20"/></linearGradient></defs>
          <path d="M59 24Q80 38 101 24L132 37 154 81 126 94 119 78 122 168Q80 175 38 168L41 78 34 94 6 81 28 37Z" fill="url(#fabric)"/>
          <path d="M59 24Q80 60 101 24M28 37L41 78M132 37L119 78M39 161Q80 168 121 161M88 71H110V91L99 96 88 91Z" fill="none" stroke="#773622" strokeWidth="1.5"/>
        </svg>
      <p className="font-semibold">Court A · 60 minutes</p>
      <div className="my-4 flex justify-between gap-1">
        {["08:30","11:00","16:30"].map(t=><button key={t} aria-pressed={time===t} className="cursor-pointer rounded-lg bg-emerald-50 p-2 text-sm font-medium aria-pressed:bg-[#dcfb6a]" onClick={()=>{setTime(t);setBooked(false)}}>{t}</button>)}
      </div>
      <button className="w-full cursor-pointer rounded-full bg-[#103e35] py-3 text-sm font-semibold text-white" onClick={()=>setBooked(!booked)}>{booked?"Cancel demo reservation":"Reserve "+time}</button>
      <p aria-live="polite" className="mt-3 text-center text-xs">{booked?"Demo only · Reserved at "+time:"Choose a start time"}</p>
    </div>
  );
}

function Dashboard() {
  const stages=["Packing","Ready","Collected"];
  const [orders,setOrders]=useState([0,1,2]);
  return (
    <div className="w-full max-w-lg rounded-2xl bg-white p-4 shadow-2xl sm:p-7">
      <div className="flex items-center justify-between"><strong className="text-xl">Dispatch Desk</strong><button className="cursor-pointer text-sm text-blue-700 hover:underline" onClick={()=>setOrders([0,1,2])}>Reset</button></div>
      <div aria-live="polite" className="my-6 grid grid-cols-3 gap-2">{stages.map(stage=><div key={stage} className="rounded-lg bg-indigo-50 p-2 text-xs sm:p-4">{stage}<strong className="block text-2xl">{orders.filter(i=>stages[i]===stage).length}</strong></div>)}</div>
      {orders.map((stage,i)=><div key={i} className="flex items-center justify-between gap-2 border-t border-slate-200 py-4 text-sm">
        <span>#05{i+1}</span><span>{stages[stage]}</span>
        <button disabled={stage===2} className="cursor-pointer rounded-lg bg-blue-700 px-2 py-2 text-xs text-white disabled:cursor-default disabled:bg-slate-100 disabled:text-slate-600" onClick={()=>setOrders(orders.map((v,j)=>i===j?v+1:v))}>{["Mark ready","Collect","Complete"][stage]}</button>
      </div>)}
    </div>
  );
}

const projects = [
  {type:"Web", name:"Thread & Loom", art:Store, tone:"bg-[#e7cbb0]", copy:"An online clothing store that helps shoppers choose a size and track delivery.", steps:["Compare garments and check the size guide.","Choose a size and delivery option before checkout.","Track the shipment from the order page."]},
  {type:"Mobile", name:"Court Time", art:Booking, tone:"bg-[#a7dfce]", copy:"A court booking app for players who want to reserve a time without calling reception.", steps:["Check availability across courts for the day.","Choose a time and review the session length.","Confirm the reservation and view upcoming games."]},
  {type:"Software", name:"Dispatch Desk", art:Dashboard, tone:"bg-[#bfc6ff]", copy:"A shared order queue that keeps packing staff and the pickup desk in sync.", steps:["Find the next order in the packing queue.","Mark it ready so reception can see the update.","Record collection to take it off the active list."]},
];

const briefs = {
  Web: {
    audience: "Independent clothing retailers",
    headline: "Will this shirt fit?",
    challenge: "Shoppers have to leave the product page to find measurements. By the time they return, they may have forgotten which size they picked.",
    approach: "Put measurements next to the sizes and keep the selection visible in the bag, so shoppers can check it before paying.",
    subject: "Pocket tee",
    before: "Size not selected",
    after: "Size M · Chest 38–40 in",
    demo: "Choose a size, add one tee to the bag and remove it.",
    launch: ["Garment measurements and fit notes", "Stock checks by size and color", "Secure checkout and shipment tracking"],
  },
  Mobile: {
    audience: "Sports clubs and recreation centers",
    headline: "Is the court still free?",
    challenge: "Two players can request the same time by phone. Neither knows who has the court until reception calls back.",
    approach: "Check the slot again when a player confirms. If someone else booked it first, show the next available time.",
    subject: "Court A · 11:00",
    before: "Awaiting a call back",
    after: "Reserved · 60 minutes",
    demo: "Pick a time on Court A, reserve it and cancel the sample reservation.",
    launch: ["Shared calendar for staff and players", "Conflict checks for simultaneous requests", "Booking reminders and cancellation rules"],
  },
  Software: {
    audience: "Warehouse teams and pickup counters",
    headline: "Is the order ready?",
    challenge: "The customer has a receipt, but the pickup desk has to call the warehouse to find out whether the parcel is packed.",
    approach: "Show the packing team’s latest update at the pickup desk. Staff can see when to hand over a parcel and record collection.",
    subject: "Order #052",
    before: "Status unknown",
    after: "Ready for pickup",
    demo: "Advance three sample orders, watch the totals change and reset the queue.",
    launch: ["Connection to the existing order system", "Separate permissions for packing and pickup", "A timestamped history of each handoff"],
  },
};

export default function Portfolio() {
  const [index,setIndex]=useState(0);
  const {name,art:Art,tone,copy,steps}=projects[index];
  const brief = briefs[projects[index].type as keyof typeof briefs];
  return (
    <section id="project-demo" className="scroll-mt-20" aria-label="Interactive portfolio">
      <div role="group" aria-label="Choose a project" className="mb-6 flex flex-wrap gap-x-6 border-b border-blue-200 sm:gap-x-10">
        {projects.map((project,i)=>
          <button key={project.name} aria-pressed={index===i} onClick={()=>setIndex(i)}
            className="cursor-pointer border-b-2 border-transparent py-4 font-semibold text-slate-600 transition hover:text-blue-700 aria-pressed:border-blue-600 aria-pressed:text-blue-700">
            {project.type}
          </button>)}
      </div>
      <div className="grid overflow-hidden rounded-3xl bg-[#091f3f] lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col items-start p-6 text-white sm:p-10 lg:p-12">
          <div className="mb-8 flex w-full items-center justify-between">
            <span className="font-mono text-sm text-blue-200">0{index+1} / 03</span>
            <div className="flex gap-2">
              {[-1,1].map(dir=><button key={dir} aria-label={dir===1?"Next project":"Previous project"} onClick={()=>setIndex((index+dir+projects.length)%projects.length)} className="size-11 cursor-pointer rounded-full border border-white/40 text-xl hover:bg-white hover:text-blue-900">{dir===1?"→":"←"}</button>)}
            </div>
          </div>
          <div aria-live="polite">
            <h2 className="text-4xl font-semibold tracking-tighter sm:text-5xl">{name}</h2>
            <p className="mt-4 max-w-md text-lg leading-7 text-blue-100">{copy}</p>
          </div>
          <p className="my-7 border-l-2 border-blue-400 pl-4 text-sm leading-6">
            {["Pick a size and add the tee to your bag.","Choose a time and try reserving a court.","Move an order from packing to collection and watch the totals change."][index]}
          </p>
          <Link className="mt-auto rounded-full bg-white px-5 py-3 font-semibold text-blue-900 hover:bg-blue-100" href="/contact#inquiry">Discuss a similar project ↗</Link>
        </div>
        <div className={tone+" relative isolate grid min-h-96 place-items-center overflow-hidden px-4 py-12 sm:px-10"}>
          <div aria-hidden className="absolute -z-10 size-128 rounded-full border border-white/60 bg-white/15 ring-64 ring-white/10"/>
          <Art/>
          <span className="absolute bottom-3 text-xs font-medium text-slate-800">Interactive demo · No real transactions</span>
        </div>
      </div>
      <h2 className="mb-7 mt-14 text-3xl font-semibold tracking-tight">How {name} works</h2>
      <ol className="grid gap-6 md:grid-cols-3">{steps.map((step,i)=><li key={step} className="flex gap-4 border-t border-blue-200 pt-5 leading-7 text-slate-700"><span className="font-mono text-blue-700">0{i+1}</span>{step}</li>)}</ol>
      <section aria-labelledby="concept-title" className="mt-16 border-t border-slate-200 pt-12 lg:mt-20 lg:pt-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-blue-700">
              <span className="h-0.5 w-8 bg-blue-600"/>Behind the concept
            </p>
            <h2 id="concept-title" className="text-4xl font-semibold leading-tight tracking-tighter sm:text-5xl">{brief.headline}</h2>
            <p className="mt-3 text-slate-600">A design study for {brief.audience.toLowerCase()}.</p>
          </div>
          <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline">Explore our services <span aria-hidden>↗</span></Link>
        </div>
        <div className="relative grid gap-4 md:grid-cols-2 md:gap-6">
          {[
            {title:"The problem",text:brief.challenge,status:brief.before},
            {title:"The proposed fix",text:brief.approach,status:brief.after},
          ].map(({title,text,status},step)=>(
            <article key={title} className={"flex min-w-0 flex-col rounded-3xl p-6 sm:p-9 "+(step?"bg-[#eaf2ff]":"bg-[#f5f6f8]")}>
              <h3 className={"mb-3 text-2xl font-semibold tracking-tight "+(step?"text-blue-800":"text-slate-800")}>{title}</h3>
              <p className="mb-7 max-w-lg leading-7 text-slate-700">{text}</p>
              <div className="mt-auto flex items-center gap-4 rounded-2xl border border-white bg-white/90 p-4 shadow-sm sm:p-5">
                <span className={"grid size-11 shrink-0 place-items-center rounded-xl "+(step?"bg-blue-600 text-white":"bg-slate-100 text-slate-500")}>
                  <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={["M8 3a4 4 0 0 0 8 0l6 3-2 5-3-1v11H7V10l-3 1-2-5Z","M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15h2m4 0h2","M2 7l10-5 10 5v10l-10 5-10-5ZM2 7l10 5 10-5M12 12v10M7 4.5l10 5"][index]}/>
                  </svg>
                </span>
                <div>
                  <p className="font-semibold">{brief.subject}</p>
                  <p className={"mt-1 text-sm "+(step?"font-medium text-blue-700":"text-slate-600")}>{status}</p>
                </div>
              </div>
            </article>
          ))}
          <span aria-hidden className="absolute left-1/2 top-1/2 hidden size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-blue-600 text-xl text-white md:grid">→</span>
        </div>
      </section>
      <section aria-label="Demo and launch requirements" className="mt-14 grid overflow-hidden rounded-3xl bg-[#eef4ff] lg:mt-20 lg:grid-cols-[2fr_3fr]">
        <div className="relative isolate flex flex-col items-start overflow-hidden bg-[#0b2850] p-7 text-white sm:p-10 lg:p-12">
          <svg aria-hidden viewBox="0 0 300 300" className="absolute -bottom-28 -right-28 -z-10 size-80 text-blue-400/35" fill="none" stroke="currentColor">
            {[38,54,70,86,102,118,134,150].map(r=><circle key={r} cx="150" cy="150" r={r}/>)}
          </svg>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-blue-200"><span className="size-2 rounded-full bg-sky-300 ring-4 ring-blue-400/20"/>Interactive demo</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{name}</h2>
          <p className="mb-8 mt-3 max-w-sm leading-7 text-blue-100">{brief.demo}</p>
          <a href="#project-demo" className="mt-auto inline-flex items-center gap-5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-blue-950 transition hover:bg-blue-100">Back to demo <span aria-hidden>↑</span></a>
        </div>
        <div className="p-7 sm:p-10 lg:px-14 lg:py-12">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-700">Beyond the demo</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight">What a live version would need</h2>
          <ol className="mt-5 divide-y divide-blue-200/80">{brief.launch.map((item,i)=>(
            <li key={item} className="flex items-center gap-4 py-4 font-medium leading-6 last:pb-0">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white font-mono text-sm text-blue-700">0{i+1}</span>{item}
            </li>
          ))}</ol>
        </div>
      </section>
    </section>
  );
}
