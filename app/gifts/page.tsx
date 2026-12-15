import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { giftEditorialNote, isUnverifiedCatalogEntry } from "@/lib/gift-editorial";
import { giftImageUrl } from "@/lib/gifts";
import { CatalogGrid, type CatalogItem } from "./catalog-grid";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Browse Thoughtful Gift Ideas | Giftly",
  description: "Explore curated gift ideas, read practical selection advice and save a personal shortlist. No sign-in required.",
  alternates: { canonical: "/gifts" },
  openGraph: { title: "Browse Giftly gift ideas", description: "Explore thoughtful gifts and save a shortlist.", url: "/gifts", type: "website" },
};

async function getCatalog(): Promise<{ items: CatalogItem[]; failed: boolean }> {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return { items: [], failed: true };
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
    const { data, error } = await client.from("products").select("id::text, name, image_url").order("id").limit(250);
    if (error) return { items: [], failed: true };
    const items: CatalogItem[] = [];
    for (const row of data ?? []) {
      const id = String(row.id);
      if (!/^[1-9]\d{0,18}$/.test(id) || isUnverifiedCatalogEntry(id, row.name)) continue;
      const note = giftEditorialNote(id, row.name);
      if (!note) continue;
      items.push({ id, name: row.name, note, image: giftImageUrl(row.image_url) });
    }
    return { items, failed: false };
  } catch {
    return { items: [], failed: true };
  }
}

export default async function Gifts() {
  const { items, failed } = await getCatalog();
  return <main className="min-h-screen bg-[#fcf8f2] text-[#292d28]"><div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
    <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dedbd2] pb-5"><Link href="/" className="font-serif text-3xl text-[#224b40]">Giftly.</Link><div className="flex flex-wrap gap-5 text-sm font-semibold text-[#224b40]"><Link href="/blog">Journal</Link><Link href="/gift-budget-planner">Budget planner</Link></div></nav>
    <header className="my-8 rounded-[2rem] bg-[#e7ede6] px-6 py-12 sm:px-12"><p className="text-xs font-bold uppercase tracking-widest text-[#8c4053]">The gift edit</p><h1 className="mt-3 font-serif text-5xl tracking-tight text-[#224b40]">Find something thoughtful.</h1><p className="mt-4 max-w-2xl leading-7">Browse curated ideas with practical buying advice. Save favorites on this device, then open a gift to check the retailer’s current price and availability. No account needed.</p></header>
    {items.length > 0 && <section aria-labelledby="editor-picks" className="mb-8 rounded-2xl border border-[#dedbd2] bg-white p-5"><h2 id="editor-picks" className="font-serif text-2xl text-[#224b40]">Explore a few editor&apos;s picks</h2><p className="mt-2 text-sm text-stone-600">Ideas selected for different interests, not a popularity ranking.</p><div className="mt-4 grid gap-3 sm:grid-cols-3">{items.filter(item=>["10","17","36"].includes(item.id)).map(item=><Link key={item.id} href={"/gifts/"+item.id} className="rounded-xl border border-[#dedbd2] bg-[#fcf8f2] p-4 font-bold text-[#224b40] hover:underline">{item.name}<span className="mt-1 block text-xs font-normal text-stone-600">View selection advice</span></Link>)}</div></section>}
    {items.length > 0 ? <CatalogGrid items={items} /> : <section className="rounded-2xl border border-[#dedbd2] bg-white p-6"><h2 className="font-serif text-2xl text-[#224b40]">{failed ? "The catalog is temporarily unavailable" : "No curated listings available yet"}</h2><p className="mt-3">You can still explore our public gift guides.</p><Link href="/blog" className="mt-4 inline-block font-bold underline">Browse the journal</Link></section>}
    <section className="my-10 rounded-2xl border border-[#dedbd2] bg-white p-6"><h2 className="font-serif text-2xl text-[#224b40]">Need more inspiration?</h2><div className="mt-4 flex flex-wrap gap-5 font-semibold underline"><Link href="/birthday-gift-ideas">Birthday gifts</Link><Link href="/gifts-under-25">Gifts under $25</Link><Link href="/christmas-gift-ideas">Christmas gifts</Link></div><p className="mt-4 text-sm text-stone-600">Our editorial suggestions are not hands-on tests. Giftly may earn a commission on qualifying purchases.</p></section>
    <footer className="flex flex-wrap gap-5 border-t border-[#dedbd2] py-6 text-sm"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
  </div></main>;
}
