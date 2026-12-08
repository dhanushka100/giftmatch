import { createClient } from "@supabase/supabase-js";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { GiftAffiliateLink } from "@/app/_components/gift-affiliate-link";
import { GiftShare } from "@/app/_components/gift-share";
import { giftImageUrl, giftUrl, httpsUrl } from "@/lib/gifts";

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
  if (!data) notFound();

  return {
    name: data.name?.trim() || "Gift idea",
    description: data.description?.trim(),
    image: giftImageUrl(data.image_url),
    affiliateUrl: data.affiliate_url,
  };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const gift = await getGift(id);
  const title = `${gift.name} | Giftly`;
  const description = gift.description || `See ${gift.name} on Giftly.`;
  const url = giftUrl(id);
  const image = gift.image || "/icon.png";

  return {
    title,
    description,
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
            {gift.description && <p className="mt-4 leading-7 text-slate-700">{gift.description}</p>}
            {httpsUrl(gift.affiliateUrl) && (
              <div className="mt-6">
                <p className="mb-3 text-sm leading-6 text-slate-600">
                  Giftly may earn a commission on qualifying purchases. Check the retailer for current price and availability.
                </p>
                <GiftAffiliateLink
                  id={id}
                  url={gift.affiliateUrl}
                  source="gift_page"
                  className="inline-block rounded-xl bg-slate-900 px-6 py-3.5 font-bold text-white hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                />
              </div>
            )}
            <div className="mt-6"><GiftShare id={id} name={gift.name} /></div>
          </div>
        </article>
      </div>
    </main>
  );
}
