import type { Metadata } from "next";
import Link from "next/link";
import HousewarmingFinder from "./finder";
import { ideas } from "./ideas";

const title = "12 Thoughtful Housewarming Gifts Under $50 | Giftly";
const description = "Find practical housewarming gift ideas for apartments and first homes. Filter 12 thoughtful ideas by a $15, $25, $35 or $50 budget and build a free shortlist.";
const path = "/housewarming-gifts-under-50";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", siteName: "Giftly" },
  twitter: { card: "summary", title, description },
};

export default function HousewarmingGifts() {
  const schema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.giftly.site/" },
      { "@type": "ListItem", position: 2, name: "Housewarming gifts under $50", item: "https://www.giftly.site" + path },
    ],
  };
  return (
    <main className="min-h-screen bg-[#fcf8f2] text-[#292d28]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-6xl space-y-10 px-5 py-6 sm:px-8">
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-5 border-b border-[#dedbd2] pb-5 text-[#224b40]">
          <Link href="/" className="mr-auto font-serif text-3xl">Giftly.</Link>
          <Link href="/blog" className="font-semibold underline">Gift guides</Link>
          <Link href="/gifts" className="font-semibold underline">Browse gifts</Link>
        </nav>
        <header className="rounded-3xl bg-[#e8eee4] p-7 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#8c4053]">New home, thoughtful gifts</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight text-[#224b40] sm:text-6xl">{ideas.length} thoughtful housewarming gifts under $50</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8">The most useful gift for a new home often solves a small problem: a first meal, a place for keys or a little help settling in. Explore ideas for renters and first-time homeowners, then make a shortlist that fits your budget.</p>
          <a href="#finder" className="mt-6 inline-block rounded-full bg-[#224b40] px-6 py-3 font-bold text-white">Find a housewarming gift</a>
          <p className="mt-4 text-sm text-stone-700">Free to use · No login · USD budget examples</p>
        </header>
        <HousewarmingFinder />
        <section className="max-w-3xl space-y-4">
          <h2 className="font-serif text-3xl text-[#224b40]">How to choose a housewarming gift</h2>
          <p className="leading-7">For renters, favor compact, removable or consumable gifts. For first-time homeowners, practical tools or an offer to help may be more welcome than another decorative object. Ask about storage, pets, allergies and what they already have.</p>
          <p className="leading-7">If $50 is your total spending limit, reserve money for sales tax, wrapping and delivery before choosing an idea. A $40 gift with $10 reserved for extras is one simple starting point. Check actual local prices before you buy.</p>
          <Link href="/gift-budget-planner" className="inline-block font-bold text-[#224b40] underline">Calculate your actual gift budget</Link>
        </section>
        <section className="max-w-3xl space-y-4">
          <h2 className="font-serif text-3xl text-[#224b40]">Frequently asked questions</h2>
          {[
            ["Is $25 enough for a housewarming gift?", "Yes. A small pantry kit, a compact tray or a thoughtful note with a favorite snack can be useful. Choose within your own budget rather than feeling pressured to spend more."],
            ["What should I bring to a housewarming party?", "Ask the host if they need anything. A small consumable gift or gift card is often easier to handle than a bulky item when guests are arriving."],
            ["What if they already have everything?", "Offer a specific meal, an errand or a flexible gift card. Confirm their preferences and schedule instead of assuming what they need."],
          ].map(([q, a]) => <details key={q} className="rounded-xl border border-[#dedbd2] bg-white p-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-7">{a}</p></details>)}
        </section>
        <section className="rounded-2xl bg-white p-6">
          <h2 className="font-serif text-2xl text-[#224b40]">More ways to find a gift</h2>
          <div className="mt-4 flex flex-wrap gap-5 font-semibold text-[#224b40] underline">
            <Link href="/gifts-under-25">Gifts under $25</Link><Link href="/gifts">Browse curated gifts</Link><Link href="/blog/diy-gift-basket-ideas">DIY gift baskets</Link><Link href="/birthday-gift-ideas">Birthday gifts</Link>
          </div>
          <p className="mt-4 text-sm text-stone-600">Ideas are editorial suggestions, not hands-on product tests. Some retailer links elsewhere on Giftly may earn a commission.</p>
        </section>
        <footer className="flex flex-wrap gap-5 border-t border-[#dedbd2] py-5 text-sm underline"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
      </div>
    </main>
  );
}
