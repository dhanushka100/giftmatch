import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Best Birthday Gift Ideas 2026 | Giftly",
  },
  description:
    "Discover thoughtful and affordable birthday gift ideas for men, women, friends, parents and family. Find personalized gifts for every budget.",
  alternates: {
    canonical: "https://www.giftly.site/birthday-gift-ideas",
  },
  openGraph: {
    title: "Best Birthday Gift Ideas 2026 | Giftly",
    description:
      "Find unique birthday gifts for everyone and every budget.",
    url: "https://www.giftly.site/birthday-gift-ideas",
    siteName: "Giftly",
    type: "website",
  },
};

export default function BirthdayGiftIdeas() {
  const gifts = [
    {
      title: "Birthday Gifts for Him",
      emoji: "👨",
      description:
        "Gaming accessories, wallets, headphones, watches and practical tech gadgets.",
    },
    {
      title: "Birthday Gifts for Her",
      emoji: "👩",
      description:
        "Personalized jewelry, skincare sets, candles, handbags and creative hobby kits.",
    },
    {
      title: "Birthday Gifts for Friends",
      emoji: "🎉",
      description:
        "Funny mugs, books, board games, photo albums and personalized accessories.",
    },
    {
      title: "Birthday Gifts for Parents",
      emoji: "❤️",
      description:
        "Gardening tools, kitchen accessories, family photo frames and meaningful keepsakes.",
    },
    {
      title: "Birthday Gifts Under $25",
      emoji: "🎁",
      description:
        "Affordable notebooks, chocolates, mugs, books and small personalized gifts.",
    },
    {
      title: "Last-Minute Birthday Gifts",
      emoji: "⚡",
      description:
        "Digital gift cards, subscriptions, homemade treats and experience gifts.",
    },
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
        <div className="mb-6 text-7xl">🎂🎁</div>

        <p className="mb-4 font-bold text-purple-400">
          BIRTHDAY GIFT GUIDE 2026
        </p>

        <h1 className="text-4xl font-black md:text-6xl">
          Best Birthday Gift Ideas 2026
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-purple-200">
          Discover thoughtful, unique and affordable birthday
          gifts for everyone you love. Find the perfect
          present for every personality and budget.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-purple-600 px-8 py-4 font-bold hover:bg-purple-500"
        >
          Find Your Perfect Gift →
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-black">
          Birthday Gifts for Everyone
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
                className="mt-5 inline-block font-bold text-purple-400"
              >
                Explore Gift Finder →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-black">
          How to Choose the Perfect Birthday Gift
        </h2>

        <p className="mt-5 leading-8 text-purple-200">
          Start by considering the recipient's hobbies,
          interests and everyday needs. Choose a comfortable
          budget and look for something meaningful that
          matches their personality.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-purple-200">
          <li>Consider their favorite hobbies.</li>
          <li>Choose a realistic budget.</li>
          <li>Look for practical or personalized gifts.</li>
          <li>Add a handwritten birthday message.</li>
          <li>Check delivery dates before ordering.</li>
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-8 text-3xl font-black">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {[
            [
              "What are the best birthday gifts in 2026?",
              "Personalized gifts, useful tech accessories, hobby kits and memorable experiences are thoughtful options.",
            ],
            [
              "What are good birthday gifts under $25?",
              "Books, mugs, chocolates, notebooks and small personalized accessories are affordable choices. Prices vary by retailer.",
            ],
            [
              "What should I buy someone who has everything?",
              "Consider experience gifts, handmade presents, personalized keepsakes or a thoughtful handwritten letter.",
            ],
            [
              "Is Giftly free to use?",
              "You can explore the Giftly gift finder using the Continue as Guest option without creating an account.",
            ],
          ].map(([question, answer]) => (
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
        <h2 className="text-3xl font-black">
          Explore More Gift Ideas
        </h2>

        <Link
          href="/christmas-gift-ideas"
          className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-4 font-bold"
        >
          🎄 Christmas Gift Ideas 2026 →
        </Link>

        <div>
          <Link
            href="/"
            className="mt-5 inline-block rounded-xl bg-purple-600 px-6 py-4 font-bold"
          >
            🎁 Start Gift Finder →
          </Link>
        </div>
      </section>

      <footer className="border-t border-purple-900 px-6 py-10 text-center text-purple-300">
        <p className="mb-4 font-bold">🎁 Giftly</p>

        <div className="flex justify-center gap-5">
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
