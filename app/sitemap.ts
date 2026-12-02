import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const siteUrl = "https://deckluma-marketplace.vercel.app";
const collectionSlugs = [
  "business-presentation-templates",
  "startup-pitch-deck-templates",
  "technology-presentation-templates",
  "finance-presentation-templates",
  "marketing-presentation-templates",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/templates`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteUrl}/collections`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/faq`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/license`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    ...products.map((product) => ({
      url: `${siteUrl}/templates/${product.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...collectionSlugs.map((slug) => ({
      url: `${siteUrl}/collections/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
