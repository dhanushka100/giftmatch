import Link from "next/link";
import type { ReactNode } from "react";

export function PolicyPage({
  title,
  relatedTitle,
  relatedHref,
  children,
  updated = "2026-12-05",
}: {
  title: string;
  relatedTitle: string;
  relatedHref: "/privacy" | "/terms";
  children: ReactNode;
  updated?: string;
}) {
  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 py-8 text-[#27211e] sm:px-10">
      <div className="mx-auto max-w-3xl">
        <nav
          aria-label="Giftly navigation"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-orange-200 pb-5"
        >
          <Link href="/" className="text-2xl font-bold">
            Giftly.
          </Link>
          <Link href="/blog" className="font-semibold text-[#8d384e] underline">
            Giftly Journal
          </Link>
        </nav>

        <article className="py-10 sm:py-14">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-stone-600">
            Last updated <time dateTime={updated}>{new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(updated))}</time>
          </p>
          <div className="mt-8 space-y-7 leading-7 text-stone-800 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_a]:text-[#8d384e] [&_a]:underline [&_p+p]:mt-3">
            {children}
          </div>
        </article>

        <footer className="flex flex-wrap gap-5 border-t border-orange-200 py-6 text-sm">
          <Link className="underline" href="/">
            Giftly home
          </Link>
          <Link className="underline" href={relatedHref}>
            {relatedTitle}
          </Link>
        </footer>
      </div>
    </main>
  );
}
