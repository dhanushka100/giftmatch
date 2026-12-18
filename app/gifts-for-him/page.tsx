import { GuideHero } from "../_components/guide-hero";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Gifts for Him by Hobby and Budget, Including Under $25 | Giftly";
const description = "Choose a gift for your dad, boyfriend, husband or friend. Compare practical ideas for gamers, coffee drinkers and travelers, with options under $25.";
const images = [{ url: "/guides/for-him.webp", alt: "Camera, travel mug and field notebook laid out for a day trip", width: 612, height: 408 }];
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/gifts-for-him" },
  openGraph: { title, description, images, url: "/gifts-for-him", siteName: "Giftly", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function GiftsForHim() {
  const gifts = [
    {
      emoji: "🎮",
      title: "Gaming Gifts",
      href: "/blog/birthday-gifts-for-gamers",
      action: "Check his gaming setup",
      description:
        "For someone who games on a console, a gift card for their existing platform is easy to use. For a PC player, a larger mouse mat can be more useful than a new mouse. Check desk width and platform compatibility first.",
    },
    {
      emoji: "🎧",
      title: "Tech Gifts",
      href: "/gifts",
      action: "Browse gift ideas",
      description:
        "A commuter might use a compact power bank, while someone at a shared desk may get more use from a charging stand. Match the charging connector and check whether the device needs a cable or power adapter that is sold separately.",
    },
    {
      emoji: "❤️",
      title: "Gifts for Boyfriends",
      href: "/blog/birthday-gifts-for-boyfriend",
      action: "Plan his birthday",
      description:
        "Build a small photo album around one trip or memorable day and caption the photos with details you both remember. If you choose tickets instead, check travel time and whether the date can be moved.",
    },
    {
      emoji: "⌚",
      title: "Gifts for Husbands",
      href: "/blog/valentines-day-gifts-under-50",
      action: "Plan a date under $50",
      description:
        "Replace something he uses every day, such as a wallet with a broken clasp, using the old item as a guide for size and features. For a hobby tool, check his kit first so the gift fills a gap.",
    },
    {
      emoji: "👨",
      title: "Gifts for Dads",
      href: "/blog/birthday-gifts-for-dad-who-wants-nothing",
      action: "When Dad says he needs nothing",
      description:
        "For a gardener, choose a tool sized for the plants he tends and a handle he can grip comfortably. For a coffee drinker, a small bag of beans suited to his brewer is useful even if he already has a favorite mug.",
    },
    {
      emoji: "🏋️",
      title: "Fitness Gifts",
      href: "/gift-budget-planner",
      action: "Plan your spending",
      description:
        "Start with his routine. A bottle that fits his bike cage helps on rides, while a washable gym bag makes more sense for indoor training. For resistance bands, look for a familiar resistance range and clear instructions.",
    },
    {
      emoji: "🎁",
      title: "Gifts for Him Under $25",
      href: "/blog/birthday-gifts-for-book-lovers",
      action: "Choose a gift for a reader",
      description:
        "Pair a small item with a reason you picked it. A used copy of a book by a favorite author and a bookmark can fit the budget. Allow room for delivery before choosing personalization.",
    },
    {
      emoji: "💎",
      title: "Luxury Gifts for Him",
      href: "/blog/gifts-for-someone-who-doesnt-want-anything",
      action: "If he prefers fewer things",
      description:
        "Spend extra only on a feature he’ll use, such as replaceable headphone ear cushions or an adjustable watch strap. For a premium experience, read the booking restrictions and exchange terms before paying.",
    },
    {
      emoji: "⚡",
      title: "Last-Minute Gifts for Him",
      href: "/blog/same-day-birthday-gifts",
      action: "Check same-day options",
      description:
        "Choose a digital gift card for a shop he already uses or offer to pay for a meal you can book together. Check the country and currency on a digital card, then send it with a note about what he could use it for.",
    },
  ];

  const faqs = [
    [
      "What are thoughtful gifts for men?",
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
    <main className="min-h-screen bg-[#fcf8f2] text-[#224b40]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="font-serif text-3xl">
          Giftly.
        </Link>
        <Link href="/" className="text-[#224b40]">
          Gift Finder
        </Link>
      </nav>

      <GuideHero
        title="Gifts for him, picked by hobby"
        intro="Think about his last free Saturday. Did he take a camera out, brew a second cup or log in for a game with friends? Start there."
        photo="for-him"
        alt="Camera, travel mug and field notebook laid out for a day trip"
        shortcuts={[["For Dad", "/blog/birthday-gifts-for-dad-who-wants-nothing"], ["For a boyfriend", "/blog/birthday-gifts-for-boyfriend"], ["Under $25", "/gifts-under-25"]]}
      />

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-black">
          Gift Ideas for Every Type of Man
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gifts.map((gift) => (
            <article
              key={gift.title}
              className="rounded-2xl border border-[#dedbd2] bg-white p-6"
            >
              <div className="mb-4 text-4xl">
                {gift.emoji}
              </div>

              <h3 className="text-xl font-bold">
                {gift.title}
              </h3>

              <p className="mt-3 leading-7 text-[#405149]">
                {gift.description}
              </p>
              <Link href={gift.href} className="mt-4 inline-block font-semibold text-[#8c4053] underline underline-offset-4">
                {gift.action} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-black">
          Three things to check before buying gear
        </h2>
        <ul className="mt-6 list-disc space-y-4 pl-6 leading-7 text-[#405149]">
          <li><strong>He takes his camera everywhere.</strong> Ask for the camera model before buying a lens or strap. If you want to keep the surprise, offer to pay for prints from his last trip.</li>
          <li><strong>He makes coffee before work.</strong> Find out if he grinds beans or uses pods. For a $25 budget, allow $15 for a blend he knows, $5 for a breakfast treat and $5 for extras. <Link href="/blog/birthday-gifts-for-coffee-lovers" className="font-semibold underline">Match the gift to his brewer.</Link></li>
          <li><strong>He cooks on weekends.</strong> Check the space in his kitchen. A spice he keeps running out of can be more welcome than a second pan. <Link href="/blog/birthday-gifts-for-home-cooks" className="font-semibold underline">Find ideas for a well-equipped cook.</Link></li>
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
              className="rounded-xl border border-[#dedbd2] bg-white p-5"
            >
              <summary className="cursor-pointer font-bold">
                {question}
              </summary>

              <p className="mt-4 text-[#405149]">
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
          className="m-2 inline-block rounded-xl bg-green-700 text-white px-6 py-4 font-bold"
        >
          🎄 Christmas Gift Ideas →
        </Link>

        <Link
          href="/birthday-gift-ideas"
          className="m-2 inline-block rounded-xl bg-[#8c4053] text-white px-6 py-4 font-bold"
        >
          🎂 Birthday Gift Ideas →
        </Link>

        <div>
          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-[#224b40] text-white px-8 py-4 font-bold"
          >
            🎁 Start Gift Finder →
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#dedbd2] px-6 py-10 text-center text-[#224b40]">
        <p className="mb-4 font-bold">Giftly.</p>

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
