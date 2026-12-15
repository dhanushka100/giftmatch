import { createClient } from "@supabase/supabase-js";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { GiftAffiliateLink } from "@/app/_components/gift-affiliate-link";
import { GiftShare } from "@/app/_components/gift-share";
import { giftImageUrl, giftUrl, httpsUrl } from "@/lib/gifts";
import { giftEditorialNote, isUnverifiedCatalogEntry } from "@/lib/gift-editorial";

type Props = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

const getGift = cache(async (id: string) => {
  if (!/^[1-9]\d{0,18}$/.test(id) || BigInt(id) > BigInt("9223372036854775807")) {
    notFound();
  }

  const catalog = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } },
  );
  const { data, error } = await catalog
    .from("products")
    .select("name, description, image_url, affiliate_url")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error("Could not load the Giftly product.", { cause: error });
  }
  if (!data || isUnverifiedCatalogEntry(id, data.name)) notFound();

  return {
    name: data.name?.trim() || "Gift idea",
    description: data.description?.trim(),
    editorial: giftEditorialNote(id, data.name),
    image: giftImageUrl(data.image_url),
    affiliateUrl: data.affiliate_url,
  };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const gift = await getGift(id);
  const title = `${gift.name} | Giftly`;
  const description = gift.editorial || `See ${gift.name} on Giftly.`;
  const url = giftUrl(id);
  const image = gift.image || "/icon.png";

  return {
    title,
    description,
    // Unreviewed catalog entries can still be shared, but are not search landing pages.
    robots: { index: Boolean(gift.editorial), follow: true },
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Giftly",
      locale: "en_US",
      type: "website",
      images: [{ url: image, alt: gift.image ? gift.name : "Giftly" }],
    },
    twitter: {
      card: gift.image ? "summary_large_image" : "summary",
      title,
      description,
      images: [image],
    },
  };
}

export default async function GiftPage({ params }: Props) {
  const { id } = await params;
  const gift = await getGift(id);

  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <nav className="flex items-center justify-between gap-4 border-b border-rose-200 pb-5" aria-label="Main navigation">
          <Link href="/" className="text-2xl font-black text-rose-900">🎁 Giftly</Link>
          <Link href="/" className="font-bold text-rose-900 hover:underline">Gift Finder</Link>
        </nav>
        <article className="mt-8 grid overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-sm md:grid-cols-2">
          <div className="grid min-h-56 items-center justify-items-center bg-rose-50 p-6 sm:p-8">
            {gift.image ? (
              // Catalog images use retailer-provided URLs and do not require an image proxy.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={gift.image} alt={gift.name} className="max-h-96 w-full object-contain" />
            ) : (
              <span aria-hidden="true" className="text-7xl">🎁</span>
            )}
          </div>
          <div className="self-center p-6 sm:p-10">
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{gift.name}</h1>
            {gift.editorial ? <section className="mt-4 space-y-2"><h2 className="text-xl font-bold">Is this a good gift?</h2><p className="leading-7 text-slate-700">{gift.editorial}</p></section> : <p className="mt-4 text-slate-700">This catalog listing has not yet received individual editorial guidance.</p>}
            {gift.description && <details className="mt-4 text-sm text-slate-600"><summary className="cursor-pointer font-semibold">Catalog listing details (not independently verified)</summary><p className="mt-2">{gift.description}</p></details>}
            <p className="mt-4 text-sm text-slate-600">Our guidance is based on gift selection considerations, not hands-on testing. Confirm the exact model, current specifications and seller terms before ordering.</p>
            {httpsUrl(gift.affiliateUrl) && (
              <div className="mt-6">
                <p className="mb-3 text-sm leading-6 text-slate-600">
                  Giftly may earn a commission on qualifying purchases. Check the retailer for current price and availability.
                </p>
                <GiftAffiliateLink
                  url={gift.affiliateUrl}
                  className="inline-block rounded-xl bg-slate-900 px-6 py-3.5 font-bold text-white hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                />
              </div>
            )}
            <div className="mt-6"><GiftShare id={id} name={gift.name} /></div>
          </div>
        </article>
        <section className="mt-8 rounded-2xl border border-rose-200 bg-white p-6"><h2 className="text-xl font-bold">Compare your options before buying</h2><p className="mt-3 text-slate-700">A good gift fits the recipient and the full cost of giving. Include delivery and wrapping in your budget, and choose an alternative if the product does not meet the recipient’s needs.</p><div className="mt-4 flex flex-wrap gap-5 font-semibold underline"><Link href="/gift-budget-planner">Gift budget planner</Link><Link href="/blog">Gift guides</Link><Link href="/about">Editorial approach</Link><Link href="/contact">Report a listing issue</Link></div></section>
      </div>
    </main>
  );
}
