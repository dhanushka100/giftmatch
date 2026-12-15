"use client";

import { useState } from "react";
import Link from "next/link";

type Card = { slug: string; category: string; title: string; description: string };
const covers: Record<string, { tone: string; emoji: string }> = {
  "Holiday gifts": { tone: "bg-[#dce8df]", emoji: "🎄" },
  "Birthday gifts": { tone: "bg-[#f4e2e5]", emoji: "🎂" },
  "DIY gifts": { tone: "bg-[#f2e3ce]", emoji: "🧺" },
  "Gift wrapping": { tone: "bg-[#e7e3f0]", emoji: "🎁" },
};

export function JournalGrid({ articles }: { articles: readonly Card[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...new Set(articles.map(article => article.category))];
  const needle = query.trim().toLowerCase();
  const visible = articles.filter(article => (category === "All" || category === article.category) && (article.title + " " + article.description).toLowerCase().includes(needle));
  return <>
    <div className="mb-6 space-y-4">
      <label className="block max-w-lg text-sm font-semibold text-[#224b40]">Search gift guides
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try birthday, coffee or wrapping" className="mt-2 block w-full rounded-xl border border-[#d5d8ce] bg-white px-4 py-3 text-base text-[#292d28] focus:outline-2 focus:outline-[#224b40]" />
      </label>
      <div className="flex flex-wrap gap-2" aria-label="Filter gift guides">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? "rounded-full bg-[#224b40] px-4 py-2 text-sm font-semibold text-white" : "rounded-full border border-[#d5d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#224b40] hover:bg-[#e7ede6]"}>{item}</button>)}
      </div>
      <p role="status" className="text-sm text-stone-600">{visible.length} guides</p>
    </div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map(article => {
        const cover = covers[article.category] ?? { tone: "bg-[#e7ede6]", emoji: "🎁" };
        return <article key={article.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-[#dedbd2] bg-white transition hover:-translate-y-0.5 hover:shadow-md">
          <div aria-hidden="true" className={"flex h-36 items-center justify-center text-6xl " + cover.tone}>{cover.emoji}</div>
          <div className="flex flex-1 flex-col p-5"><p className="text-xs font-semibold uppercase tracking-wider text-[#8c4053]">{article.category}</p><h3 className="mt-3 font-serif text-2xl leading-tight text-[#224b40]"><Link href={"/blog/" + article.slug} className="group-hover:underline">{article.title}</Link></h3><p className="mt-3 text-sm leading-6 text-stone-600">{article.description}</p><Link className="mt-auto pt-5 text-sm font-bold text-[#224b40] underline" href={"/blog/" + article.slug}>Read the guide →</Link></div>
        </article>;
      })}
    </div>
    {visible.length === 0 && <div className="rounded-2xl border border-[#dedbd2] bg-white p-6"><p>No matching guides. Try another search or browse all categories.</p><button type="button" className="mt-3 font-bold text-[#224b40] underline" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button></div>}
  </>;
}
