"use client";

import { useSyncExternalStore, useState } from "react";
import Link from "next/link";

export type CatalogItem = { id: string; name: string; note: string; image: string | null };
const key = "giftly-saved-gifts-v1";
const eventName = "giftly-wishlist-change";
const empty = "[]";
function snapshot() { try { return localStorage.getItem(key) ?? empty; } catch { return empty; } }
function serverSnapshot() { return empty; }
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(eventName, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(eventName, callback); };
}
function decode(value: string): string[] {
  try { const parsed: unknown = JSON.parse(value); return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string").slice(0,250) : []; } catch { return []; }
}
export function CatalogGrid({ items }: { items: CatalogItem[] }) {
  const saved = decode(useSyncExternalStore(subscribe, snapshot, serverSnapshot));
  const [query, setQuery] = useState("");
  const [onlySaved, setOnlySaved] = useState(false);
  const [message, setMessage] = useState("");
  const [compare, setCompare] = useState<string[]>([]);
  function toggle(id: string) {
    try { const current = decode(snapshot()); const next = current.includes(id) ? current.filter(value => value !== id) : [...current,id]; localStorage.setItem(key, JSON.stringify(next)); window.dispatchEvent(new Event(eventName)); setMessage(next.includes(id) ? "Gift saved on this device." : "Gift removed."); }
    catch { setMessage("Could not save. Your browser may block local storage."); }
  }
  const visible = items.filter(item => (!onlySaved || saved.includes(item.id)) && (item.name+" "+item.note).toLowerCase().includes(query.trim().toLowerCase()));
  const chosen = items.filter(item => compare.includes(item.id));
  return <>
    <div className="mb-6 flex flex-wrap items-end gap-3">
      <label className="min-w-0 flex-1 text-sm font-bold text-[#224b40]">Search gift ideas<input type="search" value={query} onChange={event=>setQuery(event.target.value)} className="mt-2 block w-full rounded-xl border border-[#dedbd2] bg-white p-3 text-base text-[#292d28]" placeholder="Try books, coffee or gaming" /></label>
      <button type="button" aria-pressed={onlySaved} onClick={()=>setOnlySaved(!onlySaved)} className="rounded-xl border border-[#224b40] bg-white px-4 py-3 font-bold text-[#224b40]">{onlySaved ? "Show all gifts" : "Saved gifts ("+items.filter(item=>saved.includes(item.id)).length+")"}</button>
    </div>
    <p role="status" className="mb-4 text-sm text-stone-600">{visible.length} ideas. {message}</p>
    {chosen.length > 0 && <section className="mb-6 rounded-2xl border border-[#dedbd2] bg-white p-5"><div className="flex flex-wrap justify-between gap-3"><h2 className="font-serif text-2xl text-[#224b40]">Compare your shortlist ({chosen.length}/3)</h2><button type="button" onClick={()=>setCompare([])} className="text-sm font-bold underline">Clear</button></div><div className="mt-4 grid gap-4 sm:grid-cols-3">{chosen.map(item=><div key={item.id}><Link href={"/gifts/"+item.id} className="font-bold underline">{item.name}</Link><p className="mt-2 text-sm leading-6">{item.note}</p></div>)}</div></section>}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map(item=><article key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#dedbd2] bg-white">
      <Link href={"/gifts/"+item.id} className="grid h-48 place-items-center bg-[#f3efe8] p-4" aria-label={"See "+item.name}>
        {item.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={item.image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="h-full max-h-40 w-full object-contain" /> : <span aria-hidden="true" className="text-5xl">🎁</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5"><h2 className="font-serif text-2xl text-[#224b40]"><Link href={"/gifts/"+item.id} className="hover:underline">{item.name}</Link></h2><p className="mt-3 text-sm leading-6 text-stone-600">{item.note}</p><div className="mt-auto flex flex-wrap gap-2 pt-5"><Link href={"/gifts/"+item.id} className="rounded-lg bg-[#224b40] px-3 py-2 text-sm font-bold text-white">View gift</Link><button type="button" aria-pressed={saved.includes(item.id)} onClick={()=>toggle(item.id)} className="rounded-lg border border-[#dedbd2] px-3 py-2 text-sm font-bold">{saved.includes(item.id) ? "Saved ♥" : "Save ♡"}</button><button type="button" aria-pressed={compare.includes(item.id)} disabled={!compare.includes(item.id)&&compare.length>=3} onClick={()=>setCompare(old=>old.includes(item.id)?old.filter(id=>id!==item.id):old.length<3?[...old,item.id]:old)} className="rounded-lg border border-[#dedbd2] px-3 py-2 text-sm font-bold disabled:opacity-50">{compare.includes(item.id)?"Remove comparison":"Compare"}</button></div></div>
    </article>)}</div>
    {visible.length===0&&<p className="rounded-2xl bg-white p-6">No matching gifts. Try a different search or show all gifts.</p>}
  </>;
}
