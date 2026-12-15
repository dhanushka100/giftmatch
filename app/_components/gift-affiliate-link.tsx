"use client";

import { track } from "@vercel/analytics";
import { httpsUrl } from "@/lib/gifts";

type Props = {
  url: string | null;
  className: string;
};

export function GiftAffiliateLink({ url, className }: Props) {
  const destination = httpsUrl(url);
  if (!destination || !url) return null;

  const host = destination.hostname;
  const isAmazon = host === "link.amazon" || host === "amzn.to" ||
    host === "amazon.com" || host.endsWith(".amazon.com");

  return (
    <a
      href={url}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={() => { try { track("Affiliate click", { retailer: isAmazon ? "Amazon" : "Other" }); } catch { /* Analytics must not interrupt retailer navigation. */ } }}
      className={className}
    >
      {isAmazon ? "View on Amazon" : "View at retailer"}
    </a>
  );
}
