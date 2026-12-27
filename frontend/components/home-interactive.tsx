"use client";

import Link from "next/link";
import { useState } from "react";
import type { KeyboardEvent } from "react";

const stages = ["Inquiry", "Discovery", "Follow-up"] as const;
type Stage = (typeof stages)[number];

function TabButton({ stage, active, headline, onSelect, onKeyDown }: { stage: Stage; active: boolean; headline: string; onSelect: () => void; onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void }) {
  return (
    <button
      type="button"
      role="tab"
      id={`tab-${stage.toLowerCase()}`}
      aria-selected={active}
      aria-controls={`panel-${stage.toLowerCase()}`}
      tabIndex={active ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      className={`${headline} rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0037b0] ${active ? "bg-[#1d4ed8] text-white" : "text-[#364764] hover:bg-[#e4eaf3]"}`}
    >
      {stage}
    </button>
  );
}

function RecordField({ label, value, mono }: { label: string; value: string; mono: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-[#d5dfed] pt-3 first:border-0 first:pt-0">
      <span className={`${mono} text-xs font-medium tracking-wide text-[#667897]`}>{label}</span>
      <span className="text-sm leading-6 text-[#0b1f3a]">{value}</span>
    </div>
  );
}

export function StageTabs({ headline, mono }: { headline: string; mono: string }) {
  const [active, setActive] = useState<Stage>("Inquiry");

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = stages.indexOf(active);
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % stages.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + stages.length) % stages.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = stages.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextStage = stages[nextIndex];
      setActive(nextStage);
      document.getElementById(`tab-${nextStage.toLowerCase()}`)?.focus();
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#d5dfed] bg-white shadow-[0_18px_48px_-34px_rgba(11,31,58,.45)]">
      <div role="tablist" aria-label="Harbor Studio example stages" className="flex flex-wrap gap-2 border-b border-[#d5dfed] bg-[#eff3f9] p-2">
        {stages.map((stage) => (
          <TabButton key={stage} stage={stage} active={active === stage} headline={headline} onSelect={() => setActive(stage)} onKeyDown={handleTabKeyDown} />
        ))}
      </div>

      <div aria-live="polite">
        {active === "Inquiry" && (
          <div id="panel-inquiry" role="tabpanel" aria-labelledby="tab-inquiry" tabIndex={0} className="p-5 outline-none md:p-8">
            <div className="grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr]">
              <div className="flex flex-col gap-4 rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5">
                <RecordField label="COMPANY" value="Harbor Studio" mono={mono} />
                <RecordField label="CONTACT" value="Mira (Client Producer)" mono={mono} />
                <RecordField label="LEAD" value="Design Approval Portal" mono={mono} />
              </div>
              <div className="flex flex-col items-start gap-4">
                <span className="rounded-full bg-[#eff4ff] px-3 py-1 text-xs font-semibold text-[#002682]">Original client question</span>
                <blockquote className="w-full rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 md:p-6">
                  <p className={`${headline} text-balance text-xl font-semibold leading-snug text-[#0b1f3a] md:text-2xl`}>“Can our clients approve designs without another email thread?”</p>
                </blockquote>
                <p className="leading-7 text-[#364764]">At intake, the team saves Mira&apos;s exact words on the Design Approval Portal lead. Nothing is guessed or rewritten into requirements yet—everyone can see what the client actually asked.</p>
              </div>
            </div>
          </div>
        )}

        {active === "Discovery" && (
          <div id="panel-discovery" role="tabpanel" aria-labelledby="tab-discovery" tabIndex={0} className="grid gap-4 p-5 outline-none md:grid-cols-2 md:p-8">
            <article className="rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className={`${headline} text-lg font-semibold text-[#0b1f3a]`}>Confirmed so far</h3>
                <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-xs font-semibold text-[#14532d]">Confirmed</span>
              </div>
              <ul className="mt-5 flex flex-col gap-3 text-sm leading-6 text-[#364764]">
                <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#15803d]">✓</span><span>Reviewers view design rounds via a link instead of email attachments.</span></li>
                <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#15803d]">✓</span><span>Each approval records who signed off and when.</span></li>
                <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#15803d]">✓</span><span>Works on both desktop browsers and mobile phones.</span></li>
              </ul>
            </article>
            <article className="rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className={`${headline} text-lg font-semibold text-[#0b1f3a]`}>Still needs an answer</h3>
                <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-xs font-semibold text-[#78350f]">Open question</span>
              </div>
              <ul className="mt-5 flex flex-col gap-3 text-sm leading-6 text-[#364764]">
                <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#b45309]">?</span><span>Does one manager approve a design, or must three reviewers agree?</span></li>
                <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#b45309]">?</span><span>Do external clients need accounts, or time-limited review links?</span></li>
              </ul>
            </article>
          </div>
        )}

        {active === "Follow-up" && (
          <div id="panel-follow-up" role="tabpanel" aria-labelledby="tab-follow-up" tabIndex={0} className="grid items-center gap-6 p-5 outline-none lg:grid-cols-[1.5fr_.8fr] md:p-8">
            <div className="flex flex-col items-start gap-4">
              <span className="rounded-full bg-[#eff4ff] px-3 py-1 text-xs font-semibold text-[#002682]">Human review &amp; ownership</span>
              <h3 className={`${headline} text-balance text-2xl font-bold leading-tight text-[#0b1f3a]`}>Who confirms the scope before any proposal goes out</h3>
              <p className="leading-7 text-[#364764]">Once Mira answers the open approval-rule question, the estimator and project lead on your software team confirm the final scope, set prices and dates, and approve the proposal before sending it to Harbor Studio.</p>
            </div>
            <div className="flex flex-col gap-4 rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5">
              <RecordField label="SCOPE OWNER" value="Lead Estimator & Project Manager" mono={mono} />
              <RecordField label="NEXT STEP" value="Confirm single vs. multi-reviewer sign-off with Mira, then lock estimate." mono={mono} />
              <Link href="/workflow" className="mt-1 w-fit text-sm font-semibold text-[#0037b0] hover:underline">Explore full workflow →</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
