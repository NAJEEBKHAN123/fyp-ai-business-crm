"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { api, Contact, Lead, User } from "../../lib/api";

const ui = {
  shell: "flex min-h-screen bg-[#f5f7fa] text-[#102a43] max-[640px]:block",
  sidebar: "w-[240px] bg-[#102a43] px-[18px] py-7 text-white max-[900px]:w-[190px] max-[640px]:w-full",
  brand: "mb-[34px] text-xl font-bold",
  signedIn: "-mt-[18px] mb-[26px] text-sm text-[#d9e2ec] [&>span]:mt-1 [&>span]:block [&>span]:text-xs [&>span]:capitalize [&>span]:text-[#9fb3c8]",
  nav: "grid gap-2 [&>a]:rounded-lg [&>a]:px-3 [&>a]:py-[11px] [&>a]:text-[#d9e2ec] [&>a:hover]:bg-[#243b53] [&>a:hover]:text-white",
  navActive: "bg-[#243b53]! text-white!",
  signOut: "mt-8 w-full rounded-lg bg-[#243b53] px-4 py-3 font-bold text-white",
  content: "max-w-[1400px] flex-1 p-[34px] max-[640px]:p-5",
  header: "mb-7 flex items-center justify-between gap-5 max-[640px]:flex-wrap",
  eyebrow: "text-[13px] font-bold uppercase tracking-[.08em] text-[#1d4ed8]",
  heading: "my-[6px] text-[32px] font-bold",
  muted: "text-[#627d98]",
  headerActions: "flex items-center gap-3",
  newButton: "rounded-lg bg-[#1d4ed8] px-[14px] py-[11px] font-bold text-white shadow-[0_6px_16px_rgba(29,78,216,.18)]",
  error: "text-sm text-red-700",
  pageError: "mb-4",
  newLead: "mb-[18px] grid gap-[18px] rounded-xl border border-[#b6c9e8] bg-white p-5 shadow-[0_8px_24px_rgba(16,42,67,.06)] [&_h2]:mb-[5px] [&_h2]:text-xl [&_p]:text-[#627d98] [&_label]:grid [&_label]:gap-[7px] [&_label]:text-[13px] [&_label]:font-bold [&_input]:rounded-lg [&_input]:border [&_input]:border-[#cbd5e1] [&_input]:px-3 [&_input]:py-[11px] [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-[#cbd5e1] [&_textarea]:px-3 [&_textarea]:py-[11px]",
  formGrid: "grid grid-cols-2 gap-4 max-[640px]:grid-cols-1",
  formActions: "flex justify-end gap-[10px] [&>.primary-button]:min-w-[125px]",
  cancel: "rounded-lg border border-[#d9e2ec] bg-white px-4 py-[11px] font-bold text-[#102a43]",
  cards: "grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1",
  card: "rounded-xl border border-[#d9e2ec] bg-white p-5",
  metric: "mt-2 text-[30px] font-bold",
  grid: "mt-[18px] grid grid-cols-[1.3fr_1fr] gap-[18px] max-[900px]:grid-cols-1",
  contactSection: "mt-[18px]",
  list: "mt-4 grid gap-3",
  listRow: "flex justify-between gap-4 border-b border-[#d9e2ec] pb-3",
  pill: "whitespace-nowrap rounded-full bg-[#e0ecff] px-[9px] py-[5px] text-xs font-bold text-[#1e40af]",
  emptyState: "py-4",
  compactForm: "mt-[18px] grid grid-cols-2 gap-[10px] max-[640px]:grid-cols-1 [&>input]:min-w-0 [&>input]:rounded-lg [&>input]:border [&>input]:border-[#d9e2ec] [&>input]:p-[10px] [&>select]:min-w-0 [&>select]:rounded-lg [&>select]:border [&>select]:border-[#d9e2ec] [&>select]:p-[10px] [&>button]:col-span-2 max-[640px]:[&>button]:col-span-1",
  interaction: "mt-6 rounded-[10px] border border-dashed border-[#b6c9e8] p-5 text-center text-[#627d98] [&>span]:block [&>span]:text-[30px] [&>span]:text-[#1d4ed8] [&>strong]:mt-2 [&>strong]:block [&>strong]:text-[#102a43] [&>p]:mb-0 [&>p]:text-[13px] [&>p]:leading-[1.5]",
  authShell: "grid min-h-screen place-items-center bg-[#eef3f8] p-7 max-[640px]:p-0",
  authLayout: "grid min-h-[690px] w-full max-w-[1180px] grid-cols-[1.08fr_.92fr] overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_rgba(16,42,67,.16)] max-[900px]:max-w-[540px] max-[900px]:grid-cols-1 max-[640px]:min-h-screen max-[640px]:rounded-none",
  authStory: "flex flex-col bg-[radial-gradient(circle_at_80%_12%,rgba(72,187,204,.28),transparent_32%),linear-gradient(145deg,#102a43_0%,#163f5f_55%,#0b6e7b_130%)] px-12 py-11 text-white max-[900px]:hidden",
  brandLockup: "flex items-center gap-[10px] text-lg font-extrabold tracking-[-.02em]",
  brandMark: "grid size-8 place-items-center rounded-[10px] bg-[#78e3ec] text-[#102a43] shadow-[0_0_0_5px_rgba(120,227,236,.14)]",
  storyCopy: "mt-auto max-w-[470px] [&>h1]:my-3 [&>h1]:text-[clamp(34px,4vw,54px)] [&>h1]:font-bold [&>h1]:leading-[1.04] [&>h1]:tracking-[-.045em] [&>p]:m-0 [&>p]:text-[17px] [&>p]:leading-[1.65] [&>p]:text-[#d9f2f4]",
  lightEyebrow: "text-[#78e3ec]!",
  storyPoints: "my-[46px] grid gap-[18px] [&>div]:grid [&>div]:grid-cols-[38px_1fr] [&>div]:items-baseline [&>div]:gap-x-3 [&>div>span]:row-span-2 [&>div>span]:text-xs [&>div>span]:font-extrabold [&>div>span]:text-[#78e3ec] [&>div>strong]:text-sm [&>div>small]:mt-[3px] [&>div>small]:text-xs [&>div>small]:text-[#b9d7df]",
  storyFooter: "border-t border-white/20 pt-[18px] text-xs text-[#b9d7df]",
  authPanel: "flex flex-col justify-center self-stretch px-16 py-[68px] max-[900px]:p-[42px] max-[640px]:px-6 max-[640px]:py-8",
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

export default function DashboardPage() {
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
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactCompanyId, setContactCompanyId] = useState<number | null>(null);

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

  async function createContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || !contactCompanyId) return;
    setError("");
    setLoading(true);
    try {
      await api.createContact(token, { full_name: contactName, email: contactEmail || undefined, company_id: contactCompanyId });
      setContacts(await api.contacts(token));
      setContactName("");
      setContactEmail("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to create contact");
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
      <aside className={ui.sidebar}>
        <div className={ui.brand}>AI Business CRM</div>
        <div className={ui.signedIn}>{user.full_name}<span>{user.role}</span></div>
        <nav className={ui.nav} aria-label="Primary navigation">
          <a className={ui.navActive} href="#dashboard">Dashboard</a><a href="#customers">Customers</a><a href="#leads">Leads</a><a href="#requirements">Requirements</a><a href="#proposals">Proposals</a><a href="#tasks">Tasks</a>
        </nav>
        <button className={ui.signOut} onClick={signOut}>Sign out</button>
      </aside>
      <section className={ui.content}>
        <header className={ui.header}><div><div className={ui.eyebrow}>Business operations</div><h1 className={ui.heading}>Good morning, {user.full_name.split(" ")[0]}</h1><div className={ui.muted}>Live data from the FastAPI CRM backend.</div></div><div className={ui.headerActions}><button className={ui.newButton} onClick={() => setShowLeadForm(!showLeadForm)}>＋ New lead</button><span className={ui.pill}>{user.role}</span></div></header>
        {error && <p className={`${ui.error} ${ui.pageError}`}>{error}</p>}
        {showLeadForm && <form className={`${ui.newLead} ${ui.card}`} onSubmit={createLead}><div><h2>Create a new lead</h2><p>Start with the customer inquiry. Requirements analysis comes next.</p></div><div className={ui.formGrid}><label>Customer company<input placeholder="e.g. North Star Retail" value={companyName} onChange={(event) => setCompanyName(event.target.value)} required minLength={2} /></label><label>Lead title<input placeholder="e.g. Online store project" value={leadTitle} onChange={(event) => setLeadTitle(event.target.value)} required minLength={2} /></label></div><label>Original customer inquiry<textarea placeholder="What did the customer ask for?" value={inquiry} onChange={(event) => setInquiry(event.target.value)} required minLength={5} rows={4} /></label><div className={ui.formActions}><button type="button" className={ui.cancel} onClick={() => setShowLeadForm(false)}>Cancel</button><button className={ui.primaryButton} disabled={loading}>{loading ? "Saving…" : "Create lead"}</button></div></form>}
        <section className={ui.cards} aria-label="CRM metrics">
          <div className={ui.card}><div className={ui.muted}>Open leads</div><div className={ui.metric}>{openLeads.length}</div></div><div className={ui.card}><div className={ui.muted}>Requirements to review</div><div className={ui.metric}>—</div></div><div className={ui.card}><div className={ui.muted}>Proposals in progress</div><div className={ui.metric}>—</div></div><div className={ui.card}><div className={ui.muted}>Overdue tasks</div><div className={ui.metric}>—</div></div>
        </section>
        <section className={ui.grid}>
          <div className={ui.card}><h2>Active leads</h2><div className={ui.muted}>Loaded from the authenticated API.</div><div className={ui.list}>{openLeads.length === 0 && <div className={`${ui.muted} ${ui.emptyState}`}>No leads yet. The next milestone will add lead creation forms.</div>}{openLeads.map((lead) => <div className={ui.listRow} key={lead.id}><div><strong>{lead.title}</strong><div className={ui.muted}>{lead.original_inquiry}</div></div><span className={ui.pill}>{stageLabels[lead.stage] ?? lead.stage}</span></div>)}</div></div>
          <div className={ui.card}><h2>Human review queue</h2><div className={ui.muted}>AI output remains unverified until an authorized employee confirms it.</div><div className={ui.list}><div className={ui.listRow}><strong>Requirements workspace</strong><span className={ui.pill}>Next</span></div><div className={ui.listRow}><strong>Proposal drafts</strong><span className={ui.pill}>Planned</span></div><div className={ui.listRow}><strong>Follow-up tasks</strong><span className={ui.pill}>Planned</span></div></div></div>
        </section>
        <section className={`${ui.grid} ${ui.contactSection}`} id="contacts">
          <div className={ui.card}><h2>Customer contacts</h2><div className={ui.muted}>Store the people connected to your customer companies.</div><form className={ui.compactForm} onSubmit={createContact}><input placeholder="Contact name" value={contactName} onChange={(event) => setContactName(event.target.value)} required minLength={2} /><input type="email" placeholder="Email (optional)" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} /><select value={contactCompanyId ?? ""} onChange={(event) => setContactCompanyId(event.target.value ? Number(event.target.value) : null)} required><option value="">Select company</option>{leads.map((lead) => <option key={lead.company_id} value={lead.company_id}>{lead.title} company</option>)}</select><button className={ui.primaryButton} disabled={loading || !contactCompanyId}>{loading ? "Saving…" : "Add contact"}</button></form><div className={ui.list}>{contacts.slice(0, 4).map((contact) => <div className={ui.listRow} key={contact.id}><div><strong>{contact.full_name}</strong><div className={ui.muted}>{contact.email || "No email added"}</div></div><span className={ui.pill}>Contact</span></div>)}{contacts.length === 0 && <div className={`${ui.muted} ${ui.emptyState}`}>No contacts yet.</div>}</div></div>
          <div className={ui.card}><h2>Interaction notes</h2><div className={ui.muted}>Calls and meetings will stay linked to the customer and lead.</div><div className={ui.interaction}><span>◎</span><strong>Ready for communication history</strong><p>Next, we will add the interaction form for calls, meetings, and follow-up notes.</p></div></div>
        </section>
      </section>
    </main>
  );
}
