"use client";

import { useState } from "react";
import { GuideCard, type GuideSummary } from "./guide-card";

export function JournalGrid({ articles }: { articles: readonly GuideSummary[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...new Set(articles.map(article => article.category))];
  const words = query.trim().toLowerCase().split(/\s+/);
  const visible = articles.filter(article => {
    const terms = [article.title, article.description, article.category, article.slug.replaceAll("-", " ")].join(" ").toLowerCase();
    return (category === "All" || category === article.category) && words.every(word => terms.includes(word));
  });
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-serif text-3xl text-[#224b40]">Browse the guides</h2>
        <label className="w-full sm:max-w-sm">
          <span className="sr-only">Search gift guides</span>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)}
            placeholder="Search by interest, occasion or budget"
            className="block w-full rounded-xl border border-[#b4baae] bg-white px-4 py-3 text-base text-[#292d28] focus:outline-2 focus:outline-[#224b40]" />
        </label>
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter gift guides">
        {categories.map(item => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}
            className={"min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold " +
              (category === item ? "border-[#224b40] bg-[#224b40] text-white" : "border-[#d5d8ce] bg-white text-[#224b40] hover:bg-[#e7ede6]")}>
            {item}
          </button>
        ))}
      </div>
      <div className="my-4 flex items-center gap-4 text-sm text-stone-600">
        <p role="status">{visible.length} {visible.length === 1 ? "guide" : "guides"}</p>
        {(query || category !== "All") && <button type="button" className="cursor-pointer font-bold text-[#224b40] underline"
          onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(article => <GuideCard key={article.slug} guide={article} />)}
      </div>
      {!visible.length && <p className="rounded-xl border border-[#dedbd2] bg-white p-6">No matching guides. Try a shorter search or clear the filters.</p>}
    </>
  );
}
