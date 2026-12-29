"use client";

import { useRef, useState, type FormEvent } from "react";

export function ProjectInquiry() {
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

  return (
    <section id="inquiry" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-16">
      <h1 className="font-serif text-5xl">Discuss a project</h1>
      <p className="my-5 text-slate-600">Tell the agency what you need. Your request goes to the CRM for staff review. No account is needed.</p>
      {status !== "sent" && <details className="mb-5 rounded-lg border border-blue-200 p-4">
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
        }}>Continue to the inquiry form ↓</button>}
      </details>}
      {status === "sent" ? <p role="status" className="rounded-lg bg-blue-50 p-6">Inquiry received. The team can now review your request and contact you by email.</p> :
        <form onSubmit={submit} className="grid gap-5 rounded-xl border border-blue-100 bg-white p-6">
          <fieldset disabled={status === "sending"} className="grid gap-4">
            {[["Your name", "name"], ["Company or organization", "company"], ["Contact email", "email"]].map(([label, name]) =>
              <label key={name}>{label}<input required name={name} type={name === "email" ? "email" : "text"} maxLength={name === "email" ? 255 : 160} className="mt-1 block w-full rounded-md border border-slate-300 p-3" /></label>
            )}
            <label>What would you like to build?<textarea ref={messageField} required name="message" minLength={5} maxLength={4000} rows={4} className="mt-1 block w-full rounded-md border border-slate-300 p-3" /></label>
            <button className="rounded-md bg-blue-700 p-3 font-semibold text-white disabled:opacity-60">{status === "sending" ? "Sending…" : "Send project inquiry"}</button>
          </fieldset>
          {status === "error" && <p role="alert">We couldn’t confirm receipt. Check your details and connection, then try again.</p>}
        </form>}
    </section>
  );
}
