"use client";

import { useState } from "react";
import { budgets, styles, matchingPlans, extraReserve, planText, type Budget, type Style, type Plan } from "./valentine-plans";

const choice = "min-h-11 rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224b40]";
const selected = "border-[#224b40] bg-[#224b40] text-white";
const unselected = "border-[#dedbd2] bg-white text-[#224b40] hover:border-[#224b40]";

function CopyChecklist({ plan, budget }: { plan: Plan; budget: Budget }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  const text = planText(plan, budget);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="mt-4">
      <button type="button" onClick={() => void copy()} aria-label={"Copy checklist: " + plan.title} className="min-h-11 w-full rounded-lg border border-[#224b40] px-3 py-2 text-sm font-bold text-[#224b40] hover:bg-[#e8eee4]">{status === "copied" ? "Checklist copied" : "Copy checklist"}</button>
      <p role="status" className="mt-1 text-xs font-semibold text-[#224b40]">{status === "copied" ? "Checklist copied." : status === "manual" ? "Select and copy your checklist below." : ""}</p>
      {status === "manual" && <label className="mt-2 block text-sm font-semibold text-[#224b40]">Your checklist<textarea readOnly value={text} onFocus={event => event.target.select()} className="mt-2 block h-36 w-full rounded-lg border border-[#224b40] bg-white p-3 text-sm font-normal text-stone-800"/></label>}
    </div>
  );
}

export function ValentineFinder() {
  const [budget, setBudget] = useState<Budget>(25);
  const [style, setStyle] = useState<Style>("Any idea");
  const matches = matchingPlans(budget, style);

  return (
    <section id="valentine-finder" aria-labelledby="valentine-finder-title" className="mb-8 scroll-mt-6 space-y-6 rounded-3xl border border-[#dedbd2] bg-[#e8eee4] p-5 sm:p-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#8c4053]">Free interactive planner</p>
        <h2 id="valentine-finder-title" className="mt-2 font-serif text-3xl leading-tight text-[#224b40]">Find a Valentine’s plan that fits your budget</h2>
        <p className="mt-3 leading-7 text-stone-700">Choose your total spending limit and what you’d enjoy. Pick from 12 original plans and copy a practical checklist. No sign-up needed.</p>
      </div>
      <fieldset>
        <legend className="mb-2 font-bold text-[#224b40]">Total budget (USD)</legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map(value => <button type="button" key={value} onClick={() => setBudget(value)} aria-pressed={budget === value} className={choice + " " + (budget === value ? selected : unselected)}>${value}</button>)}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-bold text-[#224b40]">What sounds like you?</legend>
        <div className="flex flex-wrap gap-2">
          {styles.map(value => <button type="button" key={value} onClick={() => setStyle(value)} aria-pressed={style === value} className={choice + " " + (style === value ? selected : unselected)}>{value}</button>)}
        </div>
      </fieldset>
      <p role="status" className="rounded-xl bg-white p-4 text-sm leading-6 text-[#224b40]">
        <strong>{matches.length} {matches.length === 1 ? "plan matches" : "plans match"}</strong> your choices. Keep at least ${extraReserve(budget)} of your ${budget} budget for tax, travel, shipping or wrapping. Amounts are suggested caps, not live prices.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {matches.map(plan => (
          <div key={plan.id} className="flex min-w-0 flex-col rounded-2xl border border-[#dedbd2] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wide text-[#8c4053]"><span>{plan.style}</span><span>{plan.cap === 0 ? "No new spend" : "Plan up to $" + plan.cap}</span></div>
            <h3 className="mt-3 font-serif text-xl leading-tight text-[#224b40]">{plan.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-stone-700">{plan.description}</p>
            <p className="mt-3 text-sm font-semibold text-[#224b40]">Left for extras: ${budget - plan.cap}</p>
            <details className="mt-3 border-t border-[#dedbd2] pt-3 text-sm">
              <summary className="cursor-pointer font-semibold text-[#224b40]">View checklist</summary>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-6 text-stone-700">{plan.steps.map(step => <li key={step}>{step}</li>)}</ol>
            </details>
            <CopyChecklist key={plan.id + "-" + budget} plan={plan} budget={budget} />
          </div>
        ))}
      </div>
      <noscript><p className="text-sm text-stone-700">Enable JavaScript to change the filters, or read the gift guide below.</p></noscript>
    </section>
  );
}
