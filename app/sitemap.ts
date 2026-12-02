import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const siteUrl = "https://deckluma-marketplace.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01T00:00:00.000Z");

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/templates`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/license`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...products.map((product) => ({
      url: `${siteUrl}/templates/${product.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...[
      "business-presentation-templates",
      "startup-pitch-deck-templates",
      "technology-presentation-templates",
      "finance-presentation-templates",
      "marketing-presentation-templates",
    ].map((slug) => ({
      url: `${siteUrl}/collections/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
