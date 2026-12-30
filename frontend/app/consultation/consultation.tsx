"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";

const steps = ["Contact", "Project", "Budget & timing", "Review", "Schedule"];
const labels = {
  name: "Your name", company: "Company or organization", email: "Contact email",
  service: "Service", message: "Project requirements", budget: "Budget and currency",
  timeline: "Target delivery date or timeframe", availability: "Preferred meeting time and time zone",
};
const input = "mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal focus:outline-blue-600";
const primary = "inline-block cursor-pointer rounded-full bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60";

export function Consultation({bookingUrl}:{bookingUrl:string|null}) {
  const [step,setStep] = useState(0);
  const [data,setData] = useState({name:"",company:"",email:"",service:"",message:"",budget:"",timeline:"",availability:""});
  const [status,setStatus] = useState<"idle"|"sending"|"error">("idle");
  const key = useRef("");
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = status==="sending";

  function go(next:number) {
    setStep(next);
    setStatus("idle");
    requestAnimationFrame(()=>heading.current?.focus());
  }

  function bind(name:keyof typeof data) {
    return {name,required:true,value:data[name],className:input,
      onChange:(event:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>{
        const value=event.target.value;
        event.target.setCustomValidity(value && !value.trim() ? "Please enter a value." : "");
        setData(old=>({...old,[name]:value}));
      }};
  }

  async function advance(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || step>=4) return;
    if (step<3) {
      if (step===1 && data.message.trim().length<5) {setStatus("error");return;}
      go(step+1);
      return;
    }
    setStatus("sending");
    try {
      key.current ||= crypto.randomUUID();
      const {name,company,email,service,message,budget,timeline,availability}=data;
      const base=process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";
      const response=await fetch(base+"/public/inquiries",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name,company,email,consultation:true,submission_id:key.current,
          message:["Consultation request: "+service,"Budget: "+budget,"Timeline: "+timeline,"Availability: "+availability,"",message].join("\n")}),
      });
      if (!response.ok || (await response.json()).received!==true) throw new Error();
      go(4);
    } catch {setStatus("error");}
  }

  return <section id="inquiry" className="bg-linear-to-b from-blue-50 to-white px-4 py-12 font-sans text-[#0a2041]">
    <div className="mx-auto max-w-3xl">
      <h1 className="text-4xl font-semibold tracking-tighter sm:text-6xl">Request a <em className="font-serif font-normal text-blue-600">consultation.</em></h1>
      <p className="mt-4 leading-7 text-slate-600">Review your details before sending. A request alone doesn’t reserve a time.</p>
      <ol className="my-8 flex gap-2">{steps.map((name,i)=><li key={name} aria-current={step===i?"step":undefined} className="flex-1">
        <div className={"mb-2 h-1.5 rounded-full "+(i<=step?"bg-blue-600":"bg-blue-100")}/>
        <span className="hidden text-sm sm:inline">{name}</span>
      </li>)}</ol>
      <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-900/5 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Step {step+1} of 5</p>
        <h2 ref={heading} tabIndex={-1} className="my-5 text-3xl font-semibold tracking-tight outline-none">{["How can we reach you?","What do you need?","Budget and timing","Review your request","Request received"][step]}</h2>
        {step===4 ? <div className="space-y-5">
          <p role="status">Your request is saved. No appointment has been confirmed yet.</p>
          {bookingUrl ? <><p>Use the same email when scheduling so staff can match your booking to your request.</p><a className={primary} href={bookingUrl}>Choose a meeting time ↗</a></> :
            <p>Online scheduling isn’t available. Our team will follow up by email to agree on a time.</p>}
          <Link className="block font-semibold text-blue-700" href="/">Return home →</Link>
        </div> : <form onSubmit={advance}>
          <fieldset key={step} disabled={busy} className="grid min-w-0 gap-5 text-sm font-semibold">
            {step===0 && <>
              <label>Your name<input {...bind("name")} autoComplete="name" maxLength={160}/></label>
              <label>Company or organization<input {...bind("company")} autoComplete="organization" maxLength={160}/></label>
              <label>Contact email<input {...bind("email")} type="email" autoComplete="email" maxLength={255}/></label>
            </>}
            {step===1 && <>
              <label>Service<select {...bind("service")}><option value="">Choose a service</option>{["Website or online store","Mobile app","Custom software","Product design","Not sure yet"].map(s=><option key={s}>{s}</option>)}</select></label>
              <label>Project requirements<textarea {...bind("message")} maxLength={3500} minLength={5} rows={5} placeholder="Who will use it and what should they be able to do?"/></label>
            </>}
            {step===2 && <>
              <label>Budget and currency<input {...bind("budget")} maxLength={100} placeholder="A rough range or Not sure yet"/></label>
              <label>Target delivery date or timeframe<input {...bind("timeline")} maxLength={100} placeholder="For example, within three months or flexible"/></label>
              <label>Preferred meeting time and time zone<input {...bind("availability")} maxLength={120} placeholder="Weekdays after 2 pm, Pakistan time"/></label>
            </>}
            {step===3 && <dl className="divide-y divide-blue-100">{Object.entries(data).map(([name,value])=><div key={name} className="grid gap-1 py-3 sm:grid-cols-[2fr_3fr]">
              <dt>{labels[name as keyof typeof labels]}</dt><dd className="whitespace-pre-wrap font-normal text-slate-700 [overflow-wrap:anywhere]">{value}</dd>
            </div>)}</dl>}
          </fieldset>
          {status==="error" && <p role="alert" className="mt-4 text-red-700">{step===1?"Enter at least five characters for your project.":"We couldn’t confirm receipt. Check your details and connection, then retry."}</p>}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            {step>0 && <button type="button" disabled={busy} className="cursor-pointer font-semibold text-blue-700" onClick={()=>go(step-1)}>← Back</button>}
            <button key={step} disabled={busy} type="submit" className={primary+" ml-auto"}>{busy?"Sending…":step===3?"Send request":step===2?"Review request →":"Continue →"}</button>
          </div>
        </form>}
      </div>
    </div>
  </section>;
}
