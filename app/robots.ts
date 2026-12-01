import type { MetadataRoute } from "next";

const siteUrl = "https://deckluma-marketplace.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/account"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin", "/account"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
