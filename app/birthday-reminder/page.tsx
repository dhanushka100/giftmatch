import type { Metadata } from "next";
import Link from "next/link";
import { ReminderForm } from "./reminder-form";

export const metadata: Metadata = {
  title: "Free Birthday Reminder & Gift Planner | Giftly",
  description: "Create a birthday event with a gift-planning reminder for your calendar. Free, no sign-in required.",
  alternates: { canonical: "/birthday-reminder" },
  openGraph: { title: "Birthday reminder | Giftly", description: "Plan a thoughtful gift before a birthday arrives.", url: "/birthday-reminder", type: "website" },
};
export default function BirthdayReminder() {
  return <main className="min-h-screen bg-[#fcf8f2] text-[#292d28]"><div className="mx-auto max-w-3xl space-y-7 px-5 py-8 sm:px-8">
    <nav className="flex flex-wrap gap-5 border-b border-[#dedbd2] pb-5 text-sm font-bold text-[#224b40]" aria-label="Main navigation"><Link href="/">Giftly</Link><Link href="/birthday-gift-ideas">Birthday gifts</Link><Link href="/gifts">Browse gifts</Link></nav>
    <header className="rounded-[2rem] bg-[#e7ede6] p-7 sm:p-10"><p className="text-xs font-bold uppercase tracking-widest text-[#8c4053]">Free planning tool</p><h1 className="mt-3 font-serif text-4xl text-[#224b40] sm:text-5xl">Remember their birthday.</h1><p className="mt-4 leading-7">Create an all-day birthday event with an advance reminder. Download the calendar file, import it into a compatible calendar and check that alerts are enabled.</p></header>
    <ReminderForm />
    <section className="rounded-2xl border border-[#dedbd2] bg-white p-6"><h2 className="font-serif text-2xl text-[#224b40]">How reminders work</h2><p className="mt-3 leading-7">Giftly generates the calendar file in your browser. We do not send emails, notifications or save the birthday to a server. Your calendar application manages the event and reminder after you import it. Some apps may ignore imported alarms; check the reminder settings after import.</p><div className="mt-5 flex flex-wrap gap-5 font-bold text-[#224b40] underline"><Link href="/gift-budget-planner">Plan the gift budget</Link><Link href="/birthday-gift-ideas">Explore birthday ideas</Link></div></section>
    <footer className="flex flex-wrap gap-5 border-t border-[#dedbd2] py-6 text-sm"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
  </div></main>;
}
