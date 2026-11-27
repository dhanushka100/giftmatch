import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Best Gifts for Her 2026 | Giftly",
  },
  description:
    "Discover thoughtful and affordable gifts for women, girlfriends, wives, moms and friends. Explore personalized gifts, beauty, fashion and more.",
  alternates: {
    canonical: "https://www.giftly.site/gifts-for-her",
  },
  openGraph: {
    title: "Best Gifts for Her 2026 | Giftly",
    description:
      "Discover thoughtful gift ideas for her for every occasion and budget.",
    url: "https://www.giftly.site/gifts-for-her",
    siteName: "Giftly",
    type: "website",
  },
};

export default function GiftsForHer() {
  const gifts = [
    {
      emoji: "💄",
      title: "Beauty and Skincare Gifts",
      description:
        "Skincare sets, makeup accessories, beauty organizers and spa gift baskets.",
    },
    {
      emoji: "💎",
      title: "Jewelry Gifts",
      description:
        "Personalized necklaces, bracelets, earrings and meaningful keepsakes.",
    },
    {
      emoji: "❤️",
      title: "Gifts for Girlfriends",
      description:
        "Personalized photo albums, flowers, handwritten letters and shared experiences.",
    },
    {
      emoji: "🌹",
      title: "Gifts for Wives",
      description:
        "Elegant accessories, relaxing spa experiences, personalized gifts and romantic surprises.",
    },
    {
      emoji: "👩",
      title: "Gifts for Moms",
      description:
        "Family photo frames, gardening accessories, cozy blankets and cooking tools.",
    },
    {
      emoji: "👜",
      title: "Fashion Gifts",
      description:
        "Handbags, scarves, sunglasses and stylish everyday accessories.",
    },
    {
      emoji: "🎁",
      title: "Gifts for Her Under $25",
      description:
        "Candles, notebooks, mugs, chocolates and affordable personalized accessories.",
    },
    {
      emoji: "🎧",
      title: "Tech Gifts for Her",
      description:
        "Wireless earbuds, portable chargers, phone accessories and reading lights.",
    },
    {
      emoji: "⚡",
      title: "Last-Minute Gifts for Her",
      description:
        "Digital gift cards, online subscriptions, flowers and experience gifts.",
    },
  ];

  const faqs = [
    [
      "What are the best gifts for women in 2026?",
      "Personalized jewelry, hobby kits, useful accessories and memorable experiences are thoughtful options.",
    ],
    [
      "What are good gifts for her under $25?",
      "Candles, books, chocolates, mugs and small personalized gifts are affordable options. Prices vary by retailer.",
    ],
    [
      "What should I buy my girlfriend?",
      "Choose something that reflects her interests, personality or meaningful memories you share.",
    ],
    [
      "What can I buy a woman who has everything?",
      "Consider experience gifts, handmade presents, creative classes or personalized keepsakes.",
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
        <div className="mb-6 text-7xl">👩🎁</div>

        <p className="mb-4 font-bold text-pink-400">
          GIFT GUIDE FOR WOMEN 2026
        </p>

        <h1 className="text-4xl font-black md:text-6xl">
          Best Gifts for Her 2026
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-purple-200">
          Discover thoughtful, unique and affordable gifts
          for girlfriends, wives, moms and friends.
          Find inspiration for every personality and budget.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-pink-600 px-8 py-4 font-bold hover:bg-pink-500"
        >
          Find Your Perfect Gift →
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-black">
          Gift Ideas for Every Type of Woman
        </h2>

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
                className="mt-5 inline-block font-bold text-pink-400"
              >
                Explore Gift Finder →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-black">
          How to Choose the Perfect Gift for Her
        </h2>

        <p className="mt-5 leading-8 text-purple-200">
          A thoughtful gift reflects her personality,
          interests and everyday needs. Consider what
          she enjoys and choose something meaningful
          within your budget.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-purple-200">
          <li>Consider her hobbies and interests.</li>
          <li>Choose a comfortable budget.</li>
          <li>Look for meaningful or practical gifts.</li>
          <li>Add a personal message or handwritten card.</li>
          <li>Check delivery dates before ordering.</li>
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

        <div>
          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-pink-600 px-8 py-4 font-bold"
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
