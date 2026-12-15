"use client";

import { useState } from "react";

const money = (cents: number) => new Intl.NumberFormat("en-US", {style:"currency", currency:"USD"}).format(cents / 100);
function cents(value: string) {
  if (!/^\d+(\.\d{1,2})?$/.test(value.trim())) return null;
  const n = Math.round(Number(value) * 100);
  return Number.isSafeInteger(n) && n <= 100000000 ? n : null;
}
export default function Planner() {
  const [budget, setBudget] = useState("100");
  const [people, setPeople] = useState("4");
  const [extras, setExtras] = useState("15");
  const [reserve, setReserve] = useState("5");
  const total = cents(budget), costs = cents(extras), buffer = cents(reserve);
  const count = Number(people);
  const valid = total !== null && costs !== null && buffer !== null && /^\d+$/.test(people) && Number.isInteger(count) && count >= 1 && count <= 500;
  const remaining = valid ? Math.max(0, total - costs - buffer) : 0;
  const each = valid ? Math.floor(remaining / count) : 0;
  const shortfall = valid ? Math.max(0, costs + buffer - total) : 0;
  return <section aria-labelledby="planner-heading" className="space-y-5 rounded-3xl border border-rose-200 bg-white p-6 sm:p-8">
    <h2 id="planner-heading" className="text-2xl font-bold">Plan your gift spending</h2>
    <p className="text-stone-700">Enter your total budget, number of recipients and estimated expenses. Amounts are in USD. No account or purchase required.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {([{label:"Total gift budget ($)",value:budget,set:setBudget,step:"0.01",min:0},{label:"Number of recipients",value:people,set:setPeople,step:"1",min:1},{label:"Total wrapping, shipping and tax ($)",value:extras,set:setExtras,step:"0.01",min:0},{label:"Optional emergency reserve ($)",value:reserve,set:setReserve,step:"0.01",min:0}]).map(field =>
        <label key={field.label} className="block font-semibold">{field.label}<input type="number" inputMode={field.step === "1" ? "numeric" : "decimal"} min={field.min} step={field.step} value={field.value} onChange={event=>field.set(event.target.value)} className="mt-2 block w-full rounded-xl border border-stone-400 bg-white px-4 py-3 text-stone-900"/></label>
      )}
    </div>
    <div aria-live="polite" className="rounded-2xl bg-rose-50 p-5">
      {!valid ? <p>Enter nonnegative dollar amounts with up to two decimal places (maximum $1,000,000 each) and a whole recipient count from 1 to 500.</p> : <>
      <p className="text-sm font-semibold">Maximum equal gift budget per recipient</p>
      <p className="mt-1 text-4xl font-bold text-rose-900">{money(each)}</p>
      <dl className="mt-4 space-y-2">
        <div className="flex justify-between gap-3"><dt>Available for gifts</dt><dd>{money(remaining)}</dd></div>
        <div className="flex justify-between gap-3"><dt>Total allocated to gifts</dt><dd>{money(each*count)}</dd></div>
        <div className="flex justify-between gap-3"><dt>Unallocated rounding remainder</dt><dd>{money(remaining-each*count)}</dd></div>
      </dl>
      {shortfall > 0 && <p className="mt-4 font-semibold text-rose-900">Expenses and reserve exceed the budget by {money(shortfall)}. Reduce costs before buying.</p>}
      </>}
    </div>
    <button type="button" className="rounded-xl border border-stone-400 px-4 py-2 font-semibold" onClick={()=>{setBudget("100");setPeople("4");setExtras("15");setReserve("5");}}>Reset example</button>
  </section>;
}
