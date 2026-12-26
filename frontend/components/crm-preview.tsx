const sampleLeads = [
  { company: "Cedar & Thread", request: "Commerce platform", stage: "Requirements", color: "bg-blue-100 text-blue-800" },
  { company: "Ridgeline Supply", request: "Inventory system", stage: "Proposal", color: "bg-amber-100 text-amber-800" },
  { company: "Harbor Studio", request: "Client portal", stage: "New inquiry", color: "bg-slate-100 text-slate-700" },
];

export function CrmPreview() {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,.12)]">
      <div className="flex h-11 items-center justify-between border-b border-slate-200 bg-slate-50 px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-slate-300" /><i className="size-2 rounded-full bg-slate-300" /><i className="size-2 rounded-full bg-slate-300" /></div>
        <span className="text-[10px] font-medium text-slate-500">Illustrative workspace · sample records</span>
        <span className="grid size-6 place-items-center rounded-full bg-blue-100 text-[9px] font-bold text-blue-800">AB</span>
      </div>
      <div className="grid min-h-[350px] grid-cols-[145px_1fr] max-[600px]:grid-cols-1">
        <aside className="border-r border-slate-200 bg-[#f9fafb] p-4 max-[600px]:hidden">
          <div className="mb-6 flex items-center gap-2"><span className="grid size-6 place-items-center rounded bg-blue-700 text-[8px] font-extrabold text-white">CRM</span><span className="text-[10px] font-semibold">Workspace</span></div>
          <div className="grid gap-1 text-[10px]"><span className="rounded bg-blue-50 px-2 py-2 font-semibold text-blue-800">Lead pipeline</span><span className="px-2 py-2 text-slate-500">Customers</span><span className="px-2 py-2 text-slate-500">Requirements</span><span className="px-2 py-2 text-slate-500">Proposals</span><span className="px-2 py-2 text-slate-500">Tasks</span></div>
        </aside>
        <div className="min-w-0 p-5 max-[600px]:p-4">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-[9px] font-semibold uppercase tracking-[.1em] text-slate-500">Sales workspace</p><h2 className="mt-1 text-sm font-semibold text-slate-900">Lead pipeline</h2></div><span className="rounded border border-slate-300 px-2.5 py-1.5 text-[9px] font-semibold text-slate-700">＋ Add lead</span></div>
          <div className="mt-5 grid grid-cols-3 gap-2 max-[600px]:grid-cols-1">
            {sampleLeads.map((lead) => <article key={lead.company} className="min-h-[140px] rounded border border-slate-200 bg-slate-50 p-3 max-[600px]:min-h-0"><span className={`inline-flex rounded px-2 py-1 text-[8px] font-semibold ${lead.color}`}>{lead.stage}</span><h3 className="mt-3 text-[10px] font-semibold text-slate-900">{lead.company}</h3><p className="mt-1 text-[9px] leading-4 text-slate-500">{lead.request}</p><div className="mt-4 border-t border-slate-200 pt-2 text-[8px] text-slate-500">View customer inquiry <span className="float-right">→</span></div></article>)}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded border border-blue-100 bg-blue-50/60 px-3 py-2.5"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-white text-[10px] text-blue-700">i</span><p className="text-[9px] leading-4 text-slate-600">AI suggestions are drafts. A team member reviews them before use.</p></div>
        </div>
      </div>
    </div>
  );
}
