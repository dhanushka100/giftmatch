import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "./articles";
import { JournalGrid } from "./journal-grid";

const title = "Gift Guides by Occasion, Interest and Budget | Giftly Journal";
const description = "Find birthday gifts, New Year’s host gifts, Valentine’s plans, Christmas ideas and DIY projects. Search by recipient or hobby, compare sample budgets and learn how to wrap a gift.";
const cover = "/guides/journal.webp";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", type: "website", images: [cover] },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

const shortcuts = [
  ["Birthday gifts", "/birthday-gift-ideas"],
  ["Housewarming under $50", "/housewarming-gifts-under-50"],
  ["Christmas", "/christmas-gift-ideas"],
  ["New Year’s host gifts under $25", "/blog/new-years-host-gifts-under-25"],
  ["Valentine’s gifts under $50", "/blog/valentines-day-gifts-under-50"],
  ["Under $25", "/gifts-under-25"],
  ["For him", "/gifts-for-him"],
  ["For her", "/gifts-for-her"],
  ["Budget planner", "/gift-budget-planner"],
];
const highlights = ["new-years-host-gifts-under-25", "valentines-day-gifts-under-50", "last-minute-valentines-day-gifts", "birthday-gifts-under-25", "last-minute-birthday-gifts"];

export default function Blog() {
  const priority = (slug: string) => highlights.includes(slug) ? highlights.indexOf(slug) : highlights.length;
  const ordered = [...articles].sort((a, b) => priority(a.slug) - priority(b.slug));
  const collection = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: title,
    url: "https://www.giftly.site/blog", description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ordered.map((guide, index) => ({
        "@type": "ListItem", position: index + 1, name: guide.title,
        url: "https://www.giftly.site/blog/" + guide.slug,
      })),
    },
  };
  return (
    <main className="min-h-screen bg-[#fcf8f2] text-[#292d28]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
        <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-4 py-6 text-[#224b40]">
          <Link href="/" className="font-serif text-3xl">Giftly.</Link>
          <Link href="/gifts" className="ml-auto text-sm font-bold underline underline-offset-4">Browse gifts</Link>
          <Link href="/" className="rounded-full bg-[#224b40] px-4 py-3 text-sm font-semibold text-white">Gift Finder</Link>
        </nav>
        <header className="grid overflow-hidden rounded-3xl bg-[#e8eee4] md:grid-cols-2">
          <div className="self-center p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#8c4053]">The Giftly Journal</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-balance text-[#224b40] lg:text-6xl">Gift ideas for the people you know best</h1>
            <p className="my-5 max-w-md leading-7">Start with a hobby, a spending limit or the time you have left. Find something to buy, make or do together.</p>
            <a href="#guides" className="inline-block font-semibold text-[#224b40] underline underline-offset-4">Browse all {articles.length} guides ↓</a>
          </div>
          <Image src={cover} alt="A green box tied with peach ribbon on a wrapping table" width={612} height={408} unoptimized
            fetchPriority="high" loading="eager" className="h-44 w-full object-cover sm:h-60 md:h-full" />
        </header>
        <nav aria-label="Explore gift ideas" className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 border-b border-[#dedbd2] pb-6 text-sm font-semibold text-[#224b40] underline underline-offset-4">
          {shortcuts.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
        </nav>
        <section id="guides" aria-label="Gift guide library" className="mt-9 scroll-mt-5">
          <JournalGrid articles={ordered.map(({slug, category, title, description, coverAlt}) => ({slug, category, title, description, coverAlt}))} />
        </section>
        <footer className="mt-10 flex flex-wrap gap-5 border-t border-[#dedbd2] pt-6 text-sm underline">
          <Link href="/">Giftly</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
        </footer>
      </div>
    </main>
  );
}
