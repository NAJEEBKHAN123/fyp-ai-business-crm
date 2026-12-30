"use client";

import type { Lead } from "../lib/api";
import { FormEvent, useEffect, useState } from "react";

type Note = { kind: "question" | "confirmed"; text: string };
type Appointment = { status: "pending"|"confirmed"|"cancelled"; starts_at: string|null; reference: string|null };
type Review = { appointment?: Appointment|null; can_verify: boolean; title: string; company: string; inquiry: string; source: string; email: string | null; notes: Note[] };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = localStorage.getItem("crm_token");
  if (!token) throw new Error("Sign in to the staff workspace first.");
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";
  const response = await fetch(base + path, { ...init, cache: "no-store", headers: {
    Authorization: "Bearer " + token, "Content-Type": "application/json",
  } });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(typeof body.detail === "string" ? body.detail : "Request failed.");
  }
  return response.json();
}


export function ReviewScreen({ id }: { id: string }) {
  const path = "/leads/" + encodeURIComponent(id);
  const [review, setReview] = useState<Review | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [kind, setKind] = useState<Note["kind"]>("question");
  const [suggestion, setSuggestion] = useState("");
  useEffect(() => {
    let active = true;
    request<Review>(path + "/review").then(data => { if (active) setReview(data); })
      .catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [path]);

  async function appointmentAction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!review?.appointment || busy) return;
    const cancel = review.appointment.status === "confirmed";
    if (cancel && !window.confirm("Record the cancellation in CRM? This does not cancel the provider booking.")) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setBusy("appointment");
    setError("");
    try {
      if (!cancel) fields.starts_at = new Date(String(fields.starts_at)).toISOString();
      const appointment = await request<Appointment>(path + "/appointment/" + (cancel ? "cancel" : "confirm"), {
        method: "POST", body: cancel ? undefined : JSON.stringify(fields),
      });
      setReview({...review, appointment});
    } catch (e) {setError(e instanceof Error ? e.message : "Unable to update appointment.");}
    finally {setBusy("");}
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const note = Object.fromEntries(new FormData(form));
    setBusy("save");
    setError("");
    try {
      const saved = await request<Note>(path + "/review", { method: "POST", body: JSON.stringify(note) });
      setReview(old => old && ({ ...old, notes: [...old.notes, saved] }));
      form.reset();
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save."); }
    finally { setBusy(""); }
  }

  async function analyze() {
    setBusy("ai");
    setError("");
    try {
      const data = await request<{ suggestion: string }>(path + "/suggestions", { method: "POST" });
      setSuggestion(data.suggestion);
    } catch (e) { setError(e instanceof Error ? e.message : "Analyzer unavailable."); }
    finally { setBusy(""); }
  }

  const groups = [
    {key: "question", label: "Clarification questions", tone: "bg-amber-50 text-amber-900"},
    {key: "confirmed", label: "Confirmed requirements", tone: "bg-emerald-50 text-emerald-900"},
  ] as const;

  return <section className="min-w-0 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-900 shadow-sm [overflow-wrap:anywhere] sm:p-6">
    {error && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-amber-900">{error}</p>}
    {!review && !error && <p role="status">Loading inquiry…</p>}
    {review && <>
      <header>
        <p className="text-xs font-semibold text-blue-700">Lead #{id} · {review.source}</p>
        <h2 className="my-1 text-xl font-bold tracking-tight">{review.title}</h2>
        <p className="text-slate-600">{review.company} {review.email && <a className="text-blue-700 hover:underline" href={"mailto:" + review.email}>{review.email}</a>}</p>
      </header>
      {review.appointment && <section className="rounded-xl border border-blue-200 p-5">
        <h3 aria-live="polite" className="text-lg font-semibold">Consultation · {review.appointment.status}</h3>
        {review.appointment.starts_at && <p className="mt-2">{new Date(review.appointment.starts_at).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"long"})} · {review.appointment.reference}</p>}
        {review.appointment.status === "pending" && <p className="mt-2 text-slate-600">No slot confirmed. An administrator or reviewer must verify the booking against the provider or client email.</p>}
        {review.can_verify && review.appointment.status !== "cancelled" && <form onSubmit={appointmentAction} className="mt-4 grid gap-4 [&_input]:block [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:p-2">
          {review.appointment.status === "pending" && <>
            <label>Verified through<select name="provider" className="ml-2 rounded-lg border p-2"><option>Email</option><option>Calendly</option><option>TidyCal</option></select></label>
            <label>Attendee email from confirmation<input name="email" type="email" required/></label>
            <label>Booking ID or email message ID<input name="reference" required minLength={3} maxLength={150}/></label>
            <label>Confirmed time ({Intl.DateTimeFormat().resolvedOptions().timeZone})<input name="starts_at" type="datetime-local" required min={new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)}/></label>
          </>}
          <button disabled={!!busy} className="rounded-lg bg-blue-700 p-3 font-semibold text-white disabled:opacity-50">{review.appointment.status === "pending" ? "Record verified booking" : "Record cancellation"}</button>
        </form>}
      </section>}
      <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
        <h3 className="font-semibold text-blue-900">Original inquiry</h3>
        <blockquote className="my-3 whitespace-pre-wrap leading-6">{review.inquiry}</blockquote>
        <button disabled={!!busy} onClick={analyze} className="cursor-pointer rounded-lg border border-blue-200 bg-white px-3 py-2 font-semibold text-blue-700 hover:border-blue-500 disabled:opacity-60">
          {busy === "ai" ? "Analyzing…" : "✧ Suggest requirements and questions"}
        </button>
        {suggestion && <div className="mt-4 border-t border-blue-200 pt-3"><strong>AI suggestions · Not confirmed</strong><p className="mt-2 whitespace-pre-wrap">{suggestion}</p></div>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
        {groups.map(group => {
          const notes = review.notes.filter(n => n.kind === group.key);
          return <section key={group.key} className="rounded-xl border border-slate-200 p-4">
            <h3 className="flex items-start justify-between gap-2 font-semibold">{group.label}
              <span className={"rounded-md px-2 " + group.tone}>{notes.length}</span>
            </h3>
            {!notes.length && <p className="mt-2 text-slate-500">{group.key === "question" ? "No questions recorded." : "Nothing confirmed yet."}</p>}
            <ul className="list-disc pl-4">{notes.map((n,i) => <li key={i} className="mt-2 whitespace-pre-wrap">{n.text}</li>)}</ul>
          </section>;
        })}
      </div>
      <form onSubmit={save} className="grid gap-3">
        <div className="flex flex-wrap gap-2">
          {groups.map(g => <button type="button" key={g.key} aria-pressed={kind === g.key} onClick={() => setKind(g.key)}
            className="cursor-pointer rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 aria-pressed:bg-blue-600 aria-pressed:text-white">
            {g.key === "question" ? "Ask for clarification" : "Record confirmed scope"}
          </button>)}
        </div>
        <input type="hidden" name="kind" value={kind}/>
        <label className="font-semibold">{kind === "question" ? "Question for the client" : "Staff-confirmed requirement"}
          <textarea name="text" required maxLength={4000} rows={3} disabled={busy === "save"}
            placeholder={kind === "question" ? "Which payment methods should the store accept?" : "The store must support cash on delivery."}
            className="mt-2 block w-full rounded-lg border border-slate-300 p-3 font-normal focus:outline-blue-600"/>
        </label>
        <button disabled={!!busy} className="cursor-pointer justify-self-end rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
          {busy === "save" ? "Saving…" : kind === "question" ? "Save question" : "Save requirement"}
        </button>
      </form>
    </>}
  </section>;
}

export default function Requirements({leads, labels}: {leads: Lead[]; labels: Record<string,string>}) {
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("");
  const [selected, select] = useState<number>();
  const results = leads.filter(l => (!stage || l.stage === stage) &&
    [l.title, l.original_inquiry, "#" + l.id].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const active = leads.find(l => l.id === selected) ?? leads[0];
  return <div className="grid items-start gap-5 lg:grid-cols-[minmax(250px,32%)_minmax(0,1fr)]">
    <aside className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white text-sm shadow-sm">
      <div className="grid gap-3 p-4">
        <h2 className="font-semibold">Inquiries · {results.length}</h2>
        <input type="search" aria-label="Search inquiries" placeholder="Search title, inquiry or #ID" value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 rounded-lg border border-slate-300 p-2.5"/>
        <select aria-label="Filter by stage" value={stage} onChange={e => setStage(e.target.value)} className="min-w-0 rounded-lg border border-slate-300 p-2.5">
          <option value="">All stages</option>
          {Object.entries(labels).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </div>
      <div className="max-h-56 overflow-y-auto lg:max-h-[60dvh]">
        {results.map(l => <button key={l.id} aria-pressed={active?.id === l.id} onClick={() => select(l.id)}
          className="block w-full cursor-pointer border-t border-slate-100 p-4 text-left hover:bg-slate-50 aria-pressed:bg-blue-50 aria-pressed:shadow-[inset_3px_0_#2563eb]">
          <span className="text-xs font-semibold text-blue-700">#{l.id} · {labels[l.stage]}</span>
          <strong className="my-1 block truncate">{l.title}</strong>
          <span className="block truncate text-slate-500">{l.original_inquiry}</span>
        </button>)}
        {!results.length && <p className="p-4">No matching inquiries.</p>}
      </div>
    </aside>
    {active && <ReviewScreen key={active.id} id={String(active.id)}/>}
  </div>;
}
