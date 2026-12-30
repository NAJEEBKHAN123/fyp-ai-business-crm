"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

export function ProjectInquiry({ consultation = false }: { consultation?: boolean }) {
  const key = useRef("");
  const messageField = useRef<HTMLTextAreaElement>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAsking(true);
    setAnswer("");
    try {
      const response = await fetch("/api/project-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!response.ok) throw new Error("Question failed");
      setAnswer((await response.json()).answer);
    } catch {
      setAnswer("Chat is unavailable. You can still send the inquiry form below.");
    } finally {
      setAsking(false);
    }
  }
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      key.current ||= crypto.randomUUID();
      const fields = Object.fromEntries(new FormData(event.currentTarget));
      if (consultation) {
        fields.message = "Consultation request: " + fields.service + "\nAvailability: " + fields.availability + "\n" + fields.message;
        delete fields.service;
        delete fields.availability;
      }
      const base = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";
      const response = await fetch(base + "/public/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, submission_id: key.current }),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const chat = (status !== "sent" && <details className={consultation ? "mb-5 rounded-lg border border-blue-200 p-4" : "mt-5 rounded-xl bg-white p-4 text-slate-900 text-sm leading-6 [overflow-wrap:anywhere] [&_input]:mt-2 [&_input]:bg-white [&_button]:cursor-pointer"}>
        <summary className="cursor-pointer font-semibold text-blue-800">Have a question first?</summary>
        <form onSubmit={ask} className="mt-4 grid gap-3">
          <label>Ask about project inquiries<input required maxLength={500} value={question} disabled={asking} onChange={event => { setQuestion(event.target.value); setAnswer(""); }} className="block w-full rounded border p-2" /></label>
          <button disabled={asking} className="justify-self-start font-semibold text-blue-700">{asking ? "Looking up information…" : "Ask a question →"}</button>
        </form>
        <p aria-live="polite" className="mt-3">{answer}</p>
        {answer && <button type="button" className="mt-3 underline" onClick={() => {
          const field = messageField.current;
          if (field && !field.value.trim()) field.value = question;
          field?.focus();
        }}>Continue to the inquiry form</button>}
      </details>);
  const inquiry = (status === "sent" ? <p role="status" className="rounded-xl bg-blue-50 p-6 leading-7 text-blue-950">Inquiry received. The team can now review your request and contact you by email.</p> :
        <form onSubmit={submit} className={consultation ? "grid gap-5 rounded-xl border border-blue-100 bg-white p-6" : "grid gap-5 [&_input]:bg-slate-50 [&_textarea]:bg-slate-50 [&_input]:border-slate-200 [&_textarea]:border-slate-200 [&_label]:text-sm [&_label]:font-semibold [&_input]:mt-2 [&_textarea]:mt-2 [&_input]:rounded-xl [&_textarea]:rounded-xl [&_input]:font-normal [&_textarea]:font-normal [&_input]:text-base [&_textarea]:text-base [&_input:focus]:outline-blue-600 [&_textarea:focus]:outline-blue-600 [&_button]:cursor-pointer [&_button]:rounded-full [&_button]:bg-blue-600 [&_button]:py-4 [&_button:hover]:bg-blue-700 [&_[role=alert]]:text-red-700"}>
          <fieldset disabled={status === "sending"} className={consultation ? "grid gap-4" : "grid min-w-0 gap-5 sm:grid-cols-2 [&>*:nth-child(n+3)]:col-span-full"}>
            {[["Your name", "name"], ["Company or organization", "company"], ["Contact email", "email"]].map(([label, name]) =>
              <label key={name}>{label}<input placeholder={consultation ? undefined : name === "name" ? "Full name" : name === "company" ? "Company name" : "you@company.com"} required autoComplete={name === "company" ? "organization" : name} name={name} type={name === "email" ? "email" : "text"} maxLength={name === "email" ? 255 : 160} className="mt-1 block w-full rounded-md border border-slate-300 p-3" /></label>
            )}
            {consultation && <>
              <label>Service<select className="mt-1 block w-full rounded-md border border-slate-300 p-3" name="service">
                {["Website or online store", "Mobile app", "Custom software", "Product design", "Not sure yet"].map(s => <option key={s}>{s}</option>)}
              </select></label>
              <label>Preferred time and time zone<input required maxLength={120} name="availability" placeholder="Weekdays after 2 pm, Pakistan time" className="mt-1 block w-full rounded-md border border-slate-300 p-3"/></label>
            </>}
            <label>What would you like to build?<textarea placeholder={consultation ? undefined : "For example, we’d like customers to book appointments online instead of calling reception."} ref={messageField} required name="message" minLength={5} maxLength={consultation ? 3800 : 4000} rows={4} className="mt-1 block w-full rounded-md border border-slate-300 p-3" /></label>
            <button className="rounded-md bg-blue-700 p-3 font-semibold text-white disabled:opacity-60">{status === "sending" ? "Sending…" : consultation ? "Request a consultation" : "Send project inquiry"}</button>
          </fieldset>
          {status === "error" && <p role="alert">We couldn’t confirm receipt. Check your details and connection, then try again.</p>}
        </form>);

  if (consultation) {
    return (
      <section id="inquiry" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-16">
        <h1 className="font-serif text-5xl tracking-tight">Request a consultation</h1>
        <p className="my-5 text-slate-600">Tell us what you’d like to discuss and when you’re available. We’ll arrange a time by email. This request does not reserve a slot.</p>
        {chat}
        {inquiry}
      </section>
    );
  }

  return (
    <section id="inquiry" className="grid scroll-mt-24 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-[0_22px_65px_-35px_#123e8040] lg:grid-cols-[1.4fr_1fr]">
      <div className="min-w-0 p-5 sm:p-9 lg:p-12">
        <h2 className="text-3xl font-semibold tracking-tight">{status === "sent" ? "Thanks for getting in touch." : "Send a project inquiry"}</h2>
        <p className="mb-7 mt-2 text-sm leading-6 text-slate-600">{status === "sent" ? "Your message is with the studio." : "All fields are required. We’ll reply by email."}</p>
        {inquiry}
      </div>
      <aside className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden bg-linear-to-br from-[#102e64] via-[#103b94] to-[#155cff] p-6 text-white sm:p-10 lg:p-12">
        <svg aria-hidden viewBox="0 0 340 155" className="mb-5 w-full max-w-80 self-center">
          <defs>
            <linearGradient id="paper" x2="0.7" y2="1"><stop stopColor="white"/><stop offset="1" stopColor="#abcfff"/></linearGradient>
          </defs>
          <path d="M-5 104C73 185 102 10 39 64S117 155 207 54" stroke="#aacdff" strokeWidth="1.5" strokeDasharray="5 6" fill="none"/>
          <g transform="rotate(-10 204 80)">
            <path d="M120 60L281 22L183 135L179 88Z" fill="#76aaff"/>
            <path d="M120 60L281 22L179 88Z" fill="url(#paper)"/>
            <path d="M183 135L204 89L232 99Z" fill="#457be8"/>
            <path d="M193 93L281 22L254 133Z" fill="url(#paper)"/>
          </g>
          <path d="M104 21v16m-8-8h16m183 61v20m-10-10h20M70 125v10m-5-5h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <h2 className="text-3xl font-semibold tracking-tight">Prefer a call?</h2>
        <p className="mt-3 max-w-sm leading-7 text-blue-100">Tell us when you’re available and what you’d like to discuss. We’ll confirm a time by email.</p>
        <Link href="/consultation" className="mt-6 self-start rounded-full bg-white px-5 py-3 text-sm font-semibold text-blue-900 hover:bg-blue-50">Request a consultation ↗</Link>
        {status !== "sent" && <div className="mt-8 border-t border-white/25">{chat}</div>}
      </aside>
    </section>
  );
}
