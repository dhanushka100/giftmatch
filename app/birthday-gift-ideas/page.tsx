import { GuideHero } from "../_components/guide-hero";
import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "../blog/articles";

const title = "Birthday Gift Ideas by Recipient, Budget and Hobby | Giftly";
const description = "Find birthday gifts for friends, partners and parents. Start with a $25 budget, a favorite hobby or a same-day plan you can pull off today.";
const images = [{ url: "/guides/birthday.webp", alt: "Birthday cake with striped candles and colorful sprinkles", width: 612, height: 408 }];
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/birthday-gift-ideas" },
  openGraph: { title, description, images, url: "/birthday-gift-ideas", siteName: "Giftly", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function BirthdayGiftIdeas() {
  const gifts = [
    {
      title: "Birthday Gifts for Him",
      href: "/gifts-for-him",
      action: "Browse gifts by his hobbies",
      emoji: "👨",
      description:
        "Start with something he does each week. A compact phone stand can help with work calls, or a gift card can suit his gaming platform. For device accessories, check the model before ordering.",
    },
    {
      title: "Birthday Gifts for Her",
      href: "/gifts-for-her",
      action: "Browse gifts for her",
      emoji: "👩",
      description:
        "If she’s mentioned wanting to learn a craft, choose a starter kit with everything needed for one project. For a keepsake, print a photo from an experience you shared and write a note about that day.",
    },
    {
      title: "Birthday Gifts for Friends",
      href: "/blog/birthday-gifts-for-long-distance-friends",
      action: "Send a birthday gift across the miles",
      emoji: "🎉",
      description:
        "Choose something to share, such as a short board game for your next gathering or a voucher to a café you both like. Match the game to the usual group size and the time you’ll have together.",
    },
    {
      title: "Birthday Gifts for Parents",
      href: "/blog/birthday-gifts-for-mom",
      action: "Birthday ideas for Mom",
      emoji: "❤️",
      description:
        "Think of a small project you can finish for them. Print and frame a family photo, put together a windowsill planter or arrange a visit. Check whether they have space to store or use a physical gift.",
    },
    {
      title: "Birthday Gifts Under $25",
      href: "/blog/birthday-gifts-under-25",
      action: "See sample birthday budgets",
      emoji: "🎁",
      description:
        "Pair a book from a secondhand shop with a bookmark and a note about why you picked it. For a mailed gift, reserve part of the budget for postage and packaging.",
    },
    {
      title: "Last-Minute Birthday Gifts",
      href: "/blog/last-minute-birthday-gifts",
      action: "Make a personal gift tonight",
      emoji: "⚡",
      description:
        "Try a local pickup or a digital voucher for a place close to the recipient. Check opening hours and the redemption terms before paying, and include a concrete idea for how they can use it.",
    },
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
        title="Birthday gifts by person and budget"
        intro="Choose a gift by what they love, how much you want to spend or how soon you’ll see them. Have just a few hours? Start with a local pickup or a plan for two."
        photo="birthday"
        alt="Birthday cake with striped candles and colorful sprinkles"
        shortcuts={[["Under $25", "/blog/birthday-gifts-under-25"], ["For a friend", "/blog/birthday-gifts-for-best-friend"], ["Needed today", "/blog/same-day-birthday-gifts"]]}
      />

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-black">
          Start with the birthday person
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

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6 text-3xl font-black">Birthday guides by interest and budget</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {articles.filter(article => article.category === "Birthday gifts").map(article => (
            <article key={article.slug} className="rounded-xl border border-[#dedbd2] bg-white p-5">
              <h3 className="text-xl font-bold"><Link className="underline" href={"/blog/" + article.slug}>{article.title}</Link></h3>
              <p className="mt-3 text-[#405149]">{article.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-5 text-[#405149] underline">
          <Link href="/gifts-under-25">Gifts under $25</Link><Link href="/gifts-for-him">Gifts for him</Link><Link href="/gifts-for-her">Gifts for her</Link><Link href="/gift-budget-planner">Gift budget planner</Link>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-black">
          What can you do with $15, $30 or $60?
        </h2>
        <p className="mt-5 leading-8 text-[#405149]">
          Suppose your friend keeps talking about a café you used to visit. Here are three ways to use that memory. Treat the amounts as spending limits in US dollars and check local prices.
        </p>
        <ul className="mt-6 list-disc space-y-3 pl-6 text-[#405149]">
          <li><strong>$15.</strong> Spend up to $10 on a favorite pastry and add a note about your old table. Reserve $5 for tax, a bag or a bus ride.</li>
          <li><strong>$30.</strong> Plan a coffee date for two. Allow $20 for drinks and a shared slice of cake, then keep $10 for tax and tip.</li>
          <li><strong>$60.</strong> Turn it into a morning out. Plan up to $35 for brunch, $15 for a small photo print and frame and $10 for extras. Confirm the date before booking.</li>
        </ul>
        <Link className="mt-5 inline-block font-bold underline" href="/gift-budget-planner">Work out your own birthday budget</Link>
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
        <h2 className="text-3xl font-black">
          Explore More Gift Ideas
        </h2>

        <Link
          href="/christmas-gift-ideas"
          className="mt-6 inline-block rounded-xl bg-green-700 text-white px-6 py-4 font-bold"
        >
          🎄 Christmas Gift Ideas 2026 →
        </Link>

        <div>
          <Link
            href="/"
            className="mt-5 inline-block rounded-xl bg-[#224b40] text-white px-6 py-4 font-bold"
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
