import type { MetadataRoute } from "next";
import { collections, products } from "@/lib/products";

const siteUrl = "https://deckluma-marketplace.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/templates`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteUrl}/collections`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/license`, changeFrequency: "yearly", priority: 0.4 },
    ...products.map((product) => ({ url: `${siteUrl}/templates/${product.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...collections.map((collection) => ({ url: `${siteUrl}/collections/${collection.slug}`, changeFrequency: "monthly" as const, priority: 0.85 }))
  ];
}
