"use client";

import { useState } from "react";
import { ideas } from "./ideas";

const homes = ["Any home", "Apartment", "First home"] as const;
const budgets = [15, 25, 35, 50] as const;

export default function HousewarmingFinder() {
  const [budget, setBudget] = useState<number>(50);
  const [home, setHome] = useState<(typeof homes)[number]>("Any home");
  const [saved, setSaved] = useState<string[]>([]);
  const results = ideas.filter(idea => idea.budget <= budget && (home === "Any home" || idea.use.some(use => use === home)));

  function toggle(name: string) {
    setSaved(previous => previous.includes(name) ? previous.filter(item => item !== name) : [...previous, name]);
  }

  return (
    <section id="finder" aria-labelledby="finder-title" className="scroll-mt-6 space-y-6 rounded-3xl border border-[#dedbd2] bg-white p-5 sm:p-8">
      <h2 id="finder-title" className="font-serif text-3xl text-[#224b40]">Find a gift that fits their new place</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <fieldset>
          <legend className="mb-2 font-semibold">Maximum gift budget (USD)</legend>
          <div className="flex flex-wrap gap-2">
            {budgets.map(value => <button key={value} type="button" aria-pressed={budget === value} onClick={() => setBudget(value)} className={`min-h-11 rounded-full border px-4 py-2 font-semibold ${budget === value ? "border-[#224b40] bg-[#224b40] text-white" : "border-[#dedbd2] text-[#224b40]"}`}>$ {value}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">What kind of home?</legend>
          <div className="flex flex-wrap gap-2">
            {homes.map(value => <button key={value} type="button" aria-pressed={home === value} onClick={() => setHome(value)} className={`min-h-11 rounded-full border px-4 py-2 font-semibold ${home === value ? "border-[#224b40] bg-[#224b40] text-white" : "border-[#dedbd2] text-[#224b40]"}`}>{value}</button>)}
          </div>
        </fieldset>
      </div>
      <p className="text-sm text-stone-600" role="status">{results.length} ideas match your choices. Amounts are suggested spending caps, not current retailer prices.</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map(idea => <li key={idea.name} className="flex flex-col gap-3 rounded-2xl border border-[#dedbd2] bg-[#fcf8f2] p-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8c4053]">Plan up to $ {idea.budget}</span>
          <h3 className="text-lg font-bold text-[#224b40]">{idea.name}</h3>
          <p className="flex-1 leading-6 text-stone-700">{idea.note}</p>
          <button type="button" aria-pressed={saved.includes(idea.name)} onClick={() => toggle(idea.name)} className="min-h-11 rounded-xl border border-[#224b40] px-3 py-2 font-semibold text-[#224b40]">{saved.includes(idea.name) ? "Remove from shortlist" : "Add to shortlist"}</button>
        </li>)}
      </ul>
      <aside aria-label="Gift shortlist" className="rounded-2xl bg-[#e8eee4] p-5">
        <h3 className="font-bold text-[#224b40]">Your shortlist ({saved.length})</h3>
        {saved.length ? <><ul className="mt-3 list-disc space-y-1 pl-5">{saved.map(name => <li key={name}>{name}</li>)}</ul><button type="button" onClick={() => setSaved([])} className="mt-3 min-h-11 font-semibold underline">Clear shortlist</button></> : <p className="mt-2 text-stone-700">Add ideas to compare before deciding.</p>}
        <p className="mt-2 text-xs text-stone-600">This shortlist lasts while the page is open. No account required.</p>
      </aside>
    </section>
  );
}
