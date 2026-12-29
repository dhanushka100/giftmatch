import type { MetadataRoute } from "next";
import { articles } from "./blog/articles";
import { lastModified } from "./lastmod";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: "https://www.giftly.site/housewarming-gifts-under-50", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.giftly.site/gifts", changeFrequency: "weekly", priority: 0.9 },
    ...["about", "contact", "privacy", "terms"].map((path) => ({ url: "https://www.giftly.site/" + path, changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: "https://www.giftly.site/gift-budget-planner", changeFrequency: "monthly", priority: 0.9 },
    {
      url: "https://www.giftly.site/blog",
      images: ["https://www.giftly.site/guides/journal.webp"],
      changeFrequency: "weekly", priority: 0.9,
    },
    ...articles.map(({ slug }) => ({
      url: "https://www.giftly.site/blog/" + slug,
      images: ["https://www.giftly.site/guides/" + slug + ".webp"],
      changeFrequency: "monthly" as const, priority: 0.8,
    })),
    {
      url: "https://www.giftly.site/",
      images: ["https://www.giftly.site/guides/gift-finder.webp"],
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.giftly.site/christmas-gift-ideas",
      images: ["https://www.giftly.site/guides/christmas-gifts-that-feel-expensive.webp"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/birthday-gift-ideas",
      images: ["https://www.giftly.site/guides/birthday.webp"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/gifts-for-him",
      images: ["https://www.giftly.site/guides/for-him.webp"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/gifts-for-her",
      images: ["https://www.giftly.site/guides/for-her.webp"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/gifts-under-25",
      images: ["https://www.giftly.site/guides/under-25.webp"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
  return entries.map((entry) => ({ ...entry, lastModified: lastModified[new URL(entry.url).pathname] }));
}
