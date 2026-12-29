"use client";

import Requirements from "../../components/requirements";
import CustomerDirectory from "../../components/customer-directory";
import LeadPipeline from "../../components/lead-pipeline";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { api, Contact, Lead, User } from "../../lib/api";

const ui = {
  shell: "flex h-dvh overflow-hidden bg-[#f5f7fa] text-[#102a43] max-sm:flex-col",
  content: "min-w-0 flex-1 overflow-y-auto p-[34px] min-h-0 max-sm:p-5",
  header: "mb-7 flex items-center justify-between gap-5 max-sm:flex-wrap",
  eyebrow: "text-[13px] font-bold uppercase tracking-[.08em] text-[#1d4ed8]",
  heading: "my-[6px] text-[32px] font-bold",
  muted: "text-[#627d98]",
  headerActions: "flex items-center gap-3",
  newButton: "rounded-lg bg-[#1d4ed8] px-[14px] py-[11px] font-bold text-white shadow-[0_6px_16px_rgba(29,78,216,.18)]",
  error: "text-sm text-red-700",
  pageError: "mb-4",
  newLead: "mb-[18px] grid gap-[18px] rounded-xl border border-[#b6c9e8] bg-white p-5 shadow-[0_8px_24px_rgba(16,42,67,.06)] [&_h2]:mb-[5px] [&_h2]:text-xl [&_p]:text-[#627d98] [&_label]:grid [&_label]:gap-[7px] [&_label]:text-[13px] [&_label]:font-bold [&_input]:rounded-lg [&_input]:border [&_input]:border-[#cbd5e1] [&_input]:px-3 [&_input]:py-[11px] [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-[#cbd5e1] [&_textarea]:px-3 [&_textarea]:py-[11px]",
  formGrid: "grid grid-cols-2 gap-4 max-sm:grid-cols-1",
  formActions: "flex justify-end gap-[10px] [&>.primary-button]:min-w-[125px]",
  cancel: "rounded-lg border border-[#d9e2ec] bg-white px-4 py-[11px] font-bold text-[#102a43]",
  cards: "grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-sm:grid-cols-1",
  card: "rounded-xl border border-[#d9e2ec] bg-white p-5",
  metric: "mt-2 text-[30px] font-bold",
  grid: "mt-[18px] grid grid-cols-[1.3fr_1fr] gap-[18px] max-[900px]:grid-cols-1",
  contactSection: "mt-[18px]",
  list: "mt-4 grid gap-3",
  listRow: "flex justify-between gap-4 border-b border-[#d9e2ec] pb-3",
  pill: "whitespace-nowrap rounded-full bg-[#e0ecff] px-[9px] py-[5px] text-xs font-bold text-[#1e40af]",
  emptyState: "py-4",
  compactForm: "mt-[18px] grid grid-cols-2 gap-[10px] max-sm:grid-cols-1 [&>input]:min-w-0 [&>input]:rounded-lg [&>input]:border [&>input]:border-[#d9e2ec] [&>input]:p-[10px] [&>select]:min-w-0 [&>select]:rounded-lg [&>select]:border [&>select]:border-[#d9e2ec] [&>select]:p-[10px] [&>button]:col-span-2 max-sm:[&>button]:col-span-1",
  interaction: "mt-6 rounded-[10px] border border-dashed border-[#b6c9e8] p-5 text-center text-[#627d98] [&>span]:block [&>span]:text-[30px] [&>span]:text-[#1d4ed8] [&>strong]:mt-2 [&>strong]:block [&>strong]:text-[#102a43] [&>p]:mb-0 [&>p]:text-[13px] [&>p]:leading-[1.5]",
  authShell: "grid min-h-screen place-items-center bg-[#eef3f8] p-7 max-sm:p-0",
  authLayout: "grid min-h-[690px] w-full max-w-[1180px] grid-cols-[1.08fr_.92fr] overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_rgba(16,42,67,.16)] max-[900px]:max-w-[540px] max-[900px]:grid-cols-1 max-sm:min-h-screen max-sm:rounded-none",
  authStory: "flex flex-col bg-[radial-gradient(circle_at_80%_12%,rgba(72,187,204,.28),transparent_32%),linear-gradient(145deg,#102a43_0%,#163f5f_55%,#0b6e7b_130%)] px-12 py-11 text-white max-[900px]:hidden",
  brandLockup: "flex items-center gap-[10px] text-lg font-extrabold tracking-[-.02em]",
  brandMark: "grid size-8 place-items-center rounded-[10px] bg-[#78e3ec] text-[#102a43] shadow-[0_0_0_5px_rgba(120,227,236,.14)]",
  storyCopy: "mt-auto max-w-[470px] [&>h1]:my-3 [&>h1]:text-[clamp(34px,4vw,54px)] [&>h1]:font-bold [&>h1]:leading-[1.04] [&>h1]:tracking-[-.045em] [&>p]:m-0 [&>p]:text-[17px] [&>p]:leading-[1.65] [&>p]:text-[#d9f2f4]",
  lightEyebrow: "text-[#78e3ec]!",
  storyPoints: "my-[46px] grid gap-[18px] [&>div]:grid [&>div]:grid-cols-[38px_1fr] [&>div]:items-baseline [&>div]:gap-x-3 [&>div>span]:row-span-2 [&>div>span]:text-xs [&>div>span]:font-extrabold [&>div>span]:text-[#78e3ec] [&>div>strong]:text-sm [&>div>small]:mt-[3px] [&>div>small]:text-xs [&>div>small]:text-[#b9d7df]",
  storyFooter: "border-t border-white/20 pt-[18px] text-xs text-[#b9d7df]",
  authPanel: "flex flex-col justify-center self-stretch px-16 py-[68px] max-[900px]:p-[42px] max-sm:px-6 max-sm:py-8",
  mobileBrand: "mb-[38px] hidden items-center gap-[10px] text-lg font-extrabold text-[#102a43] max-[900px]:flex",
  authHeading: "mb-[30px] [&>h2]:my-2 [&>h2]:text-[34px] [&>h2]:font-bold [&>h2]:tracking-[-.04em] [&>p]:m-0",
  authForm: "grid gap-[18px] [&>label]:grid [&>label]:gap-2 [&>label]:text-[13px] [&>label]:font-bold [&>label]:text-[#102a43] [&_input]:rounded-[9px] [&_input]:border [&_input]:border-[#cbd5e1] [&_input]:px-[14px] [&_input]:py-[13px] [&_input]:font-sans [&_input:focus]:border-[#1d4ed8] [&_input:focus]:outline-none [&_input:focus]:ring-[3px] [&_input:focus]:ring-[#1d4ed8]/15",
  passwordField: "relative [&>input]:w-full [&>input]:pr-[58px] [&>button]:absolute [&>button]:top-1/2 [&>button]:right-3 [&>button]:-translate-y-1/2 [&>button]:text-xs [&>button]:font-bold [&>button]:text-[#1d4ed8]",
  formMeta: "-mt-1 flex items-center justify-between",
  checkboxLabel: "flex! grid-cols-none! flex-row! items-center gap-2! font-normal! text-[#627d98]! [&>input]:size-[15px] [&>input]:accent-[#1d4ed8]",
  forgotButton: "text-xs text-[#1d4ed8]",
  primaryButton: "flex items-center justify-center gap-3 rounded-lg bg-[#1d4ed8] px-4 py-[14px] font-bold text-white shadow-[0_8px_18px_rgba(29,78,216,.2)] disabled:cursor-wait disabled:opacity-65 [&>span]:text-lg",
  authSwitch: "mt-6 flex justify-center gap-[5px] text-[13px] text-[#627d98]",
  textButton: "font-bold text-[#1d4ed8]",
  secureNote: "mt-[34px] flex items-center justify-center gap-2 text-[11px] text-[#627d98] [&>span]:grid [&>span]:size-[17px] [&>span]:place-items-center [&>span]:rounded-full [&>span]:bg-[#dcfce7] [&>span]:font-extrabold [&>span]:text-[#15803d]",
};

const stageLabels: Record<string, string> = {
  new_inquiry: "New inquiry",
  requirements_gathering: "Requirements gathering",
  estimate_in_progress: "Estimate in progress",
  proposal_sent: "Proposal sent",
  won: "Won",
  lost: "Lost",
};

const icons: Record<string, string> = {
  Dashboard: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  Customers: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M16 4a3.5 3.5 0 0 1 0 7 M18 14q4 1 4 6",
  Leads: "M3 4h18l-7 9v6l-4 2v-8z",
  Requirements: "M9 5H5v16h14V5h-4 M9 3h6v4H9z M8 12l2 2 5-4 M9 17h6",
  Proposals: "M5 3h9l5 5v13H5z M14 3v6h5 M9 13h6 M9 17h4",
  Tasks: "M20 12v8H4V4h11 M9 10l4 4 8-9",
};
const sections = Object.keys(icons);

function Icon({path}: {path: string}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>;
}

function Sidebar({user, section, signOut}: {user: User; section: string; signOut: () => void}) {
  const [open, setOpen] = useState(false);
  const initials = user.full_name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
  return (
    <aside className="flex w-60 shrink-0 flex-col overflow-y-auto bg-[#0b1d38] px-4 text-white max-[900px]:w-52 max-sm:max-h-[85dvh] max-sm:w-full"
      onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <div className="flex items-center justify-between border-b border-white/10 py-6 max-sm:py-3">
        <a href="#dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2.5 font-bold tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl bg-blue-600 shadow-lg">
            <Icon path="M4 19V9h4v10z M11 19V4h4v15z M18 19v-7h3v7z"/>
          </span>
          AI Business CRM
        </a>
        <button className="hidden rounded-lg bg-white/10 p-2 max-sm:block" aria-label="Toggle navigation"
          aria-controls="crm-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon path={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}/>
        </button>
      </div>
      <div id="crm-menu" className={"flex flex-1 flex-col " + (open ? "" : "max-sm:hidden")}>
        <nav aria-label="CRM navigation" className="space-y-6 py-6">
          {[{title: "Workspace", names: sections.slice(0, 3)}, {title: "Project workflow", names: sections.slice(3)}].map(({title, names}) => (
            <div key={title} className="space-y-1">
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{title}</p>
              {names.map(name => (
                <a key={name} href={"#" + name.toLowerCase()} onClick={() => setOpen(false)}
                  aria-current={section === name ? "page" : undefined}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-300 aria-[current=page]:bg-blue-600 aria-[current=page]:text-white">
                  <Icon path={icons[name]}/>{name}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className="mt-auto border-t border-white/10 py-5">
          <div className="flex items-center gap-3 px-2">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-900">{initials}</span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold" title={user.full_name}>{user.full_name}</p>
              <p className="text-xs capitalize text-slate-300">{user.role}</p>
            </div>
          </div>
          <button onClick={signOut} className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 py-2.5 text-sm text-slate-200 hover:bg-white/10">
            <Icon path="M10 4H4v16h6 M9 12h12m-5-5 5 5-5 5"/>Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}

function Overview({ leads, contacts }: { leads: Lead[]; contacts: Contact[] }) {
  const [stage, setStage] = useState("");
  const [query, setQuery] = useState("");
  const stages = [
    ["new_inquiry", "#2563eb", "bg-blue-50 text-blue-700"],
    ["requirements_gathering", "#8454e9", "bg-violet-50 text-violet-700"],
    ["estimate_in_progress", "#ea941b", "bg-amber-50 text-amber-800"],
    ["proposal_sent", "#099d91", "bg-teal-50 text-teal-800"],
  ];
  const counts = stages.map(([key]) => leads.filter(lead => lead.stage === key).length);
  const total = leads.length;
  let offset = 0;
  const segments = stages.map(([, color], index) => {
    const start = offset;
    offset += total ? counts[index] * 100 / total : 0;
    return color + " " + start + "% " + offset + "%";
  });
  const results = leads.filter(lead => (!stage || lead.stage === stage) &&
    (lead.title + " " + lead.original_inquiry).toLowerCase().includes(query.trim().toLowerCase()));
  const panel = "rounded-2xl border border-slate-200 bg-white shadow-sm";
  return (
    <div className="grid gap-5 text-slate-900">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stages.map(([key, color, tone], i) => (
          <button key={key} aria-pressed={stage === key} onClick={() => setStage(stage === key ? "" : key)}
            className={panel + " cursor-pointer p-4 text-left transition hover:border-blue-400 aria-pressed:ring-2 aria-pressed:ring-blue-600"}>
            <span className="block text-sm font-medium text-slate-600">{stageLabels[key]}</span>
            <span className="mt-3 flex items-center justify-between text-3xl font-semibold">{counts[i]}
              <span className={"rounded-lg px-2 py-1 text-xs " + tone}>{total ? Math.round(counts[i]*100/total) : 0}%</span>
            </span>
            <span className="mt-4 block h-1 rounded-full bg-slate-100"><span className="block h-full rounded-full" style={{background: color, width: (total ? counts[i]*100/total : 0) + "%"}} /></span>
          </button>
        ))}
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
        <section className={panel + " min-w-0 overflow-hidden"}>
          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <h2 className="text-lg font-semibold">Active leads <span className="text-sm text-slate-500">({results.length})</span></h2>
            <Link href="#leads" className="text-sm font-semibold text-blue-700">All leads →</Link>
          </div>
          <div className="flex flex-wrap gap-2 px-5 pb-4 text-sm">
            <input type="search" aria-label="Search active leads" placeholder="Search leads or inquiries" value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 flex-1 basis-44 rounded-lg border border-slate-200 px-3 py-2" />
            <select aria-label="Filter by stage" className="max-w-full rounded-lg border border-slate-200 px-2 py-2" value={stage} onChange={e => setStage(e.target.value)}>
              <option value="">All stages</option>
              {stages.map(([key]) => <option key={key} value={key}>{stageLabels[key]}</option>)}
            </select>
          </div>
          {results.map(lead => (
            <Link key={lead.id} href={"/crm/leads/" + lead.id} className="flex flex-wrap items-center gap-3 border-t border-slate-100 px-5 py-5 hover:bg-blue-50/60">
              <span className="min-w-0 flex-1 basis-48">
                <span className="block truncate font-semibold">{lead.title}</span>
                <span className="mt-1 block truncate text-sm text-slate-500">#{lead.id} · {lead.original_inquiry}</span>
              </span>
              <span className={"rounded-full px-3 py-1 text-xs font-medium " + (stages.find(([key]) => key === lead.stage)?.[2] ?? "bg-slate-100")}>{stageLabels[lead.stage] ?? lead.stage}</span>
              <span aria-hidden className="text-xl text-slate-400">›</span>
            </Link>
          ))}
          {!results.length && <p className="p-6 text-sm text-slate-500">{total ? "No matches. Try another search or stage." : "Use New lead to add your first open inquiry."}</p>}
        </section>
        <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-1">
          <section className={panel + " p-5"}>
            <h2 className="font-semibold">Open pipeline</h2>
            <div className="mx-auto my-5 grid size-36 place-items-center rounded-full" style={{background: total ? "conic-gradient(" + segments.join(",") + ")" : "#e2e8f0"}}>
              <button onClick={() => setStage("")} aria-label="Show all open stages" className="size-28 cursor-pointer rounded-full bg-white text-3xl font-semibold">{total}<span className="block text-xs font-normal text-slate-500">Open leads</span></button>
            </div>
            {stages.map(([key,color], i) => <button key={key} onClick={() => setStage(stage === key ? "" : key)} aria-pressed={stage === key} className="flex w-full cursor-pointer items-center gap-2 py-1.5 text-sm text-slate-600 hover:text-blue-700 aria-pressed:font-bold">
              <span className="size-2 rounded-full" style={{background:color}} />{stageLabels[key]}<span className="ml-auto font-semibold">{counts[i]}</span>
            </button>)}
          </section>
          <section className={panel + " min-w-0 p-5"}>
            <div className="mb-3 flex justify-between"><h2 className="font-semibold">Contacts ({contacts.length})</h2><a href="#customers" className="text-sm text-blue-700">Manage →</a></div>
            {contacts.slice(0,3).map(c => <div key={c.id} className="flex items-center gap-3 py-2">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">{c.full_name.split(" ").map(n => n[0]).slice(0,2).join("")}</span>
              <div className="min-w-0"><p className="truncate text-sm font-medium">{c.full_name}</p><p className="truncate text-xs text-slate-500" title={c.email ?? undefined}>{c.email || "No email added"}</p></div>
            </div>)}
            {!contacts.length && <p className="text-sm text-slate-500">Add a contact in Customers.</p>}
          </section>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [section, setSection] = useState("Dashboard");
  const dashboard = section === "Dashboard";
  useEffect(() => {
    function syncSection() {
      const hash = window.location.hash.slice(1).toLowerCase();
      setSection(sections.find(name => name.toLowerCase() === hash) ?? "Dashboard");
    }
    syncSection();
    window.addEventListener("hashchange", syncSection);
    return () => window.removeEventListener("hashchange", syncSection);
  }, []);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [leadTitle, setLeadTitle] = useState("");
  const [inquiry, setInquiry] = useState("");
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {
    const storedToken = window.localStorage.getItem("crm_token");
    if (!storedToken) return;
    setToken(storedToken);
    api.me(storedToken).then(setUser).catch(() => window.localStorage.removeItem("crm_token"));
  }, []);

  useEffect(() => {
    if (!token) return;
    api.leads(token).then(setLeads).catch((reason: Error) => setError(reason.message));
    api.contacts(token).then(setContacts).catch((reason: Error) => setError(reason.message));
  }, [token]);

  const openLeads = useMemo(() => leads.filter((lead) => !["won", "lost"].includes(lead.stage)), [leads]);

  async function createLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    setError("");
    setLoading(true);
    try {
      const company = await api.createCompany(token, { name: companyName, industry: "Software and IT services" });
      await api.createLead(token, { title: leadTitle, original_inquiry: inquiry, company_id: company.id });
      setLeads(await api.leads(token));
      setCompanyName("");
      setLeadTitle("");
      setInquiry("");
      setShowLeadForm(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to create lead");
    } finally {
      setLoading(false);
    }
  }

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") await api.register(fullName, email, password);
      const result = await api.login(email, password);
      window.localStorage.setItem("crm_token", result.access_token);
      setToken(result.access_token);
      setUser(result.user);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to authenticate");
    } finally {
      setLoading(false);
    }
  }

  function signOut() {
    window.localStorage.removeItem("crm_token");
    setToken(null);
    setUser(null);
    setLeads([]);
  }

  if (!user || !token) {
    return (
      <main className={ui.authShell}>
        <section className={ui.authLayout}>
          <div className={ui.authStory}>
            <div className={ui.brandLockup}><span className={ui.brandMark}>✦</span><span>AI Business CRM</span></div>
            <div className={ui.storyCopy}>
              <div className={`${ui.eyebrow} ${ui.lightEyebrow}`}>Business operations, connected</div>
              <h1>Turn every inquiry into a clear next step.</h1>
              <p>Keep customers, requirements, proposals, and follow-ups together in one calm workspace.</p>
            </div>
            <div className={ui.storyPoints}><div><span>01</span><strong>Capture the full context</strong><small>One connected record for every client conversation.</small></div><div><span>02</span><strong>Review AI suggestions</strong><small>Employees verify requirements before anything is approved.</small></div><div><span>03</span><strong>Move work forward</strong><small>Track leads, proposals, and follow-up tasks with confidence.</small></div></div>
            <div className={ui.storyFooter}>Human judgment stays at the center of every decision.</div>
          </div>
          <section className={ui.authPanel}>
            <div className={ui.mobileBrand}><span className={ui.brandMark}>✦</span> AI Business CRM</div>
            <div className={ui.authHeading}><div className={ui.eyebrow}>Secure workspace</div><h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2><p className={ui.muted}>{mode === "login" ? "Sign in to continue to your CRM dashboard." : "Start managing your client workflow today."}</p></div>
            <form className={ui.authForm} onSubmit={handleAuth}>
              {mode === "register" && <label>Full name<input placeholder="e.g. Najeeb Ullah" value={fullName} onChange={(event) => setFullName(event.target.value)} required minLength={2} /></label>}
              <label>Email address<input type="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
              <label>Password<div className={ui.passwordField}><input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button></div></label>
              {mode === "login" && <div className={ui.formMeta}><label className={ui.checkboxLabel}><input type="checkbox" /> Remember me</label><button type="button" className={ui.forgotButton}>Forgot password?</button></div>}
              {error && <p className={ui.error}>{error}</p>}
              <button className={ui.primaryButton} disabled={loading}>{loading ? "Please wait…" : mode === "login" ? "Sign in to workspace" : "Create account"}<span>→</span></button>
            </form>
            <div className={ui.authSwitch}>{mode === "login" ? "New to the workspace?" : "Already have an account?"}<button className={ui.textButton} onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create an account" : "Sign in instead"}</button></div>
            <div className={ui.secureNote}><span>✓</span> Your access is protected by role-based permissions.</div>
          </section>
        </section>
      </main>
    );
  }

  return (
    <main className={ui.shell}>
      <Sidebar user={user} section={section} signOut={signOut} />
      <section className={ui.content}>
        {section === "Customers" ? <h1 className="mb-3 text-3xl font-bold tracking-tight">Customers</h1> : <header className={ui.header}><div><div className={ui.eyebrow}>Business operations</div><h1 className={ui.heading}>{dashboard ? "Welcome, " + user.full_name.split(" ")[0] : section}</h1><div className={ui.muted}>{dashboard ? "Select a stage to filter your open leads." : section === "Leads" ? openLeads.length + " open · " + (leads.length - openLeads.length) + " closed" : section === "Requirements" ? "Review the original request and separate questions from confirmed scope." : "AI Business CRM"}</div></div><div className={ui.headerActions}><button className={ui.newButton} onClick={() => setShowLeadForm(!showLeadForm)}>{showLeadForm ? "Close form" : "＋ New lead"}</button></div></header>}
        {error && <p className={`${ui.error} ${ui.pageError}`}>{error}</p>}
        {section !== "Customers" && showLeadForm && <form className={`${ui.newLead} ${ui.card}`} onSubmit={createLead}><div><h2>Create a new lead</h2><p>Start with the customer inquiry. Requirements analysis comes next.</p></div><div className={ui.formGrid}><label>Customer company<input placeholder="e.g. North Star Retail" value={companyName} onChange={(event) => setCompanyName(event.target.value)} required minLength={2} /></label><label>Lead title<input placeholder="e.g. Online store project" value={leadTitle} onChange={(event) => setLeadTitle(event.target.value)} required minLength={2} /></label></div><label>Original customer inquiry<textarea placeholder="What did the customer ask for?" value={inquiry} onChange={(event) => setInquiry(event.target.value)} required minLength={5} rows={4} /></label><div className={ui.formActions}><button type="button" className={ui.cancel} onClick={() => setShowLeadForm(false)}>Cancel</button><button className={ui.primaryButton} disabled={loading}>{loading ? "Saving…" : "Create lead"}</button></div></form>}
        {dashboard && <Overview leads={openLeads} contacts={contacts} />}
        {section === "Leads" && token && (
          <LeadPipeline token={token} leads={leads} labels={stageLabels}
            onUpdate={saved => setLeads(previous => previous.map(item => item.id === saved.id ? saved : item))}
          />
        )}
        {section === "Requirements" && <Requirements leads={leads} labels={stageLabels}/>}
        {(section === "Proposals" || section === "Tasks") && (
          <section className={ui.card}>
            <h2>{section} · Planned</h2>
            <p>{section === "Proposals" ? "Proposal drafting and approval are not available yet." : "Task assignment and reminders are not available yet."}</p>
            <a href="#leads" className="text-blue-700 underline">View leads</a>
          </section>
        )}
        {section === "Customers" && token && (
          <CustomerDirectory token={token} contacts={contacts} leads={leads}
            onAdd={contact => setContacts(previous => [contact, ...previous])} />
        )}
      </section>
    </main>
  );
}
