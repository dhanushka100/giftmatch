import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Best Gifts Under $25 – Affordable Gift Ideas | Giftly",
  },
  description:
    "Discover thoughtful gifts under $25 for men, women, friends and family. Explore affordable birthday, Christmas, gaming and tech gift ideas.",
  alternates: {
    canonical: "https://www.giftly.site/gifts-under-25",
  },
  openGraph: {
    title: "Best Gifts Under $25 | Giftly",
    description:
      "Find thoughtful and affordable gifts for every occasion.",
    url: "https://www.giftly.site/gifts-under-25",
    siteName: "Giftly",
    type: "website",
  },
};

export default function GiftsUnder25() {
  const gifts = [
    {
      emoji: "🎮",
      title: "Gaming Gifts Under $25",
      description:
        "Mouse pads, controller grips, gaming posters and small gaming accessories.",
    },
    {
      emoji: "🎧",
      title: "Tech Gifts Under $25",
      description:
        "Phone stands, charging cables, cable organizers and screen cleaning kits.",
    },
    {
      emoji: "👨",
      title: "Gifts for Him Under $25",
      description:
        "Keychains, coffee mugs, socks, notebooks and practical everyday accessories.",
    },
    {
      emoji: "👩",
      title: "Gifts for Her Under $25",
      description:
        "Scented candles, jewelry organizers, chocolates and creative accessories.",
    },
    {
      emoji: "🎄",
      title: "Christmas Gifts Under $25",
      description:
        "Christmas ornaments, cozy socks, festive mugs and small Secret Santa gifts.",
    },
    {
      emoji: "🎂",
      title: "Birthday Gifts Under $25",
      description:
        "Books, photo frames, personalized cards and small hobby kits.",
    },
    {
      emoji: "🎨",
      title: "Creative Gifts Under $25",
      description:
        "Sketchbooks, watercolor sets, craft supplies and DIY projects.",
    },
    {
      emoji: "☕",
      title: "Gifts for Coffee Lovers",
      description:
        "Coffee mugs, reusable cups, coffee samples and drink accessories.",
    },
    {
      emoji: "⚡",
      title: "Last-Minute Gifts Under $25",
      description:
        "Digital gift cards, homemade treats and small subscription gifts.",
    },
  ];

  const faqs = [
    [
      "What are the best gifts under $25?",
      "Books, mugs, candles, hobby supplies and practical accessories are thoughtful affordable options.",
    ],
    [
      "Can I buy a meaningful gift for less than $25?",
      "Yes. Choose something that matches the recipient's interests and add a personal message.",
    ],
    [
      "What are good Secret Santa gifts under $25?",
      "Funny mugs, cozy socks, desk accessories, chocolates and small games are popular ideas.",
    ],
    [
      "Are these gifts guaranteed to cost less than $25?",
      "No. Prices vary by retailer, location, shipping costs and availability. Check the current price before purchasing.",
    ],
  ];

  return (
    <main className="min-h-screen bg-[#100b18] text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-black">
          🎁 Giftly
        </Link>

        <Link href="/" className="text-purple-300">
          Gift Finder
        </Link>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <div className="mb-6 text-7xl">🎁💵</div>

        <p className="mb-4 font-bold text-green-400">
          AFFORDABLE GIFT GUIDE
        </p>

        <h1 className="text-4xl font-black md:text-6xl">
          Best Gifts Under $25
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-purple-200">
          Discover thoughtful, creative and affordable gifts
          for friends, family and everyone you love.
          Find meaningful presents without overspending.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-green-700 px-8 py-4 font-bold hover:bg-green-600"
        >
          Find Affordable Gifts →
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-4 text-center text-3xl font-black">
          Affordable Gift Ideas for Everyone
        </h2>

        <p className="mb-8 text-center text-purple-200">
          Explore gift ideas within a $25 USD budget.
          Actual prices vary by retailer.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gifts.map((gift) => (
            <article
              key={gift.title}
              className="rounded-2xl border border-purple-900 bg-[#1b1228] p-6"
            >
              <div className="mb-4 text-4xl">
                {gift.emoji}
              </div>

              <h3 className="text-xl font-bold">
                {gift.title}
              </h3>

              <p className="mt-3 leading-7 text-purple-200">
                {gift.description}
              </p>

              <Link
                href="/"
                className="mt-5 inline-block font-bold text-green-400"
              >
                Explore Gift Finder →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-black">
          How to Choose a Great Gift on a Small Budget
        </h2>

        <p className="mt-5 leading-8 text-purple-200">
          A meaningful gift does not need to be expensive.
          Focus on the recipient's hobbies, personality
          and everyday needs rather than the price.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-purple-200">
          <li>Set a maximum budget of $25.</li>
          <li>Include shipping costs in your budget.</li>
          <li>Choose something useful or meaningful.</li>
          <li>Compare prices before purchasing.</li>
          <li>Add a handwritten message.</li>
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-8 text-3xl font-black">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map(([question, answer]) => (
            <details
              key={question}
              className="rounded-xl border border-purple-900 bg-[#1b1228] p-5"
            >
              <summary className="cursor-pointer font-bold">
                {question}
              </summary>

              <p className="mt-4 text-purple-200">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 text-center">
        <h2 className="mb-6 text-3xl font-black">
          Explore More Gift Guides
        </h2>

        <Link
          href="/christmas-gift-ideas"
          className="m-2 inline-block rounded-xl bg-green-700 px-6 py-4 font-bold"
        >
          🎄 Christmas Gift Ideas →
        </Link>

        <Link
          href="/birthday-gift-ideas"
          className="m-2 inline-block rounded-xl bg-purple-700 px-6 py-4 font-bold"
        >
          🎂 Birthday Gift Ideas →
        </Link>

        <Link
          href="/gifts-for-him"
          className="m-2 inline-block rounded-xl bg-blue-700 px-6 py-4 font-bold"
        >
          👨 Gifts for Him →
        </Link>

        <Link
          href="/gifts-for-her"
          className="m-2 inline-block rounded-xl bg-pink-700 px-6 py-4 font-bold"
        >
          👩 Gifts for Her →
        </Link>

        <div>
          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-purple-600 px-8 py-4 font-bold"
          >
            🎁 Start Gift Finder →
          </Link>
        </div>
      </section>

      <footer className="border-t border-purple-900 px-6 py-10 text-center text-purple-300">
        <p className="mb-4 font-bold">🎁 Giftly</p>

        <div className="flex flex-wrap justify-center gap-5">
          <Link href="/">Home</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </div>

        <p className="mt-6 text-sm">
          © 2026 Giftly. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
