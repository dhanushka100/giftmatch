import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.giftly.site/',
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
