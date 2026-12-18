import { GuideHero } from "../_components/guide-hero";
import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "../blog/articles";
import ChristmasFinder from "./ChristmasFinder";

const title = "Christmas Gift Ideas 2026 by Recipient and Budget | Giftly";
const description = "Plan Christmas gifts under $25, $50 or $100. Filter by recipient, pick a Secret Santa gift for a coworker or find a last-minute option without shipping.";
const images = [{ url: "/guides/christmas-gifts-that-feel-expensive.webp", alt: "Velvet bow and pine branches on a holiday package", width: 612, height: 408 }];
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/christmas-gift-ideas" },
  openGraph: { title, description, images, url: "/christmas-gift-ideas", siteName: "Giftly", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

const christmasGuides = articles.filter(guide =>
  guide.slug.includes("christmas") ||
  ["white-elephant-gifts-under-25", "secret-santa-gifts-for-coworkers",
    "gifts-for-someone-who-doesnt-want-anything", "easy-gift-wrapping-ideas", "diy-gift-basket-ideas"].includes(guide.slug)
);

const categories = [
  { emoji: "🧸", title: "Christmas Gifts for Kids", href: "/gifts", action: "Browse gifts", description: "Choose age-appropriate building sets, art supplies, picture books or outdoor games. Check safety labels and avoid small parts for young children." },
  { emoji: "💝", title: "Christmas Gifts for Couples", href: "/blog/diy-gift-basket-ideas", action: "Make a movie night basket", description: "Try a shared cooking class, a two-player board game, matching mugs or a photo book of shared memories." },
  { emoji: "🎅", title: "Secret Santa Gifts", href: "/blog/secret-santa-gifts-for-coworkers", action: "Choose an office gift", description: "For a $20 exchange, consider a puzzle, reusable tote, hot chocolate kit or a funny desk accessory. Check the exchange spending limit first." },
  {
    emoji: "👩",
    title: "Christmas Gifts for Her", href: "/gifts-for-her", action: "Browse gifts for her",
    description:
      "Consider scented candles, skincare sets, personalized jewelry, cozy blankets and creative hobby kits.",
  },
  {
    emoji: "👨",
    title: "Christmas Gifts for Him", href: "/gifts-for-him", action: "Browse gifts by hobby",
    description:
      "Explore wireless headphones, wallets, gaming accessories, grooming kits and practical tech gadgets.",
  },
  {
    emoji: "👨‍👩‍👧‍👦",
    title: "Christmas Gifts for Family", href: "/blog/thoughtful-christmas-gifts-under-25", action: "Try a $25 gift plan",
    description:
      "Bring everyone together with board games, personalized photo albums, baking kits and family activities.",
  },
  {
    emoji: "👥",
    title: "Christmas Gifts for Friends", href: "/blog/thoughtful-gifts-for-long-distance-friends", action: "Send a gift to a friend",
    description:
      "Surprise your friends with funny mugs, books, snack boxes, creative accessories and thoughtful keepsakes.",
  },
];

const budgets = [
  {
    title: "Christmas Gifts Under $25",
    description:
      "Cozy socks, mugs, notebooks, chocolates, candles and small personalized gifts.",
  },
  {
    title: "Christmas Gifts Under $50",
    description:
      "Board games, skincare sets, portable speakers and quality everyday accessories.",
  },
  {
    title: "Christmas Gifts Under $100",
    description:
      "Wireless earbuds, premium gift baskets, kitchen gadgets and experience gifts.",
  },
];

const faqs = [
  {
    question: "What are good Christmas gift ideas for 2026?",
    answer:
      "Thoughtful gifts based on the recipient's hobbies, interests and lifestyle are a great choice. Consider practical gadgets, personalized keepsakes, books and experiences.",
  },
  {
    question: "What are affordable Christmas gifts under $25?",
    answer:
      "Candles, mugs, cozy socks, chocolates, notebooks and small hobby accessories can make affordable Christmas gifts.",
  },
  {
    question: "What can I buy someone who has everything?",
    answer:
      "Consider experience gifts, personalized photo albums, handmade items or a donation to a cause they care about.",
  },
  {
    question: "How do I choose the perfect Christmas gift?",
    answer:
      "Start with your budget, consider the recipient's interests and choose something useful or meaningful. Giftly can help you explore personalized recommendations.",
  },
];

export default function ChristmasGiftIdeas() {
  return (
    <main className="min-h-screen bg-[#fffaf5] text-slate-900">

      <nav className="bg-[#123e2d] px-6 py-5 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="font-serif text-3xl">
            Giftly.
          </Link>

          <Link
            href="/"
            className="rounded-xl bg-white px-4 py-2 font-bold text-green-900"
          >
            Gift Finder
          </Link>
        </div>
      </nav>

      <GuideHero
        title="Christmas gift ideas for 2026"
        intro="Set a spending limit for each person, then choose a gift you can get to them in time. Start with the office exchange or find a present you can pick up tonight."
        photo="christmas-gifts-that-feel-expensive"
        alt="Velvet bow and pine branches on a holiday package"
        shortcuts={[["Under $25", "/blog/thoughtful-christmas-gifts-under-25"], ["Secret Santa", "/blog/secret-santa-gifts-for-coworkers"], ["Last minute", "/blog/last-minute-christmas-gifts"]]}
      />

      <ChristmasFinder />

      <section className="mx-auto max-w-6xl px-6 py-16">

        <h2 className="mb-4 text-center text-3xl font-black md:text-4xl">
          Christmas Gifts by Budget
        </h2>

        <p className="mb-10 text-center text-slate-600">
          Find meaningful gifts without overspending.
          Prices vary by retailer.
        </p>

        <div className="grid gap-6 md:grid-cols-3">

          {budgets.map((budget) => (
            <article
              key={budget.title}
              className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm"
            >
              <div className="mb-4 text-4xl">🎁</div>

              <h3 className="text-xl font-black text-green-900">
                {budget.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {budget.description}
              </p>
            </article>
          ))}

        </div>
      </section>

      <section className="bg-green-50 px-6 py-16">

        <div className="mx-auto max-w-6xl">

          <h2 className="mb-10 text-center text-3xl font-black md:text-4xl">
            Christmas Gifts for Everyone
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">

            {categories.map((category) => (
              <article
                key={category.title}
                className="rounded-3xl bg-white p-8 shadow-sm"
              >
                <div className="mb-5 text-5xl">
                  {category.emoji}
                </div>

                <h3 className="font-serif text-3xl">
                  {category.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {category.description}
                </p>

                <Link
                  href={category.href}
                  className="mt-6 inline-block font-bold text-green-700 hover:underline"
                >
                  {category.action} →
                </Link>
              </article>
            ))}

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">

        <h2 className="mb-6 text-3xl font-black">
          A holiday budget for three people
        </h2>
        <p className="leading-8 text-slate-700">
          Say you have $75 for three gifts. Put $15 aside for tax, wrapping and delivery. You could spend $25 on a family game, $20 on a friend’s reading basket and $15 on a coworker’s gift. If shipping costs jump by $6, reduce one gift by $6 or collect it locally.
        </p>
        <Link className="mt-4 inline-block font-bold text-green-800 underline" href="/gift-budget-planner">Plan your own holiday budget</Link>
        <h2 className="mb-5 mt-12 text-3xl font-black">
          Last-minute Christmas gift ideas
        </h2>
        <p className="leading-8 text-slate-700">
          On December 23 or 24, check holiday hours before relying on a pickup. Wait for confirmation that the item is ready. If you’re already at dinner, write a January invitation with two dates you can keep. <Link href="/blog/last-minute-christmas-gifts" className="font-bold underline">Choose a plan for the time you have left.</Link>
        </p>

        <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6">
          <h3 className="text-xl font-bold">More Christmas gift guides</h3>
          <ul className="mt-3 space-y-2">
            {christmasGuides.map(({ slug, title }) => (
              <li key={slug}>
                <Link className="font-semibold text-green-800 underline" href={"/blog/" + slug}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 rounded-2xl border border-green-200 bg-green-50 p-6">
          <h3 className="text-xl font-bold">Shopping in the US or UK?</h3>
          <p className="mt-3 leading-7 text-slate-700">Budget examples are in US dollars. UK shoppers should set a separate pound-sterling budget and check local prices, VAT, postage and Christmas delivery cutoffs. For last-minute orders, consider local pickup or a digital gift with clear redemption terms.</p>
          <a className="mt-4 inline-block font-bold text-green-800 underline" href="https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fwww.giftly.site%2Fchristmas-gift-ideas&description=Christmas%20Gift%20Ideas%202026" target="_blank" rel="noopener noreferrer">Save this guide on Pinterest</a>
        </div>
      </section>

      <section className="bg-white px-6 py-16">

        <div className="mx-auto max-w-4xl">

          <h2 className="mb-10 text-center text-3xl font-black">
            Frequently Asked Questions
          </h2>

          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="mb-4 rounded-2xl border border-slate-200 p-6"
            >
              <summary className="cursor-pointer font-bold">
                {faq.question}
              </summary>

              <p className="mt-4 leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}

        </div>
      </section>

      <section className="bg-red-800 px-6 py-16 text-center text-white">

        <h2 className="text-3xl font-black">
          Ready to Find Your Christmas Gift?
        </h2>

        <p className="mt-4">
          Explore personalized gift ideas with Giftly.
        </p>

        <Link
          href="/"
          className="mt-7 inline-block rounded-xl bg-white px-8 py-4 font-black text-red-800"
        >
          Start Gift Finder →
        </Link>

      </section>

      <footer className="bg-green-950 px-6 py-10 text-center text-white">

        <p className="text-xl font-black">Giftly.</p>

        <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm">

          <Link href="/">Home</Link>
          <Link href="/blog">Giftly Journal</Link>
          <Link href="/gifts-for-him">Gifts for him</Link>
          <Link href="/birthday-gift-ideas">Birthday gifts</Link>
          <Link href="/gifts-under-25">Gifts under $25</Link>

        </div>

        <p className="mt-6 text-sm text-green-200">© 2026 Giftly. All rights reserved.</p>
      </footer>

    </main>
  );
}
