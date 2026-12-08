"use client";

import { track } from "@vercel/analytics";
import { httpsUrl } from "@/lib/gifts";

type Props = {
  id: string;
  url: string | null;
  source: "gift_finder" | "gift_page";
  className: string;
};

export function GiftAffiliateLink({ id, url, source, className }: Props) {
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
      className={className}
      onClick={() => track("affiliate_click", { gift_id: id, source })}
    >
      {isAmazon ? "View on Amazon" : "View at retailer"}
    </a>
  );
}
