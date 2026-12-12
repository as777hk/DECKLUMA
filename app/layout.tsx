import type { Metadata } from "next";
import "./globals.css";
import "./deckluma-redesign.css";

const siteUrl = "https://deckluma-marketplace.vercel.app";

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Deckluma", url: siteUrl, description: "Deckluma is a motion-led presentation studio with a curated library of presentation systems for business, strategy, finance, technology and creative work." },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Deckluma", url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en" }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Deckluma — Motion-Led Presentation Systems", template: "%s | Deckluma" },
  description: "Explore 25 distinctive motion-led presentation concepts across six creative disciplines, with detailed 16:9 previews for PowerPoint, Keynote and Google Slides formats.",
  applicationName: "Deckluma",
  alternates: { canonical: "/" },
  openGraph: { title: "Deckluma — Motion-Led Presentation Systems", description: "25 distinctive presentation concepts. Six creative disciplines. Present with intent.", url: siteUrl, siteName: "Deckluma", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Deckluma — Motion-Led Presentation Systems", description: "Explore 25 distinct presentation concepts across six creative disciplines." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5HV58Q9D"></script>
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet"/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c") }}/>
      </head>
      <body>{children}</body>
    </html>
  );
}
