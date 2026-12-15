import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Giftly | Gift ideas and editorial approach",
  description: "Learn what Giftly offers, how gift suggestions work and how retailer links are handled.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Giftly", description: "How Giftly helps readers explore thoughtful gift ideas.", url: "/about", type: "website" },
};

export default function About() {
  return <main className="min-h-screen bg-[#fffaf5] text-slate-900"><div className="mx-auto max-w-3xl space-y-8 px-6 py-12">
    <nav className="flex flex-wrap gap-5 underline"><Link href="/">Giftly</Link><Link href="/blog">Giftly Journal</Link></nav>
    <h1 className="text-4xl font-bold">About Giftly</h1>
    <p>Giftly is a gift inspiration website. Our public guides help readers explore ideas by occasion, recipient and budget. Reading the guides does not require an account.</p>
    <section className="space-y-3"><h2 className="text-2xl font-bold">How suggestions work</h2><p>The Gift Finder uses the preferences you choose to filter and rank catalog entries. Our written guides focus on practical considerations such as the recipient’s interests, suitability, budget and delivery. Suggestions are ideas, not guarantees of quality, availability or price. We do not claim to have personally tested every suggested item.</p></section>
    <section className="space-y-3"><h2 className="text-2xl font-bold">How to read our editorial guidance</h2><p>Giftly separates its own gift-selection advice from catalog listing details. Our advice explains who might find an item useful, which features or compatibility to check, and when a simpler alternative makes sense. It does not represent hands-on product tests or verified current retailer specifications. Readers can report unclear or incorrect listings through our contact page.</p><p>Our free guides and <Link className="underline" href="/gift-budget-planner">gift budget planner</Link> are available without an account or purchase. Budget examples are illustrative USD allocations, not live prices.</p></section>
    <section className="space-y-3"><h2 className="text-2xl font-bold">Retailer links and commissions</h2><p>Giftly is not the retailer for linked products. Some links are affiliate links, and Giftly may earn a commission on qualifying purchases. Check the retailer’s listing for current prices, delivery, returns and warranties before buying.</p></section>
    <section className="space-y-3"><h2 className="text-2xl font-bold">Responsible sharing</h2><p>Use the guides for personal inspiration. Do not send unsolicited referral links, create fake accounts or use automated sign-ups. Referral participation is separate from reading our public guides.</p></section>
    <footer className="flex flex-wrap gap-5 border-t border-orange-200 pt-6 underline"><Link href="/blog">Read the guides</Link><Link href="/contact">Contact Giftly</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></footer>
  </div></main>;
}
