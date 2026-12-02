import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://deckluma-marketplace.vercel.app";

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Deckluma",
      url: siteUrl,
      description:
        "Deckluma creates structured, editable PowerPoint presentation systems for business, pitch decks, technology, finance and marketing.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Deckluma",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Deckluma — Editable PowerPoint Presentation Templates",
    template: "%s | Deckluma",
  },
  description:
    "Explore editable PowerPoint presentation templates for business, startup pitch decks, technology, finance and marketing. Professionally structured 16:9 slide systems designed to make your ideas clear.",
  applicationName: "Deckluma",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Deckluma — Editable PowerPoint Presentation Templates",
    description:
      "Explore professionally structured, editable PowerPoint templates for business, pitch decks, technology, finance and marketing. Present with intent.",
    url: siteUrl,
    siteName: "Deckluma",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deckluma — Editable PowerPoint Presentation Templates",
    description:
      "Professionally structured editable PowerPoint templates for business, pitch decks, technology, finance and marketing.",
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
