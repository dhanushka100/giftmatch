import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Best Gifts for Him 2026 | Giftly",
  },
  description:
    "Discover thoughtful and affordable gifts for men, boyfriends, husbands, dads and friends. Explore tech, gaming, personalized gifts and more.",
  alternates: {
    canonical: "https://www.giftly.site/gifts-for-him",
  },
  openGraph: {
    title: "Best Gifts for Him 2026 | Giftly",
    description:
      "Discover thoughtful gift ideas for men for every occasion and budget.",
    url: "https://www.giftly.site/gifts-for-him",
    siteName: "Giftly",
    type: "website",
  },
};

export default function GiftsForHim() {
  const gifts = [
    {
      emoji: "🎮",
      title: "Gaming Gifts",
      description:
        "For someone who games on a console, a gift card for their existing platform is easy to use. For a PC player, a larger mouse mat can be more useful than a new mouse. Check desk width and platform compatibility first.",
    },
    {
      emoji: "🎧",
      title: "Tech Gifts",
      description:
        "A commuter might use a compact power bank, while someone at a shared desk may get more use from a charging stand. Match the charging connector and check whether the device needs a cable or power adapter that is sold separately.",
    },
    {
      emoji: "❤️",
      title: "Gifts for Boyfriends",
      description:
        "Build a small photo album around one trip or memorable day and caption the photos with details you both remember. If you choose tickets instead, check travel time and whether the date can be moved.",
    },
    {
      emoji: "⌚",
      title: "Gifts for Husbands",
      description:
        "Replace something he uses every day, such as a wallet with a broken clasp, using the old item as a guide for size and features. For a hobby tool, check his kit first so the gift fills a gap.",
    },
    {
      emoji: "👨",
      title: "Gifts for Dads",
      description:
        "For a gardener, choose a tool sized for the plants he tends and a handle he can grip comfortably. For a coffee drinker, a small bag of beans suited to his brewer is useful even if he already has a favorite mug.",
    },
    {
      emoji: "🏋️",
      title: "Fitness Gifts",
      description:
        "Start with his routine. A bottle that fits his bike cage helps on rides, while a washable gym bag makes more sense for indoor training. For resistance bands, look for a familiar resistance range and clear instructions.",
    },
    {
      emoji: "🎁",
      title: "Gifts for Him Under $25",
      description:
        "Pair a small item with a reason you picked it. A used copy of a book by a favorite author and a bookmark can fit the budget. Allow room for delivery before choosing personalization.",
    },
    {
      emoji: "💎",
      title: "Luxury Gifts for Him",
      description:
        "Spend extra only on a feature he’ll use, such as replaceable headphone ear cushions or an adjustable watch strap. For a premium experience, read the booking restrictions and exchange terms before paying.",
    },
    {
      emoji: "⚡",
      title: "Last-Minute Gifts for Him",
      description:
        "Choose a digital gift card for a shop he already uses or offer to pay for a meal you can book together. Check the country and currency on a digital card, then send it with a note about what he could use it for.",
    },
  ];

  const faqs = [
    [
      "What are the best gifts for men in 2026?",
      "Tech accessories, personalized keepsakes, hobby-related gifts and memorable experiences are thoughtful options.",
    ],
    [
      "What are good gifts for him under $25?",
      "Consider books, mugs, keychains, gaming accessories and practical everyday items. Prices vary by retailer.",
    ],
    [
      "What should I buy my boyfriend?",
      "Choose something related to his interests, such as gaming accessories, personalized gifts or a shared experience.",
    ],
    [
      "What can I buy a man who has everything?",
      "Consider experience gifts, handmade presents, subscriptions or meaningful personalized keepsakes.",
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
        <div className="mb-6 text-7xl">👨🎁</div>

        <p className="mb-4 font-bold text-purple-400">
          GIFT GUIDE FOR MEN 2026
        </p>

        <h1 className="text-4xl font-black md:text-6xl">
          Best Gifts for Him 2026
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-purple-200">
          Discover thoughtful, unique and affordable gifts
          for boyfriends, husbands, dads and friends.
          Find inspiration for every personality and budget.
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
          Gift Ideas for Every Type of Man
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

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-black">
          How to Choose the Perfect Gift for Him
        </h2>

        <p className="mt-5 leading-8 text-purple-200">
          The best gift is one that matches his interests,
          personality and everyday needs. Think about what
          he enjoys and choose something meaningful within
          your budget.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-purple-200">
          <li>Consider his hobbies and interests.</li>
          <li>Set a comfortable budget.</li>
          <li>Choose something practical or meaningful.</li>
          <li>Consider personalized gifts.</li>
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
