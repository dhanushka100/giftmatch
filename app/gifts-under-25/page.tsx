import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const cover = {
  url: "/guides/under-25.webp",
  alt: "Green teacup, a book tied with blue string and a pressed-flower bookmark",
  width: 900, height: 600,
};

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
    images: [cover],
  },
  twitter: { card: "summary_large_image", images: [cover], title: "Best Gifts Under $25 | Giftly" },
};

export default function GiftsUnder25() {
  const gifts = [
    {
      emoji: "🎮",
      title: "Gaming Gifts Under $25",
      description:
        "Pick a mouse mat sized to the recipient’s desk or thumbstick covers for a controller they already own. Check the exact controller model. A platform gift card works when you know the store but aren’t sure about the hardware.",
    },
    {
      emoji: "🎧",
      title: "Tech Gifts Under $25",
      description:
        "A foldable phone stand is useful for video calls. Check that it holds the phone in its case. For a charging cable, confirm both connector ends and how far it needs to reach.",
    },
    {
      emoji: "👨",
      title: "Gifts for Him Under $25",
      description:
        "Choose an everyday upgrade with a clear use, such as a small cable pouch for a commuter. A secondhand book on a favorite subject and a handwritten note are also easy to fit into the budget.",
    },
    {
      emoji: "👩",
      title: "Gifts for Her Under $25",
      description:
        "Start with one useful thing, such as a jewelry dish that fits on a narrow shelf or a notebook with paper she likes. A note adds a personal touch when engraving would take you over budget.",
    },
    {
      emoji: "🎄",
      title: "Christmas Gifts Under $25",
      description:
        "For a gift swap, pair a reusable mug with a cocoa packet. Count wrapping and delivery in the total, and check the food label for dietary restrictions.",
    },
    {
      emoji: "🎂",
      title: "Birthday Gifts Under $25",
      description:
        "Print a favorite photo and pick a simple frame that stands on its own. A basic frame leaves room for the print and a card. Choose a lightweight frame if you need to mail it.",
    },
    {
      emoji: "🎨",
      title: "Creative Gifts Under $25",
      description:
        "Pair a small watercolor pad with colors the recipient is likely to use. Check whether the kit includes a brush. For someone who already paints, replace a material they regularly run out of.",
    },
    {
      emoji: "☕",
      title: "Gifts for Coffee Lovers",
      description:
        "Pick a small bag of coffee suited to their brewer. Find out if they need whole beans or a particular grind. If you don’t know, a small sample pack gives them a few options to try.",
    },
    {
      emoji: "⚡",
      title: "Last-Minute Gifts Under $25",
      description:
        "A digital voucher from a local bakery or bookstore can arrive the same day. Confirm where it can be redeemed and when it will be sent.",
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

      <header className="mx-auto grid max-w-6xl items-center gap-7 px-6 py-8 md:grid-cols-2 md:gap-12 md:py-12">
        <div>
          <p className="mb-4 font-bold text-green-400">
            AFFORDABLE GIFT GUIDE
          </p>

          <h1 className="text-balance text-4xl font-black lg:text-6xl">
            Best Gifts Under $25
          </h1>

          <p className="mt-5 max-w-xl text-lg text-purple-200">
            Discover thoughtful, creative and affordable gifts
            for friends, family and everyone you love.
            Find meaningful presents without overspending.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-green-700 px-8 py-4 font-bold hover:bg-green-600"
          >
            Find Affordable Gifts →
          </Link>
        </div>
        <Image
          src={cover.url}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          unoptimized
          loading="eager"
          fetchPriority="high"
          className="aspect-[3/2] w-full rounded-3xl object-cover"
        />
      </header>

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
          <li>Include shipping costs, estimated tax and wrapping in your budget.</li>
          <li>Choose something useful or meaningful.</li>
          <li>Compare prices before purchasing.</li>
          <li>Add a handwritten message.</li>
        </ul>
        <div className="mt-8 rounded-2xl border border-purple-800 bg-[#1b1228] p-6">
          <h3 className="text-xl font-bold">Which type of gift makes the most sense?</h3>
          <div className="mt-4 space-y-4 leading-7 text-purple-200">
            <p><strong className="text-white">Consumables:</strong> Best when you know a favorite flavor or brand and want to avoid adding clutter. Check dietary restrictions and expiry dates.</p>
            <p><strong className="text-white">Hobby supplies:</strong> Best when you know what tools or materials they already use. Confirm compatibility rather than buying an unfamiliar accessory.</p>
            <p><strong className="text-white">Secondhand finds:</strong> Useful when the recipient appreciates vintage objects or books. Inspect condition, missing parts and return options first.</p>
            <p><strong className="text-white">Experiences or vouchers:</strong> Useful when you cannot deliver a physical gift. Check redemption limits, locations and any extra cost the recipient would need to pay.</p>
          </div>
          <p className="mt-5 text-purple-200">Example: with a $25 cap, $3 for wrapping and $4 for estimated shipping and tax, the gift itself can cost at most $18. Adjust the estimates for your own situation.</p>
          <Link href="/gift-budget-planner" className="mt-4 inline-block font-bold underline">Calculate your actual gift allowance</Link>
        </div>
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
