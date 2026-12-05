"use client";

import { useEffect, useState } from "react";

const gifts = [
  ["Cozy reading kit", "Her", 25, "Pair a paperback with a bookmark and favorite tea."],
  ["Personalized photo print", "Her", 25, "Choose a favorite memory and a simple frame."],
  ["Desk cable organizer", "Him", 25, "Useful for a tidy gaming or work setup."],
  ["Coffee tasting set", "Him", 50, "Try several roasts matched to their brewing method."],
  ["Art activity kit", "Kids", 25, "Check age recommendations and washable materials."],
  ["Building set", "Kids", 50, "Choose a set appropriate for their age and skill."],
  ["Two-player board game", "Couples", 50, "Pick a game that suits their shared interests."],
  ["Cooking class contribution", "Couples", 100, "Check availability and voucher conditions."],
  ["Family puzzle", "Family", 25, "Match the piece count to the youngest player."],
  ["Family movie-night basket", "Family", 50, "Combine snacks, a blanket and a film voucher."],
  ["Reusable travel mug", "Friends", 25, "Choose a leak-resistant design that fits their routine."],
  ["Creative hobby starter kit", "Friends", 50, "Look for beginner-friendly supplies."],
  ["Hot chocolate kit", "Secret Santa", 20, "Check dietary preferences before buying."],
  ["Pocket notebook and pen", "Secret Santa", 20, "A practical choice for a workplace exchange."],
  ["Digital bookstore gift card", "Last-minute", 25, "Check country restrictions and delivery email."],
  ["Local experience voucher", "Last-minute", 100, "Confirm expiry and booking requirements."],
] as const;

export default function ChristmasFinder() {
  const [recipient, setRecipient] = useState("All");
  const [budget, setBudget] = useState("100");
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      setDays(Math.ceil((Date.UTC(2026, 11, 25) - today) / 86400000));
    };
    const initial = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 60000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
    };
  }, []);
  const matches = gifts.filter((gift) => (recipient === "All" || gift[1] === recipient) && gift[2] <= Number(budget));
  return (
    <section aria-labelledby="christmas-finder-title" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 rounded-2xl bg-red-900 p-5 text-center text-white">
        {days === null ? "Christmas Day · December 25, 2026" : days > 0 ? days + (days === 1 ? " day until Christmas!" : " days until Christmas!") : days === 0 ? "Merry Christmas!" : "Christmas 2026 gift guide"}
      </div>
      <h2 id="christmas-finder-title" className="text-3xl font-black text-green-950">Find a Christmas gift by budget</h2>
      <p className="mt-3 text-slate-600">Browse thoughtful ideas without signing in. Budget bands are illustrative US dollar targets, not verified retailer prices.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="font-bold">Recipient
          <select className="mt-2 block w-full rounded-xl border border-slate-400 bg-white p-3" value={recipient} onChange={e => setRecipient(e.target.value)}>
            {["All","Her","Him","Kids","Couples","Family","Friends","Secret Santa","Last-minute"].map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label className="font-bold">Maximum budget (USD)
          <select className="mt-2 block w-full rounded-xl border border-slate-400 bg-white p-3" value={budget} onChange={e => setBudget(e.target.value)}>
            {[20,25,50,100].map(value => <option key={value} value={value}>${value}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-5 text-sm text-slate-600" role="status">{matches.length} {matches.length === 1 ? "gift idea" : "gift ideas"}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map(([name, who, cap, tip]) => <article key={name} className="rounded-2xl border border-green-200 bg-white p-5">
          <p className="text-sm font-semibold text-green-800">{who} · Target under ${cap}</p>
          <h3 className="mt-2 text-xl font-bold">{name}</h3>
          <p className="mt-2 leading-6 text-slate-600">{tip}</p>
        </article>)}
      </div>
      {matches.length === 0 && <p className="mt-4">Try a wider budget or a different recipient.</p>}
    </section>
  );
}
