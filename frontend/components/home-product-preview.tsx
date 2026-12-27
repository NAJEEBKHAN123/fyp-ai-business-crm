function WorkspaceIcon({ kind }: { kind: "overview" | "companies" | "contacts" | "leads" }) {
  const drawing = {
    overview: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    companies: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M8 5V3m8 2V3M7 10h3m4 0h3m-10 4h3m4 0h3" /></>,
    contacts: <><circle cx="12" cy="8" r="3" /><path d="M5 20v-1a7 7 0 0 1 14 0v1" /></>,
    leads: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5m-9 4h5m-5 4h5" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 shrink-0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{drawing[kind]}</svg>;
}

export function HomeProductPreview() {
  return (
    <figure className="relative mx-auto w-full max-w-155">
      <div aria-hidden="true" className="absolute -inset-6 rounded-4xl bg-[#86aefb]/25 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white text-[#0b1f3a] shadow-[0_32px_90px_-34px_rgba(0,14,55,.72)] ring-1 ring-[#18396f]/30">
        <div className="flex items-center justify-between gap-3 border-b border-[#e7edf6] px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#123a98] text-xs font-bold text-white">AB</span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold tracking-tight sm:text-sm">Client workspace</p>
              <p className="mt-0.5 truncate text-[10px] text-[#7887a0]">Client intake overview</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-[#d9e5fb] bg-[#f3f7ff] px-2.5 py-1 text-[9px] font-semibold text-[#2452ba] sm:text-[10px]">SAMPLE RECORD</span>
        </div>

        <div className="grid lg:grid-cols-[132px_1fr]">
          <aside className="hidden border-r border-[#e7edf6] bg-[#f8faff] px-3 py-5 lg:block">
            <p className="px-2 text-[9px] font-bold tracking-[.15em] text-[#8b98ad]">WORKSPACE</p>
            <ul className="mt-3 space-y-1 text-[11px] font-medium">
              <li className="flex items-center gap-2 rounded-lg bg-[#eaf0ff] px-2.5 py-2.5 text-[#1746ad]"><WorkspaceIcon kind="overview" /> Overview</li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-[#687994]"><WorkspaceIcon kind="companies" /> Companies</li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-[#687994]"><WorkspaceIcon kind="contacts" /> Contacts</li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-[#687994]"><WorkspaceIcon kind="leads" /> Leads</li>
            </ul>
          </aside>

          <div className="min-w-0 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[.14em] text-[#8290a6]">Lead details</p>
                <h2 className="mt-1 text-lg font-bold tracking-tight sm:text-xl">Design approval portal</h2>
              </div>
              <span className="rounded-full bg-[#eaf0ff] px-2.5 py-1 text-[10px] font-semibold text-[#1746ad]">Requirements gathering</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#e4eaf3] bg-[#fbfcff] p-3">
                <p className="text-[9px] font-bold uppercase tracking-wide text-[#8492a8]">Company</p>
                <p className="mt-1 text-xs font-semibold">Harbor Studio</p>
              </div>
              <div className="rounded-lg border border-[#e4eaf3] bg-[#fbfcff] p-3">
                <p className="text-[9px] font-bold uppercase tracking-wide text-[#8492a8]">Contact</p>
                <p className="mt-1 text-xs font-semibold">Mira · Producer</p>
              </div>
            </div>

            <div className="mt-2.5 rounded-lg border border-[#e4eaf3] p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] font-bold uppercase tracking-[.12em] text-[#8492a8]">Original inquiry</p>
                <span className="text-[9px] font-medium text-[#8492a8]">Client&apos;s words</span>
              </div>
              <p className="mt-2 text-xs font-medium leading-5 text-[#263a5a] sm:text-[13px]">“Can our clients approve designs without another email thread?”</p>
            </div>

            <div className="mt-2.5 flex items-center gap-3 rounded-lg bg-[#f0f5ff] p-3.5">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#2452ba] shadow-sm">↗</span>
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[.12em] text-[#45629d]">Suggested next question</p>
                <p className="mt-1 text-[11px] leading-4 text-[#28436f]">Who needs to approve each design?</p>
              </div>
              <span className="ml-auto shrink-0 rounded-md border border-[#dbe5f6] bg-white px-2 py-1 text-[9px] font-semibold text-[#45629d]">Discovery</span>
            </div>
          </div>
        </div>
        <figcaption className="flex items-center justify-between border-t border-[#e7edf6] bg-[#fbfcff] px-4 py-2.5 text-[9px] text-[#8592a6] sm:px-5">
          <span>Illustrative CRM record</span><span>Fictional example data</span>
        </figcaption>
      </div>

      <div className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-xl border border-[#e1e8f4] bg-white px-3.5 py-3 shadow-[0_15px_38px_-22px_rgba(0,19,65,.6)] sm:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf0ff] text-xs font-bold text-[#1746ad]">✓</span>
        <span><strong className="block text-[11px] text-[#0b1f3a]">Context stays connected</strong><small className="mt-0.5 block text-[9px] text-[#7887a0]">Company · Contact · Lead</small></span>
      </div>
    </figure>
  );
}
