import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/pinterest-guides";
export const metadata: Metadata = {
 title: "Thoughtful Gift Guides & Ideas | Giftly",
 description: "Explore practical gift guides for Christmas, Secret Santa, Mom, DIY baskets and people who have everything.",
 alternates: { canonical: "/guides" },
 openGraph: { title: "Thoughtful Gift Guides | Giftly", description: "Find a thoughtful gift for any occasion.", url: "/guides", type: "website" }
};
export default function Guides() {
 return <main className="min-h-screen bg-[#fffaf5] text-slate-900">
 <header className="mx-auto max-w-5xl px-6 py-6"><Link href="/" className="text-2xl font-black">Giftly</Link></header>
 <section className="mx-auto max-w-5xl px-6 py-12"><p className="font-bold uppercase tracking-widest text-rose-700">The gift edit</p><h1 className="mt-3 text-4xl font-black md:text-6xl">Thoughtful gifts, made simple.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Find practical ideas for real people and everyday budgets. No account required.</p>
 <div className="mt-10 grid gap-6 sm:grid-cols-2">{guides.map(g=><Link key={g.slug} href={`/guides/${g.slug}`} className="overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-sm hover:shadow-md"><div className="flex h-32 items-center justify-center px-5 text-center text-2xl font-bold text-white" style={{background:g.color}}>{g.label}</div><div className="p-6"><h2 className="text-xl font-bold">{g.title}</h2><p className="mt-3 text-slate-600">{g.description}</p><span className="mt-4 inline-block font-bold text-rose-700">Read guide →</span></div></Link>)}</div>
 <div className="mt-10 flex flex-wrap gap-5 text-rose-800 underline"><Link href="/christmas-gift-ideas">Christmas gifts</Link><Link href="/birthday-gift-ideas">Birthday gifts</Link><Link href="/gifts-under-25">Gifts under $25</Link></div></section>
 <footer className="border-t border-rose-100 p-6 text-center text-sm"><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></footer></main>;
}
