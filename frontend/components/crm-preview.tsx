"use client";

import { useState } from "react";

const views = [
  { tab: "Inquiry", title: "Design approval portal", note: "Mira · Client producer", body: "“Can our clients approve designs without another email thread?”", next: "Ask who signs off on a design." },
  { tab: "Discovery", title: "Approval rules", note: "Discovery call · Example notes", body: "One reviewer signs off per design. The studio still needs to decide whether an approval can be withdrawn.", next: "Confirm the revision policy with Mira." },
  { tab: "Follow-up", title: "Confirm the project scope", note: "Account owner · Next conversation", body: "Send the studio a summary of the approval rules and ask Mira to check it before the team estimates the work.", next: "Prepare an estimate after scope confirmation." },
];

export function CrmPreview() {
  const [selected, select] = useState(0);
  const view = views[selected];
  return (
    <figure className="overflow-hidden rounded-2xl border border-blue-200 bg-white text-slate-900 shadow-[0_18px_60px_-26px_#244aa3]">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[#12285c] px-6 py-4 text-white">
        <strong>Harbor Studio</strong><span className="text-xs text-blue-200">Interactive example</span>
      </figcaption>
      <div className="flex border-b border-blue-100 bg-blue-50/60 px-3" role="group" aria-label="Example workflow stage">
        {views.map((item, index) => (
          <button key={item.tab} type="button" aria-pressed={selected === index} onClick={() => select(index)}
            className="flex-1 cursor-pointer border-b-2 border-transparent px-2 py-4 text-sm text-slate-600 hover:text-blue-800 aria-pressed:border-blue-600 aria-pressed:font-semibold aria-pressed:text-blue-800">
            {item.tab}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="min-h-64 p-6 sm:p-8">
        <p className="text-sm text-slate-500">{view.note}</p>
        <h2 className="my-3 text-3xl font-semibold tracking-tight">{view.title}</h2>
        <p className="text-lg leading-relaxed text-slate-700">{view.body}</p>
        <p className="mt-6 border-l-2 border-blue-500 pl-3 text-sm text-blue-900"><strong>Next:</strong> {view.next}</p>
      </div>
    </figure>
  );
}
