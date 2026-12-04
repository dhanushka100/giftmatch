import type { MetadataRoute } from "next";
import { guides } from "@/lib/pinterest-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.giftly.site/guides", changeFrequency: "weekly", priority: 0.9 },
    ...guides.map(({slug}) => ({url: `https://www.giftly.site/guides/${slug}`, changeFrequency: "monthly" as const, priority: 0.8})),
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
