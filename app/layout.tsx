import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SiteAdsterraBanner } from "./_components/site-adsterra-banner";

const title = "Giftly – Free Gift Finder & Thoughtful Gift Ideas";
const description = "Find thoughtful gift ideas for birthdays, holidays and everyday occasions. Explore free gift guides by recipient, interest and USD budget, or try the Gift Finder as a guest.";
const images = [{
  url: "/guides/gift-finder.webp",
  alt: "Three wrapped gifts with a pink satin bow and fresh flowers",
  width: 900, height: 600,
}];

export const metadata: Metadata = {
  metadataBase: new URL("https://www.giftly.site"),

  title,
  description,

  keywords: [
    "gift ideas",
    "gift finder",
    "personalized gifts",
    "birthday gift ideas",
    "unique gift ideas",
    "gifts for him",
    "gifts for her",
    "Christmas gift ideas",
    "gift recommendation",
    "Giftly",
  ],

  alternates: {
    canonical: "https://www.giftly.site/",
  },

  robots: {
    index: true,
    follow: true,
  },

  other: {
    "google-adsense-account": "ca-pub-6758406279755570",
    "p:domain_verify": "479292cedbf24bef0a68ffd954d0d23d",
  },

  openGraph: {
    title, description, images,
    url: "https://www.giftly.site/",
    siteName: "Giftly",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteAdsterraBanner />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
