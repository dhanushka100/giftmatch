import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Contact Giftly | Feedback and support", description: "Report a broken link, suggest a correction or share feedback about Giftly.", alternates: { canonical: "/contact" } };
export default function ContactPage() {
  const email = process.env.GIFTLY_CONTACT_EMAIL;
  return <main className="min-h-screen bg-[#fffaf5] text-slate-900"><div className="mx-auto max-w-3xl space-y-7 px-6 py-12">
    <nav aria-label="Main navigation" className="flex flex-wrap gap-5 underline"><Link href="/">Giftly</Link><Link href="/blog">Giftly Journal</Link></nav>
    <h1 className="text-4xl font-bold">Contact Giftly</h1>
    <p>Have a suggestion, found an incorrect gift recommendation, or noticed a broken link? We welcome feedback about our guides and Gift Finder.</p>
    <section className="space-y-3"><h2 className="text-2xl font-bold">Website feedback</h2><p>Include the page address and a short description of what needs correcting. Do not include passwords, payment details or other sensitive information.</p>
    {email ? <a className="underline" href={"mailto:" + email}>Email Giftly support</a> : <><p>Public website feedback can be submitted through our project’s issue tracker. A GitHub account may be required; submissions are public.</p><a className="underline" href="https://github.com/dhanushka100/giftmatch/issues">Visit the public feedback tracker</a></>}
    </section>
    <section className="space-y-3"><h2 className="text-2xl font-bold">Orders, delivery and refunds</h2><p>Giftly does not sell or ship the products in retailer listings. For an order, refund or delivery issue, contact the retailer that accepted your payment.</p></section>
    <footer className="flex flex-wrap gap-5 border-t border-orange-200 pt-6 underline"><Link href="/about">About Giftly</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></footer>
  </div></main>;
}