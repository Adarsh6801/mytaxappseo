import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://mytaxappseo.com', lastModified: new Date(), changeFrequency: 'yearly', priority: 1 },
    { url: 'https://mytaxappseo.com/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://mytaxappseo.com/pricing', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    // add more later
  ];
}