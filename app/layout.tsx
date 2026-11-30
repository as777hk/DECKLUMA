import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.APP_URL || "https://deckluma-github.vercel.app";

export const metadata: Metadata = {
  verification: { google: "googleae408a17cd9fd496.html" },
  metadataBase: new URL(siteUrl),
  title: {
    default: "DECKLUMA — Premium Presentation Templates",
    template: "%s | DECKLUMA",
  },
  description:
    "Thoughtfully designed, editable PowerPoint presentation templates for business, startups, technology, finance and creative teams. Present with intent.",
  applicationName: "DECKLUMA",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DECKLUMA — Premium Presentation Templates",
    description:
      "Premium, thoughtfully structured presentation systems for ideas worth sharing. Explore editable PowerPoint templates across business, pitch decks, technology, finance and marketing.",
    url: siteUrl,
    siteName: "DECKLUMA",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DECKLUMA — Premium Presentation Templates",
    description:
      "Thoughtfully designed presentation systems for ideas worth sharing. Present with intent.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
