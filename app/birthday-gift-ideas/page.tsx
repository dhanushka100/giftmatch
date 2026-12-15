import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "../blog/articles";

export const metadata: Metadata = {
  title: {
    absolute: "Thoughtful Birthday Gift Ideas | Giftly",
  },
  description:
    "Discover thoughtful and affordable birthday gift ideas for men, women, friends, parents and family. Find personalized gifts for every budget.",
  alternates: {
    canonical: "https://www.giftly.site/birthday-gift-ideas",
  },
  openGraph: {
    title: "Thoughtful Birthday Gift Ideas | Giftly",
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
        "Start with something he does each week. A compact phone stand can help with work calls, or a gift card can suit his gaming platform. For device accessories, check the model before ordering.",
    },
    {
      title: "Birthday Gifts for Her",
      emoji: "👩",
      description:
        "If she’s mentioned wanting to learn a craft, choose a starter kit with everything needed for one project. For a keepsake, print a photo from an experience you shared and write a note about that day.",
    },
    {
      title: "Birthday Gifts for Friends",
      emoji: "🎉",
      description:
        "Choose something to share, such as a short board game for your next gathering or a voucher to a café you both like. Match the game to the usual group size and the time you’ll have together.",
    },
    {
      title: "Birthday Gifts for Parents",
      emoji: "❤️",
      description:
        "Think of a small project you can finish for them. Print and frame a family photo, put together a windowsill planter or arrange a visit. Check whether they have space to store or use a physical gift.",
    },
    {
      title: "Birthday Gifts Under $25",
      emoji: "🎁",
      description:
        "Pair a book from a secondhand shop with a bookmark and a note about why you picked it. For a mailed gift, reserve part of the budget for postage and packaging.",
    },
    {
      title: "Last-Minute Birthday Gifts",
      emoji: "⚡",
      description:
        "Try a local pickup or a digital voucher for a place close to the recipient. Check opening hours and the redemption terms before paying, and include a concrete idea for how they can use it.",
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
          BIRTHDAY GIFT GUIDE
        </p>

        <h1 className="text-4xl font-black md:text-6xl">
          Thoughtful Birthday Gift Ideas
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
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6 text-3xl font-black">Birthday Gift Guides by Interest and Budget</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {articles.filter(article => article.category === "Birthday gifts").map(article => (
            <article key={article.slug} className="rounded-xl border border-purple-900 bg-[#1b1228] p-5">
              <h3 className="text-xl font-bold"><Link className="underline" href={"/blog/" + article.slug}>{article.title}</Link></h3>
              <p className="mt-3 text-purple-200">{article.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-5 text-purple-200 underline">
          <Link href="/gifts-under-25">Gifts under $25</Link><Link href="/gifts-for-him">Gifts for him</Link><Link href="/gifts-for-her">Gifts for her</Link><Link href="/gift-budget-planner">Gift budget planner</Link><Link href="/birthday-reminder">Birthday reminder</Link>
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
              "What are thoughtful birthday gifts?",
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
          <Link href="/blog">Giftly Journal</Link>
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
