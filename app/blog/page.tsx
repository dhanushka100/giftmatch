import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "./articles";
import { JournalGrid } from "./journal-grid";

export const metadata: Metadata = {
 title: "Gift Ideas & Inspiration | Giftly Blog",
 description: "Thoughtful gift guides, DIY ideas, birthday inspiration and seasonal shopping tips.",
 alternates: { canonical: "/blog" },
 openGraph: { title: "Giftly Blog", description: "Gift guides and thoughtful ideas for every occasion.", url: "/blog", type: "website" },
};
export default function Blog() {
 return <main className="min-h-screen bg-[#fcf8f2] text-[#292d28]">
 <div className="mx-auto max-w-6xl px-5 py-8 sm:px-10">
 <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-4 border-b border-orange-200 pb-5"><Link href="/" className="font-serif text-3xl text-[#224b40]">Giftly.</Link><Link href="/" className="rounded-full bg-[#224b40] px-5 py-3 text-white">Try Gift Finder</Link></nav>
 <header className="my-8 rounded-[2rem] bg-[#e7ede6] px-6 py-12 sm:px-12 sm:py-16"><p className="font-semibold uppercase tracking-widest text-[#8d384e]">The Giftly Journal</p><h1 className="mt-4 max-w-3xl font-serif text-4xl font-normal tracking-tight text-[#224b40] sm:text-6xl">Make every gift a little more meaningful.</h1><p className="mt-5 max-w-2xl text-lg text-stone-700">Thoughtful gift guides, simple DIY projects and inspiration for celebrations of every kind.</p></header>
 <section aria-label="Browse by occasion" className="mb-10 grid gap-4 sm:grid-cols-2">
  <Link href="/birthday-gift-ideas" className="rounded-2xl border border-orange-200 bg-white p-5 font-semibold underline">Birthday gift ideas by recipient and budget</Link>
  <Link href="/christmas-gift-ideas" className="rounded-2xl border border-orange-200 bg-white p-5 font-semibold underline">Christmas gift ideas and holiday shopping tips</Link>
 </section>
 <section aria-labelledby="latest">
  <h2 id="latest" className="mb-6 font-serif text-3xl text-[#224b40]">Explore the gift guides</h2>
  <JournalGrid articles={articles.map(({slug,category,title,description})=>({slug,category,title,description}))} />
 </section>
 <section className="my-10 rounded-3xl bg-[#f5e5dd] p-7"><h2 className="text-2xl font-bold">Explore more gift ideas</h2><div className="mt-4 flex flex-wrap gap-4 underline">{[["Christmas","/christmas-gift-ideas"],["Birthday","/birthday-gift-ideas"],["Under $25","/gifts-under-25"],["Gift budget planner","/gift-budget-planner"],["For him","/gifts-for-him"],["For her","/gifts-for-her"]].map(([name,url])=><Link key={url} href={url}>{name}</Link>)}</div></section>
 <footer className="flex flex-wrap gap-5 border-t border-orange-200 py-6 text-sm"><Link href="/">Giftly</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
 </div></main>;
}
