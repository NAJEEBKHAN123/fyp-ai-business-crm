"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  {name:"Websites & stores", title:"Make it easy to buy online.", copy:"Give shoppers a clear route from browsing your catalog to checking out. Your team can update products and prices without editing code.", items:["Responsive website","Product catalog","Cart and checkout"], example:"Online store"},
  {name:"Mobile apps", title:"Put bookings in your customers’ hands.", copy:"Let customers find an open slot, book a visit and reschedule from their phone without calling your team.", items:["iOS and Android apps","Live availability","Appointment reminders"], example:"Booking app"},
  {name:"Custom software", title:"Keep orders in one place.", copy:"Replace scattered spreadsheets with a shared workspace. Staff can see which orders need attention and who’s handling each one.", items:["Staff dashboards","Role-based access","API integrations"], example:"Order dashboard"},
  {name:"Product design", title:"Test the idea before you build.", copy:"Turn a rough idea into a clickable prototype. Watch people try the most important task and refine confusing steps before development.", items:["User journeys","Interactive prototypes","Usability testing"], example:"Checkout flow"},
];

function Preview({index}:{index:number}) {
  return <div aria-hidden="true" className="relative isolate grid min-h-80 place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-[#82c5ff] via-[#356bfb] to-[#143ab9] p-5 sm:min-h-96 sm:p-10">
    <div className="absolute -z-10 size-[75%] rotate-45 rounded-[20%] border border-white/30 ring-40 ring-white/10 outline-1 outline-offset-80 outline-white/20"/>
    {index===0 && <div className="w-full max-w-md -rotate-3 overflow-hidden rounded-xl bg-white shadow-2xl">
      <div className="flex items-center gap-1.5 bg-slate-100 p-3">{[1,2,3].map(n=><span key={n} className="size-2 rounded-full bg-slate-300"/>)}</div>
      <div className="flex justify-between p-4 text-xs font-bold tracking-widest"><span>FORM.</span><span>Bag (1)</span></div>
      <div className="mx-3 mb-3 grid grid-cols-2 items-center rounded-lg bg-[#f0ede6] p-4">
        <div><p className="font-serif text-2xl leading-tight sm:text-4xl">Orbit lamp</p><p className="my-3 text-sm">$85</p><span className="inline-block rounded-full bg-slate-900 px-3 py-2 text-xs text-white">Add to bag</span></div>
        <svg viewBox="0 0 160 180"><defs><linearGradient id="lamp"><stop stopColor="#122193"/><stop offset=".45" stopColor="#5e94ff"/><stop offset="1" stopColor="#1337cc"/></linearGradient></defs>
          <ellipse cx="86" cy="156" rx="62" ry="9" fill="#d6d1cc"/><path d="M70 76H90L110 150Q80 162 50 150Z" fill="url(#lamp)"/><ellipse cx="80" cy="85" rx="69" ry="10" fill="#ffdf9b"/><path d="M11 85a69 69 0 0 1 138 0Q80 75 11 85" fill="url(#lamp)"/></svg>
      </div>
    </div>}
    {index===1 && <div className="w-56 rounded-[2rem] border-[6px] border-slate-900 bg-white p-4 shadow-2xl">
      <div className="mx-auto mb-5 h-2 w-16 rounded-full bg-slate-900"/><strong className="text-xl">Book a visit</strong><p className="my-3 text-sm">Wednesday, May 12</p>
      <div className="grid grid-cols-2 gap-2">{["09:00","10:30","12:00","14:00"].map(t=><span key={t} className="rounded-lg bg-blue-50 p-2 text-center text-sm [&:nth-child(2)]:bg-blue-600 [&:nth-child(2)]:text-white">{t}</span>)}</div>
      <div className="mt-5 rounded-xl bg-blue-600 p-3 text-center text-sm text-white">Confirm time</div></div>}
    {index===2 && <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-2xl"><strong className="text-xl">Weekly orders</strong>
      <div className="my-5 flex h-28 items-end gap-2 border-b border-slate-200">{[35,60,48,76,92,55,68].map(h=><div key={h} style={{height:h+"%"}} className="flex-1 rounded-t bg-blue-200 [&:nth-child(5)]:bg-blue-600"/>)}</div>
      {["Processing","Dispatched","Delivered"].map((status,i)=><div key={status} className="flex justify-between py-1 text-sm"><span>#104{i}</span><span>{status}</span></div>)}</div>}
    {index===3 && <div className="flex items-center gap-2">{["Bag","Delivery","Pay"].map((label,i)=><div key={label} className="w-20 rounded-lg bg-white p-2 shadow-lg sm:w-24"><strong className="text-xs">{label}</strong><div className="my-3 h-14 rounded bg-blue-100"/>{Array.from({length:i+1},(_,j)=><div key={j} className="mb-2 h-1 rounded bg-slate-200"/>)}<div className="mt-5 h-4 rounded bg-blue-600"/></div>)}</div>}
    <span className="absolute bottom-3 left-5 text-xs font-medium text-white">Concept · {services[index].example}</span>
  </div>;
}

export default function ServiceExplorer() {
  const [index,setIndex]=useState(0);
  const service=services[index];
  return <>
    <div role="group" aria-label="Choose a service" className="my-9 grid grid-cols-2 gap-1 rounded-2xl border border-blue-100 bg-white p-1.5 shadow-sm md:grid-cols-4">
      {services.map(({name},i)=><button key={name} onClick={()=>setIndex(i)} aria-pressed={index===i} className="cursor-pointer rounded-xl px-2 py-4 text-sm font-semibold transition hover:bg-blue-50 aria-pressed:bg-blue-600 aria-pressed:text-white sm:text-base">{name}</button>)}
    </div>
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div aria-live="polite">
        <h2 className="max-w-lg text-4xl font-semibold leading-tight tracking-[-.045em] sm:text-5xl">{service.title}</h2>
        <p className="mt-5 max-w-lg text-lg leading-7 text-slate-600">{service.copy}</p>
        <ul className="my-6 space-y-2">{service.items.map(item=><li key={item}><span aria-hidden className="mr-3 text-blue-600">✓</span>{item}</li>)}</ul>
        <Link href="/contact#inquiry" className="inline-block rounded-full bg-[#102d49] px-6 py-3.5 font-semibold text-white hover:bg-blue-700">Discuss a project ↗</Link>
      </div>
      <Preview index={index}/>
    </div>
  </>;
}
