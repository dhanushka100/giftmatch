import type { MetadataRoute } from "next";
import { articles } from "./blog/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.giftly.site/birthday-reminder", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.giftly.site/gifts", changeFrequency: "weekly", priority: 0.9 },
    ...["about", "contact", "privacy", "terms"].map((path) => ({ url: "https://www.giftly.site/" + path, changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: "https://www.giftly.site/gift-budget-planner", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://www.giftly.site/blog", changeFrequency: "weekly", priority: 0.9 },
    ...articles.map((article) => ({ url: "https://www.giftly.site/blog/" + article.slug, changeFrequency: "monthly" as const, priority: 0.8 })),
    {
      url: "https://www.giftly.site/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.giftly.site/christmas-gift-ideas",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/birthday-gift-ideas",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/gifts-for-him",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/gifts-for-her",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.giftly.site/gifts-under-25",
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
