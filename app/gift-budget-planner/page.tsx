import type { Metadata } from "next";
import Link from "next/link";
import Planner from "./Planner";

export const metadata: Metadata = {
  title: "Free Gift Budget Planner & Calculator | Giftly",
  description: "Calculate a realistic per-person gift budget after wrapping, shipping, estimated tax and a reserve. Free, no sign-in required.",
  alternates: { canonical: "/gift-budget-planner" },
  openGraph: { title: "Gift Budget Planner | Giftly", description: "Plan gifts without overspending.", url: "/gift-budget-planner", type: "website" },
};

export default function GiftBudgetPlanner() {
  return <main className="min-h-screen bg-[#fffaf5] text-stone-900">
    <div className="mx-auto max-w-4xl space-y-8 px-5 py-10 sm:px-8">
      <nav aria-label="Main navigation" className="flex flex-wrap gap-5 border-b border-orange-200 pb-5 font-semibold underline"><Link href="/">Giftly</Link><Link href="/blog">Gift guides</Link><Link href="/gifts-under-25">Gifts under $25</Link></nav>
      <header className="space-y-4"><p className="font-semibold uppercase tracking-widest text-rose-800">Free gift planning tool</p><h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Gift budget planner</h1><p className="text-lg leading-relaxed">A $100 shopping budget is not always $100 of presents. Set aside the cost of mailing packages, wrapping gifts, estimated sales tax and unexpected expenses first. This calculator divides the remaining amount between the people on your list.</p></header>
      <Planner />
      <section className="space-y-3"><h2 className="text-2xl font-bold">How the calculation works</h2><p>Subtract your estimated combined costs and reserve from the total budget, then divide by the recipient count. We round down to the nearest cent so that allocating the same amount to every person never exceeds the available gift budget.</p><p>For example, $100 minus $15 for expenses and $5 reserved leaves $80. With four recipients, that is $20 each. If your expenses exceed your budget, the tool displays the shortfall instead of a negative gift allowance.</p></section>
      <section className="space-y-4"><h2 className="text-2xl font-bold">Three ways to use your budget</h2><div className="grid gap-4 sm:grid-cols-3">{[{title:"Office gift exchange",body:"If your total limit is $25 and you expect $4 for wrapping and tax, set the gift limit at $21. Check whether the organizer counts packaging toward the exchange cap."},{title:"Family with different needs",body:"An equal $20 allowance can be a starting point rather than a rule. If one person needs a $35 gift, distribute the remaining $45 across the other three people, and keep the total at $80."},{title:"Long-distance friends",body:"Before choosing a heavy or fragile item, estimate delivery costs. A lighter gift, local pickup or digital voucher may leave more of the budget available for the gift itself."}].map(item=><article key={item.title} className="rounded-2xl border border-orange-200 bg-white p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-3 leading-relaxed">{item.body}</p></article>)}</div></section>
      <section className="space-y-3"><h2 className="text-2xl font-bold">Before you buy</h2><ul className="list-disc space-y-2 pl-6"><li>Check actual checkout totals; sales tax and shipping vary by destination and retailer.</li><li>Include any gift bag, card, batteries or accessory needed to make the gift usable.</li><li>For items with sizes or compatibility requirements, check return and exchange conditions.</li><li>Consider a secondhand item, homemade gift or shared experience when the budget is tight.</li></ul><p>The calculator uses your estimates rather than live retailer prices. It does not require a login, send your entered values to a server, or recommend a retailer.</p></section>
      <section className="rounded-2xl bg-rose-50 p-6"><h2 className="text-xl font-bold">Find ideas that fit your result</h2><div className="mt-3 flex flex-wrap gap-4 underline"><Link href="/gifts-under-25">Gifts under $25</Link><Link href="/birthday-gift-ideas">Birthday gift ideas</Link><Link href="/christmas-gift-ideas">Christmas gifts</Link><Link href="/blog/new-years-host-gifts-under-25">New Year’s host gifts</Link><Link href="/blog/valentines-day-gifts-under-50#valentine-finder">Valentine’s gift planner</Link><Link href="/blog">Read the Giftly Journal</Link></div></section>
      <footer className="flex flex-wrap gap-5 border-t border-orange-200 pt-6 text-sm underline"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
    </div>
  </main>;
}
