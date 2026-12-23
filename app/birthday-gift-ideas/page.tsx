import { GuideHero } from "../_components/guide-hero";
import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "../blog/articles";
import { GuideCard } from "../blog/guide-card";

const budgets = [
  {
    limit: 15,
    ideas: [
      ["Best friend", "An inside-joke postcard", "Print a photo from a trip that went sideways. Write the part you still laugh about on the back and mail it."],
      ["Partner", "A replay of your first date", "Pick up a snack you shared that day and make a playlist of songs you both remember."],
      ["Mom", "A family recipe in your handwriting", "Copy a favorite recipe onto a card. Bring the first batch of cookies or a slice of the cake with it."],
      ["Dad", "A walk with a coffee stop", "Mark a favorite route on a paper map, fill a flask and pick up two pastries on the way."],
    ],
  },
  {
    limit: 30,
    ideas: [
      ["Best friend", "A mystery book swap", "Choose a secondhand book you think they’ll love. Wrap it in paper with three clues and tuck a café invitation inside."],
      ["Partner", "A pizza tasting for two", "Buy dough and toppings for two small pizzas. Each of you gets to invent one and name it after a shared memory."],
      ["Mom", "A windowsill herb pair", "Choose two herbs she cooks with, check the sunlight in her kitchen and pot them in containers with drainage trays."],
      ["Dad", "A game-night snack flight", "Choose three versions of his favorite snack. Number the bowls, draw up a scorecard and put the game on together."],
    ],
  },
  {
    limit: 60,
    ideas: [
      ["Best friend", "A pottery afternoon", "Check a local studio’s fee for two, including glazing and firing. If it runs high, try air-dry clay at home and make each other a ring dish."],
      ["Partner", "A surprise matinee", "Pick a film they’ve mentioned and offer two dates. Leave room for their favorite cinema snack before booking the seats."],
      ["Mom", "A garden visit with lunch", "Look up admission for two and plan the route. Pack her favorite sandwiches so she can enjoy the day without hosting."],
      ["Dad", "A family photo restoration", "Scan a faded family photo, keep the original safe and price a restored print and frame. Add a note with the names and year."],
    ],
  },
] as const;

const ideaCount = budgets.reduce((sum, budget) => sum + budget.ideas.length, 0);
const heading = `${ideaCount} birthday gift ideas for $15, $30 or $60`;
const title = `${ideaCount} Thoughtful Birthday Gifts for Friends & Family | Giftly`;
const description = "Find thoughtful birthday gift ideas for friends, partners, mom and dad. Compare $15, $30 and $60 budgets, plus affordable and last-minute ideas.";
const images = [{ url: "/guides/birthday.webp", alt: "Birthday cake with striped candles and colorful sprinkles", width: 612, height: 408 }];
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/birthday-gift-ideas" },
  openGraph: { title, description, images, url: "/birthday-gift-ideas", siteName: "Giftly", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function BirthdayGiftIdeas() {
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
        title={heading}
        intro="Choose a budget to see four gifts you can put together for a best friend, a partner, Mom or Dad. Need something today? Try a pickup or a digital gift."
        photo="birthday"
        alt="Birthday cake with striped candles and colorful sprinkles"
        shortcuts={[
          ...budgets.map(({ limit }) => ["$" + limit + " ideas", "#budget-" + limit] as const),
          ["Needed today", "/blog/same-day-birthday-gifts"],
        ]}
      />

      <section aria-labelledby="by-budget" className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <h2 id="by-budget" className="font-serif text-3xl tracking-tight md:text-4xl">
          What would they enjoy?
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[#405149]">
          Treat each amount as a spending limit in US dollars. Check local prices and leave room for tax, wrapping or delivery.
        </p>
        <div className="mt-6 grid items-start gap-5 md:grid-cols-3">
          {budgets.map(({ limit, ideas }) => (
            <section key={limit} id={"budget-" + limit}
              className="scroll-mt-4 overflow-hidden rounded-2xl border border-[#dedbd2] bg-white target:ring-2 target:ring-[#8c4053]">
              <h3 className="bg-[#e8eee4] px-5 py-4 font-serif text-2xl">
                Up to ${limit}
              </h3>
              <ul className="divide-y divide-[#e6e5dc] px-5">
                {ideas.map(([person, gift, plan]) => (
                  <li key={person} className="py-5">
                    <p className="text-xs font-bold uppercase tracking-[.14em] text-[#8c4053]">{person}</p>
                    <h4 className="mt-1 text-lg font-bold leading-6">{gift}</h4>
                    <p className="mt-2 leading-6 text-[#405149]">{plan}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <nav aria-label="More birthday ideas" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-[#8c4053] underline underline-offset-4">
          <Link href="/blog/birthday-gifts-under-25">Birthday gifts under $25</Link>
          <Link href="/blog/birthday-gifts-for-best-friend">Gifts for a best friend</Link>
          <Link href="/blog/birthday-gifts-for-mom">Birthday gifts for mom</Link>
          <Link href="/blog/birthday-gifts-for-dad-who-wants-nothing">Birthday gifts for dad</Link>
          <Link href="/blog/birthday-gifts-for-girlfriend">Birthday gifts for a girlfriend</Link>
          <Link href="/blog/birthday-gifts-for-boyfriend">Birthday gifts for a boyfriend</Link>
          <Link href="/blog/last-minute-birthday-gifts">Last-minute ideas</Link>
          <Link href="/gift-budget-planner">Plan your own budget</Link>
        </nav>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6 text-3xl font-black">Birthday guides by interest and budget</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.filter(article => article.category === "Birthday gifts").map(article => (
            <GuideCard key={article.slug} guide={article} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-5 text-[#405149] underline">
          <Link href="/gifts-under-25">Gifts under $25</Link><Link href="/gifts-for-him">Gifts for him</Link><Link href="/gifts-for-her">Gifts for her</Link><Link href="/christmas-gift-ideas">Christmas gifts</Link><Link href="/gift-budget-planner">Gift budget planner</Link>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-3xl font-black">
          How to turn one café memory into three birthday plans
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
              "Think of the last small thing they told you about. If they miss a café where you used to meet, bring their usual order and a note suggesting a date to go back.",
            ],
            [
              "What are good birthday gifts under $25?",
              "Set aside $5 for wrapping and tax. Use the remaining $20 for a secondhand book with a handwritten bookmark or a small bag of coffee in their usual roast.",
            ],
            [
              "What should I buy someone who has everything?",
              "Offer a plan with two possible dates, such as a picnic at their favorite park. Bring the food and handle cleanup so the gift gives them time off.",
            ],
            [
              "Is Giftly free to use?",
              "Yes. You can read every guide for free and use the gift finder by choosing Continue as Guest.",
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
          Still deciding?
        </h2>

        <Link
          href="/gifts"
          className="mt-6 inline-block rounded-xl bg-green-700 text-white px-6 py-4 font-bold"
        >
          Browse gifts and save a shortlist →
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
