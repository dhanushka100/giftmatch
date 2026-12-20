import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const cover = {
  url: "/guides/for-her.webp",
  alt: "Pearl pendant in a velvet box beside pink and peach roses",
  width: 900, height: 600,
};

export const metadata: Metadata = {
  title: {
    absolute: "Thoughtful Gifts for Her | Giftly",
  },
  description:
    "Discover thoughtful and affordable gifts for women, girlfriends, wives, moms and friends. Explore personalized gifts, beauty, fashion and more.",
  alternates: {
    canonical: "https://www.giftly.site/gifts-for-her",
  },
  openGraph: {
    title: "Thoughtful Gifts for Her | Giftly",
    description:
      "Discover thoughtful gift ideas for her for every occasion and budget.",
    url: "https://www.giftly.site/gifts-for-her",
    siteName: "Giftly",
    type: "website",
    images: [cover],
  },
  twitter: { card: "summary_large_image", images: [cover], title: "Thoughtful Gifts for Her | Giftly" },
};

export default function GiftsForHer() {
  const gifts = [
    {
      emoji: "💄",
      title: "Beauty and Skincare Gifts",
      description:
        "For someone with a regular skincare routine, pick a travel size of a product she already uses or a washable pouch for her existing kit. If you’re unsure about fragrance or shades, a compact organizer is easier to match.",
    },
    {
      emoji: "💎",
      title: "Jewelry Gifts",
      description:
        "Look at the metal color and length she wears most. An adjustable chain is easier to size than a ring. Check the metal composition and the return rules before engraving anything.",
    },
    {
      emoji: "❤️",
      title: "Gifts for Girlfriends",
      description:
        "Use a photo and a handwritten note to tell the story of a moment you shared. For an outing, choose a place you’ve both talked about and suggest two dates so she can pick one.",
    },
    {
      emoji: "🌹",
      title: "Gifts for Wives",
      description:
        "Give time for an interest she already enjoys. A craft workshop or an afternoon at a museum can work well. Check travel time and whether tickets or supplies are included.",
    },
    {
      emoji: "👩",
      title: "Gifts for Moms",
      description:
        "For someone who asks for family photos, print one in a frame she can display right away. For a gardening hobby, choose something suited to the space she has, such as small plant labels for balcony pots.",
    },
    {
      emoji: "👜",
      title: "Fashion Gifts",
      description:
        "Choose colors and materials she already wears. A scarf is often easier to fit than clothing. For a bag, check the strap length and whether it fits her everyday essentials.",
    },
    {
      emoji: "🎁",
      title: "Gifts for Her Under $25",
      description:
        "Match one small thing to a habit, such as a notebook in the paper style she likes or a small dish for jewelry by the sink. Leave room in the budget for delivery and wrapping.",
    },
    {
      emoji: "🎧",
      title: "Tech Gifts for Her",
      description:
        "A clip-on reading light can help someone who reads in bed, while a small power bank suits a commuter. Confirm its charging connector and whether it comes with the cable she needs.",
    },
    {
      emoji: "⚡",
      title: "Last-Minute Gifts for Her",
      description:
        "Choose flowers with local pickup or a digital voucher for a shop she uses. Check the delivery time, expiry and location restrictions, then send it with a note about what you’d pick there.",
    },
  ];

  const faqs = [
    [
      "What are thoughtful gifts for women?",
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

      <header className="mx-auto grid max-w-6xl items-center gap-7 px-6 py-8 md:grid-cols-2 md:gap-12 md:py-12">
        <div>
          <p className="mb-4 font-bold text-pink-400">
            GIFT GUIDE FOR WOMEN
          </p>

          <h1 className="text-balance text-4xl font-black lg:text-6xl">
            Thoughtful Gifts for Her
          </h1>

          <p className="mt-5 max-w-xl text-lg text-purple-200">
            Discover thoughtful, unique and affordable gifts
            for girlfriends, wives, moms and friends.
            Find inspiration for every personality and budget.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-pink-600 px-8 py-4 font-bold hover:bg-pink-500"
          >
            Find Your Perfect Gift →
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
