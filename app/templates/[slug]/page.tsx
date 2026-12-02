import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) {
    return {
      title: "Template Not Found",
      robots: { index: false, follow: true },
    };
  }
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/templates/${product.slug}` },
    openGraph: {
      title: `${product.name} | DECKLUMA`,
      description: product.description,
      url: `https://deckluma-marketplace.vercel.app/templates/${product.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${product.name} | DECKLUMA`,
      description: product.description,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const p = product;
  const pageUrl = `https://deckluma-marketplace.vercel.app/templates/${p.slug}`;
  const collectionSlugs: Record<(typeof products)[number]["category"], string> = {
    Business: "business-presentation-templates",
    "Pitch Deck": "startup-pitch-deck-templates",
    Technology: "technology-presentation-templates",
    Finance: "finance-presentation-templates",
    Marketing: "marketing-presentation-templates",
  };
  const collectionUrl = `https://deckluma-marketplace.vercel.app/collections/${collectionSlugs[p.category]}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: p.name,
        description: p.description,
        category: p.category,
        sku: p.slug,
        brand: { "@type": "Brand", name: "Deckluma" },
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://deckluma-marketplace.vercel.app" },
          { "@type": "ListItem", position: 2, name: "Collections", item: collectionUrl },
          { "@type": "ListItem", position: 3, name: p.name, item: pageUrl },
        ],
      },
    ],
  };
  return (
    <main className="detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="nav wrap">
        <Link href="/" className="brand"><span className="brand-mark">D</span> DECKLUMA</Link>
        <nav><Link href="/templates">Templates</Link><Link href="/account">Account</Link></nav>
        <Link href="/">Back to store ↗</Link>
      </header>
      <section className="detail wrap">
        <div className="detail-preview">
          <div className="detail-slide" style={{ ["--accent" as string]: p.accent }}>
            <small>DECKLUMA / PRESENTATION SYSTEM</small>
            <h2>{p.name}</h2>
            <div className="slide-line"/><div className="slide-line short"/>
            <div className="slide-chart"><i/><i/><i/><i/><i/></div>
            <span>01 — 53</span>
          </div>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{p.category} COLLECTION</p>
          <p><Link className="text-link" href={`/collections/${collectionSlugs[p.category]}`}>Explore all {p.category} presentation templates ↗</Link></p>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <div className="detail-price">{"$"}{p.price}<small> USD · one-time purchase concept</small></div>
          <ul>
            <li>{p.slides} editable slides</li>
            <li>16:9 widescreen format</li>
            <li>PowerPoint source + PDF preview</li>
            <li>Native text, shapes and diagram elements</li>
          </ul>
          <button className="button button-dark" disabled>Purchasing will be enabled after checkout setup</button>
          <p className="fineprint">Storefront preview only. No payment is collected and no download is issued by this demo page.</p>
          <Link className="text-link" href="/templates">← Browse all templates</Link>
        </div>
      </section>
    </main>
  );
}
