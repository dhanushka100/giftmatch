import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 py-16 text-slate-900">
      <section className="mx-auto max-w-xl rounded-3xl border border-rose-100 bg-white p-8 shadow-sm">
        <Link href="/" className="text-xl font-black text-rose-900">Giftly</Link>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-rose-800">Page not found · 404</p>
        <h1 className="mt-3 text-3xl font-black">Let's find another gift.</h1>
        <p className="mt-4 leading-7 text-slate-700">This page may have moved, or the gift listing may no longer be available. You can still explore our free guides and planning tools.</p>
        <nav aria-label="Explore Giftly" className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="rounded-xl bg-rose-800 px-5 py-3 font-bold text-white">Giftly home</Link>
          <Link href="/blog" className="rounded-xl border border-rose-200 px-5 py-3 font-semibold">Gift guides</Link>
          <Link href="/gift-budget-planner" className="rounded-xl border border-rose-200 px-5 py-3 font-semibold">Budget planner</Link>
        </nav>
        <p className="mt-6 text-sm"><Link href="/contact" className="underline">Report a broken link</Link></p>
      </section>
    </main>
  );
}
