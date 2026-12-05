import type { Metadata } from "next";
import Link from "next/link";
import { christmasArticles } from "../blog/articles";
import ChristmasFinder from "./ChristmasFinder";

export const metadata: Metadata = {
  title: "Best Christmas Gift Ideas 2026 | Giftly",
  description:
    "Discover thoughtful Christmas gift ideas for 2026. Find gifts for him, her, family and friends, including affordable gifts under $25, $50 and $100.",
  alternates: {
    canonical: "https://www.giftly.site/christmas-gift-ideas",
  },
  openGraph: {
    title: "Best Christmas Gift Ideas 2026 | Giftly",
    description:
      "Find thoughtful Christmas gifts for everyone on your list.",
    url: "https://www.giftly.site/christmas-gift-ideas",
    siteName: "Giftly",
    type: "website",
  },
};

const categories = [
  { emoji: "🧸", title: "Christmas Gifts for Kids", description: "Choose age-appropriate building sets, art supplies, picture books or outdoor games. Check safety labels and avoid small parts for young children." },
  { emoji: "💝", title: "Christmas Gifts for Couples", description: "Try a shared cooking class, a two-player board game, matching mugs or a photo book of shared memories." },
  { emoji: "🎅", title: "Secret Santa Gifts", description: "For a $20 exchange, consider a puzzle, reusable tote, hot chocolate kit or a funny desk accessory. Check the exchange spending limit first." },
  {
    emoji: "👩",
    title: "Christmas Gifts for Her",
    description:
      "Consider scented candles, skincare sets, personalized jewelry, cozy blankets and creative hobby kits.",
  },
  {
    emoji: "👨",
    title: "Christmas Gifts for Him",
    description:
      "Explore wireless headphones, wallets, gaming accessories, grooming kits and practical tech gadgets.",
  },
  {
    emoji: "👨‍👩‍👧‍👦",
    title: "Christmas Gifts for Family",
    description:
      "Bring everyone together with board games, personalized photo albums, baking kits and family activities.",
  },
  {
    emoji: "👥",
    title: "Christmas Gifts for Friends",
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
          <Link href="/" className="text-2xl font-black">
            🎁 Giftly
          </Link>

          <Link
            href="/"
            className="rounded-xl bg-white px-4 py-2 font-bold text-green-900"
          >
            Gift Finder
          </Link>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-green-950 via-green-800 to-red-900 px-6 py-24 text-center text-white">

        <div className="mb-6 text-7xl motion-safe:animate-pulse">🎄🎁</div>

        <p className="mb-4 font-bold text-yellow-300">
          CHRISTMAS GIFT GUIDE 2026
        </p>

        <h1 className="mx-auto max-w-4xl text-4xl font-black md:text-6xl">
          Best Christmas Gift Ideas 2026
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-green-100">
          Discover thoughtful, unique and affordable Christmas
          gifts for family, friends and everyone you love.
          Find inspiration for every interest and budget.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-2xl bg-red-600 px-8 py-4 font-black text-white hover:bg-red-500"
        >
          Find Your Perfect Gift →
        </Link>

      </section>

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

                <h3 className="text-2xl font-black">
                  {category.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {category.description}
                </p>

                <Link
                  href="/"
                  className="mt-6 inline-block font-bold text-green-700 hover:underline"
                >
                  Explore Gift Finder →
                </Link>
              </article>
            ))}

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">

        <h2 className="mb-6 text-3xl font-black">
          How to Choose a Thoughtful Christmas Gift
        </h2>

        <p className="leading-8 text-slate-600">
          Choosing a Christmas gift does not have to be
          difficult. Start by thinking about what the recipient
          enjoys, what they need and what would make their
          everyday life more enjoyable.
        </p>

        <ul className="mt-6 list-disc space-y-4 pl-6 text-slate-700">
          <li>Set a comfortable gift budget.</li>
          <li>Consider their hobbies and interests.</li>
          <li>Choose something practical or meaningful.</li>
          <li>Add a personal message or handwritten card.</li>
          <li>Check delivery dates before ordering.</li>
        </ul>

        <h2 className="mb-5 mt-12 text-3xl font-black">
          Last-Minute Christmas Gift Ideas
        </h2>

        <p className="leading-8 text-slate-600">
          Running out of time? Consider digital gift cards,
          online subscriptions, printable photo gifts,
          homemade treats or tickets to a future event.
          These can be thoughtful alternatives when delivery
          before Christmas is unavailable.
        </p>

        <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6">
          <h3 className="text-xl font-bold">More Christmas gift guides</h3>
          <ul className="mt-3 space-y-2">
            {christmasArticles.map(({ slug, title }) => (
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

        <p className="text-xl font-black">🎁 Giftly</p>

        <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm">

          <Link href="/">Home</Link>
          <Link href="/birthday-gift-ideas">Birthday gifts</Link>
          <Link href="/gifts-under-25">Gifts under $25</Link>

        </div>

        <p className="mt-6 text-sm text-green-200">
          © 2026 Giftly. All rights reserved.
        </p>
<div className="mx-auto max-w-5xl px-6 py-8 text-center">
  <h2 className="mb-5 text-2xl font-bold">
    Explore Our Gift Guides
  </h2>

  <a
    href="/gifts-for-him"
    className="inline-block rounded-xl bg-green-700 px-6 py-4 font-bold text-white hover:bg-green-600"
  >
    🎁 Best Gifts for Him →
  </a>
  <a
  href="/birthday-gift-ideas"
  className="m-2 inline-block rounded-xl bg-purple-700 px-6 py-4 font-bold text-white hover:bg-purple-600"
>
  🎂 Best Birthday Gift Ideas 2026 →
</a>
</div>
      </footer>

    </main>
  );
}
