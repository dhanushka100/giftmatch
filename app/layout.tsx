import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.giftly.site"),

  title: "Giftly - Gift Finder & Personalized Gift Ideas",

  description:
    "Find the perfect gift for anyone with Giftly. Discover personalized birthday, anniversary, Christmas, and unique gift ideas based on interests, age, and budget.",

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

  openGraph: {
    title: "Giftly - Find the Perfect Gift for Anyone",
    description:
      "Discover personalized gift ideas for every occasion and budget.",
    url: "https://www.giftly.site/",
    siteName: "Giftly",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Giftly - Find the Perfect Gift",
    description:
      "Discover personalized gift ideas for friends, family, and every occasion.",
  },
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
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
