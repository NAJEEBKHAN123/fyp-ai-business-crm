"use client";

import { useState } from "react";
import Link from "next/link";
import type { ReactNode } from "react";

const stages = ["Inquiry", "Discovery", "Follow-up"] as const;
type Stage = (typeof stages)[number];

function StageTabs({ active, onChange }: { active: Stage; onChange: (stage: Stage) => void }) {
  return (
    <div role="tablist" aria-label="Harbor Studio example stages" className="flex flex-wrap gap-2 rounded-t-xl border-b border-[#d5dfed] bg-[#eff3f9] p-2">
      {stages.map((stage) => (
        <button
          key={stage}
          type="button"
          role="tab"
          id={`tab-${stage.toLowerCase()}`}
          aria-selected={active === stage}
          aria-controls={`panel-${stage.toLowerCase()}`}
          tabIndex={active === stage ? 0 : -1}
          onClick={() => onChange(stage)}
          onKeyDown={(event) => {
            const current = stages.indexOf(active);
            let next: number | undefined;
            if (event.key === "ArrowRight") next = (current + 1) % stages.length;
            if (event.key === "ArrowLeft") next = (current - 1 + stages.length) % stages.length;
            if (event.key === "Home") next = 0;
            if (event.key === "End") next = stages.length - 1;
            if (next !== undefined) {
              event.preventDefault();
              const nextStage = stages[next];
              onChange(nextStage);
              document.getElementById(`tab-${nextStage.toLowerCase()}`)?.focus();
            }
          }}
          className="rounded-md px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0037b0] aria-selected:bg-[#1d4ed8] aria-selected:text-white text-[#364764] hover:bg-[#e4eaf3]"
        >
          {stage}
        </button>
      ))}
    </div>
  );
}

function Panel({ stage, children }: { stage: Stage; children: ReactNode }) {
  return (
    <div id={`panel-${stage.toLowerCase()}`} role="tabpanel" aria-labelledby={`tab-${stage.toLowerCase()}`} tabIndex={0} className="p-5 outline-none sm:p-8">
      {children}
    </div>
  );
}

function InfoCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 border-t border-[#d5dfed] pt-3 first:border-0 first:pt-0">
      <span className="font-mono text-xs font-medium tracking-wide text-[#667897]">{label}</span>
      <span className="text-sm leading-6 text-[#0b1f3a]">{children}</span>
    </div>
  );
}

export function HarborExample() {
  const [active, setActive] = useState<Stage>("Inquiry");

  return (
    <section aria-label="Interactive Harbor Studio example" className="overflow-hidden rounded-xl border border-[#d5dfed] bg-white shadow-[0_16px_48px_-32px_#0b1f3a]">
      <StageTabs active={active} onChange={setActive} />
      <div aria-live="polite">
        {active === "Inquiry" && (
          <Panel stage="Inquiry">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="flex flex-col gap-4 rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 lg:col-span-4">
                <InfoCard label="COMPANY">Harbor Studio</InfoCard>
                <InfoCard label="CONTACT">Mira (Client Producer)</InfoCard>
                <InfoCard label="LEAD">Design Approval Portal</InfoCard>
              </div>
              <div className="flex flex-col gap-4 lg:col-span-8">
                <span className="self-start rounded-full bg-[#eff4ff] px-3 py-1 text-xs font-semibold text-[#002682]">Original client question</span>
                <blockquote className="rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 sm:p-6">
                  <p className="text-pretty text-xl font-semibold leading-8 text-[#0b1f3a] sm:text-2xl">“Can our clients approve designs without another email thread?”</p>
                </blockquote>
                <p className="text-pretty leading-7 text-[#364764]">
                  At intake, the team saves Mira&apos;s exact words on the Design Approval Portal lead. Nothing is guessed or rewritten into requirements yet—everyone can see what the client actually asked.
                </p>
              </div>
            </div>
          </Panel>
        )}

        {active === "Discovery" && (
          <Panel stage="Discovery">
            <div className="grid gap-5 md:grid-cols-2">
              <article className="rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-[#0b1f3a]">Confirmed so far</h3>
                  <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-xs font-semibold text-[#14532d]">Confirmed</span>
                </div>
                <ul className="mt-5 flex flex-col gap-3 text-sm leading-6 text-[#364764]">
                  <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#15803d]">✓</span><span>Reviewers view design rounds via a link instead of email attachments.</span></li>
                  <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#15803d]">✓</span><span>Each approval records who signed off and when.</span></li>
                  <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#15803d]">✓</span><span>Works on both desktop browsers and mobile phones.</span></li>
                </ul>
              </article>
              <article className="rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-[#0b1f3a]">Still needs an answer</h3>
                  <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-xs font-semibold text-[#78350f]">Open question</span>
                </div>
                <ul className="mt-5 flex flex-col gap-3 text-sm leading-6 text-[#364764]">
                  <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#b45309]">?</span><span>Does one manager approve a design, or must three reviewers agree?</span></li>
                  <li className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#b45309]">?</span><span>Do external clients need accounts, or time-limited review links?</span></li>
                </ul>
              </article>
            </div>
          </Panel>
        )}

        {active === "Follow-up" && (
          <Panel stage="Follow-up">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col gap-4 lg:col-span-8">
                <span className="self-start rounded-full bg-[#eff4ff] px-3 py-1 text-xs font-semibold text-[#002682]">Human review &amp; ownership</span>
                <h3 className="text-balance text-2xl font-bold leading-tight text-[#0b1f3a]">Who confirms the scope before any proposal goes out</h3>
                <p className="text-pretty leading-7 text-[#364764]">
                  Once Mira answers the open approval-rule question, the estimator and project lead on your software team confirm the final scope, set prices and dates, and approve the proposal before sending it to Harbor Studio.
                </p>
              </div>
              <div className="flex flex-col gap-4 rounded-lg border border-[#d5dfed] bg-[#f7f9fc] p-5 lg:col-span-4">
                <InfoCard label="SCOPE OWNER">Lead Estimator &amp; Project Manager</InfoCard>
                <InfoCard label="NEXT STEP">Confirm single vs. multi-reviewer sign-off with Mira, then lock estimate.</InfoCard>
                <Link href="/workflow" className="mt-1 w-fit font-semibold text-[#0037b0] hover:underline">Explore full workflow →</Link>
              </div>
            </div>
          </Panel>
        )}
      </div>
    </section>
  );
}
