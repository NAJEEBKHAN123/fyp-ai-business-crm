"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { api, Company, Contact, Interaction, Lead } from "../lib/api";

const panel = "min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm";
const field = "w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal focus:border-blue-500 focus:outline-blue-500";
const primary = "cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50";

type Props = { token: string; contacts: Contact[]; leads: Lead[]; onAdd: (contact: Contact) => void };

export default function CustomerDirectory({token, contacts, leads, onAdd}: Props) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("");
  const [selected, select] = useState<number>();
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    api.companies(token).then(setCompanies).catch(e => setError(e.message));
  }, [token]);
  const names = new Map(companies.map(c => [c.id, c.name]));
  const matches = contacts.filter(c => (!company || String(c.company_id) === company) &&
    [c.full_name, c.email, c.phone, names.get(c.company_id)].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const active = matches.find(c => c.id === selected) ?? matches[0];

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const contact = await api.createContact(token, {
        full_name: String(data.get("name")).trim(), company_id: Number(data.get("company")),
        email: String(data.get("email")).trim() || undefined, phone: String(data.get("phone")).trim() || undefined,
      });
      onAdd(contact);
      setQuery("");
      setCompany("");
      select(contact.id);
      setAdding(false);
    } catch { setError("Could not save the contact. Check the name, email and company."); }
    finally { setBusy(false); }
  }

  const options = companies.map(c => <option key={c.id} value={c.id}>{c.name} · #{c.id}</option>);
  return <div className="grid gap-5 text-sm text-slate-900">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-slate-600"><strong className="text-slate-900">{contacts.length}</strong> contacts · <strong className="text-slate-900">{companies.length}</strong> companies</p>
      <button className={primary} aria-expanded={adding} disabled={busy} onClick={() => setAdding(!adding)}>{adding ? "Cancel" : "＋ Add contact"}</button>
    </div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    {adding && <form onSubmit={save} className={panel + " grid gap-4 p-5 sm:grid-cols-2 [&_label]:grid [&_label]:gap-2 [&_label]:font-semibold"}>
      <label>Full name<input autoFocus required minLength={2} maxLength={160} name="name" className={field}/></label>
      <label>Company<select required name="company" defaultValue={company} className={field}><option value="">Select company</option>{options}</select></label>
      <label>Email (optional)<input type="email" name="email" className={field}/></label>
      <label>Phone (optional)<input type="tel" name="phone" maxLength={40} className={field}/></label>
      <button disabled={busy} className={primary + " justify-self-start"}>{busy ? "Saving…" : "Save contact"}</button>
      {!companies.length && <a href="#leads" className="text-blue-700">Create a lead to add a company →</a>}
    </form>}
    <div className="grid items-start gap-5 xl:grid-cols-[1.4fr_1fr]">
      <section className={panel + " overflow-hidden"}>
        <h2 className="px-5 pt-5 text-lg font-semibold">Contact directory</h2>
        <div className="grid gap-3 p-5 sm:grid-cols-[1.4fr_1fr]">
          <input type="search" aria-label="Search contacts" className={field} placeholder="Search name, company, email or phone" value={query} onChange={e => setQuery(e.target.value)}/>
          <select aria-label="Filter by company" className={field} value={company} onChange={e => setCompany(e.target.value)}><option value="">All companies</option>{options}</select>
        </div>
        {matches.map(c => <button key={c.id} onClick={() => select(c.id)} aria-pressed={active.id === c.id}
          className="flex w-full cursor-pointer items-center gap-3 border-t border-slate-100 p-5 text-left hover:bg-slate-50 aria-pressed:bg-blue-50 aria-pressed:shadow-[inset_3px_0_#2563eb]">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-100 font-bold text-blue-800">{c.full_name.trim().split(/\s+/).slice(0,2).map(n => n[0]).join("").toUpperCase()}</span>
          <span className="min-w-0 flex-1"><strong className="block truncate">{c.full_name}</strong>
            <span className="block truncate text-slate-600">{names.get(c.company_id) ?? "Company #" + c.company_id}</span>
            <span className="block truncate text-xs text-slate-500">{c.email || c.phone || "No contact details"}</span>
          </span><span aria-hidden className="text-xl text-blue-600">›</span>
        </button>)}
        {!matches.length && <p className="p-6 text-slate-500">{contacts.length ? "No matches. Try a different name or company." : "Add your first contact to get started."}</p>}
      </section>
      {active && <History key={active.id} contact={active} token={token} leads={leads.filter(l => l.company_id === active.company_id)}/>}
    </div>
  </div>;
}

function History({contact, token, leads}: {contact: Contact; token: string; leads: Lead[]}) {
  const [items, setItems] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    api.history(token, contact.id).then(setItems).catch(() => setError("Could not load history.")).finally(() => setLoading(false));
  }, [token, contact.id]);

  async function log(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const notes = String(data.get("notes")).trim();
    if (notes.length < 3) return setError("Enter at least three characters.");
    setSaving(true);
    try {
      const entry = await api.logInteraction(token, {contact_id: contact.id, company_id: contact.company_id,
        interaction_type: String(data.get("type")), lead_id: Number(data.get("lead")) || null, notes});
      setItems(previous => [entry, ...previous]);
      form.reset();
      setError("");
    } catch { setError("Could not save this note. Please retry."); }
    finally { setSaving(false); }
  }
  return <section className={panel + " p-5 [overflow-wrap:anywhere]"}>
    <h2 className="text-lg font-semibold">{contact.full_name}</h2>
    {contact.email && <a className="block text-blue-700 hover:underline" href={"mailto:" + contact.email}>{contact.email}</a>}
    {contact.phone && <a className="block text-blue-700" href={"tel:" + contact.phone}>{contact.phone}</a>}
    <h3 className="mt-5 border-t border-slate-200 pt-5 font-semibold">Log an interaction</h3>
    <form onSubmit={log} className="my-3 grid gap-3">
      <select name="type" aria-label="Interaction type" className={field}>{["Call","Meeting","Email","Follow-up","Note"].map(t => <option key={t}>{t}</option>)}</select>
      <select name="lead" aria-label="Related lead" className={field}><option value="">No linked lead</option>{leads.map(l => <option key={l.id} value={l.id}>#{l.id} · {l.title}</option>)}</select>
      <textarea name="notes" aria-label="Interaction notes" required minLength={3} rows={3} className={field} placeholder="What did you discuss? What happens next?"/>
      <button disabled={loading || saving} className={primary}>{saving ? "Saving…" : "Save interaction"}</button>
    </form>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <h3 className="mb-3 mt-6 font-semibold">Interaction history</h3>
    {loading ? "Loading…" : !items.length && !error && <p className="text-slate-500">No interactions recorded yet.</p>}
    {items.map(item => <article key={item.id} className="border-l-2 border-blue-200 pb-4 pl-3">
      <strong>{item.interaction_type}</strong> <span className="text-xs text-slate-500">{new Date(item.occurred_at + "Z").toLocaleString()}</span>
      <p className="whitespace-pre-wrap text-slate-700">{item.notes}</p>
      {item.lead_id && <Link className="text-blue-700" href={"/crm/leads/" + item.lead_id}>Lead #{item.lead_id} →</Link>}
    </article>)}
  </section>;
}
