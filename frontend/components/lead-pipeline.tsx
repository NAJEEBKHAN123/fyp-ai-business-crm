"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, Lead } from "../lib/api";

const colors: Record<string, string> = {
  new_inquiry: "bg-blue-50 text-blue-700",
  requirements_gathering: "bg-violet-50 text-violet-700",
  estimate_in_progress: "bg-amber-50 text-amber-800",
  proposal_sent: "bg-cyan-50 text-cyan-800",
  won: "bg-emerald-50 text-emerald-800",
  lost: "bg-rose-50 text-rose-700",
};

type Props = {
  token: string;
  leads: Lead[];
  labels: Record<string, string>;
  onUpdate: (lead: Lead) => void;
};

export default function LeadPipeline({ token, leads, labels, onUpdate }: Props) {
  const [companies, setCompanies] = useState(new Map<number, string>());
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("");
  const [sort, setSort] = useState("Newest first");
  const [pending, setPending] = useState<number>();
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    api.companies(token).then(rows => {
      if (current) setCompanies(new Map(rows.map(c => [c.id, c.name])));
    }).catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [token, leads.length]);

  async function move(lead: Lead, next: string) {
    setPending(lead.id);
    setNotice("");
    try {
      const saved = await api.updateStage(token, lead.id, next);
      onUpdate(saved);
      setNotice("Lead #" + saved.id + " moved to " + labels[saved.stage] + ".");
    } catch {
      setNotice("Could not update lead #" + lead.id + ". Please try again.");
    } finally {
      setPending(undefined);
    }
  }

  const matches = leads.filter(l =>
    [l.title, l.original_inquiry, companies.get(l.company_id), "#" + l.id]
      .join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const rows = matches.filter(l => !stage || l.stage === stage);
  rows.sort((a,b) => sort === "Title A–Z" ? a.title.localeCompare(b.title)
    : sort === "Oldest first" ? a.id - b.id : b.id - a.id);
  const stages = Object.keys(labels);

  return (
    <section aria-label="Sales pipeline" className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-sm text-slate-900 shadow-sm">
      <div className="flex flex-wrap items-center gap-3 p-5">
        <label className="flex min-w-0 flex-1 basis-56 items-center gap-3 rounded-lg border border-slate-300 px-3 py-2.5 focus-within:ring-2 focus-within:ring-blue-500">
          <svg aria-hidden="true" className="size-5 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input aria-label="Search leads" type="search" className="min-w-0 flex-1 outline-none" placeholder="Search lead, company, inquiry or #ID" value={query} onChange={e => setQuery(e.target.value)}/>
        </label>
        <select aria-label="Sort leads" className="rounded-lg border border-slate-300 px-3 py-2.5" value={sort} onChange={e => setSort(e.target.value)}>
          <option>Newest first</option><option>Oldest first</option><option>Title A–Z</option>
        </select>
      </div>
      <div className="flex flex-wrap gap-2 px-5 pb-5" aria-label="Filter leads by stage">
        {["", ...stages].map(key => (
          <button key={key} aria-pressed={stage === key} onClick={() => setStage(key)}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 aria-pressed:bg-blue-600 aria-pressed:text-white">
            {labels[key] ?? "All leads"}
            <span className="tabular-nums">{key ? matches.filter(l => l.stage === key).length : matches.length}</span>
          </button>
        ))}
      </div>
      {failed && <p role="alert" className="px-5 pb-3 text-amber-800">Company names unavailable. Showing company IDs.</p>}
      <p role="status" className="px-5 text-blue-800 not-empty:pb-3">{notice}</p>
      <div className="hidden grid-cols-[minmax(0,1fr)_22%_215px_20px] gap-5 border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 lg:grid">
        <span>Lead & inquiry</span><span>Company</span><span>Stage</span>
      </div>
      {rows.map(lead => (
        <article key={lead.id} className="grid min-w-0 items-center gap-3 border-t border-slate-100 p-5 hover:bg-slate-50 lg:grid-cols-[minmax(0,1fr)_22%_215px_20px] lg:gap-5">
          <Link href={"/crm/leads/" + lead.id} className="group min-w-0">
            <span className="mb-1 block font-mono text-xs text-slate-500">#{lead.id}</span>
            <strong className="block text-base font-semibold text-slate-900 group-hover:text-blue-700 [overflow-wrap:anywhere]">{lead.title}</strong>
            <span className="mt-1 block truncate text-slate-500" title={lead.original_inquiry}>{lead.original_inquiry}</span>
          </Link>
          <span className="font-medium text-slate-600 [overflow-wrap:anywhere]">{companies.get(lead.company_id) ?? "Company #" + lead.company_id}</span>
          <select aria-label={"Stage for lead #" + lead.id} value={lead.stage} disabled={pending !== undefined}
            onChange={e => move(lead, e.target.value)}
            className={"w-full cursor-pointer rounded-lg px-3 py-2.5 text-xs font-semibold disabled:opacity-60 " + colors[lead.stage]}>
            {stages.map(key => <option className="bg-white text-slate-900" key={key} value={key}>{labels[key]}</option>)}
          </select>
          <Link href={"/crm/leads/" + lead.id} aria-label={"Open lead #" + lead.id} className="font-semibold text-blue-700">
            <span className="lg:hidden">Review inquiry </span>→
          </Link>
        </article>
      ))}
      {!rows.length && <div className="border-t border-slate-100 p-10 text-center">
        <p className="font-semibold">{leads.length ? "No leads match these filters." : "No leads yet. Select New lead to add an inquiry."}</p>
        {(stage || query) && <button className="mt-3 text-blue-700" onClick={() => { setQuery(""); setStage(""); }}>Clear filters</button>}
      </div>}
    </section>
  );
}
