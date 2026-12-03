import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { products, getCollectionSlug } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import DeckShowcase from "@/components/DeckShowcase";
import ProductOffer from "@/components/ProductOffer";

const siteUrl = "https://deckluma-marketplace.vercel.app";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Deck Not Found", robots: { index: false, follow: true } };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/templates/${product.slug}` },
    openGraph: { title: `${product.name} | DECKLUMA`, description: product.description, url: `${siteUrl}/templates/${product.slug}`, type: "website" },
    twitter: { card: "summary", title: `${product.name} | DECKLUMA`, description: product.description },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const p = product;
  const collectionUrl = `${siteUrl}/collections/${getCollectionSlug(p.category)}`;
  const pageUrl = `${siteUrl}/templates/${p.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Product", name: p.name, description: p.description, category: p.category, sku: p.slug, brand: { "@type": "Brand", name: "Deckluma" }, url: pageUrl, offers: { "@type": "Offer", priceCurrency: "USD", price: p.price, availability: "https://schema.org/PreOrder", url: pageUrl } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: p.category, item: collectionUrl },
        { "@type": "ListItem", position: 3, name: p.name, item: pageUrl }
      ]}
    ]
  };
  const related = products.filter((item) => item.category === p.category && item.slug !== p.slug).slice(0,3);

  return (
    <main className="dl-site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g,"\\u003c") }}/>
      <SiteHeader active="shop"/>
      <div className="dl-product-breadcrumb"><Link href="/templates"><ArrowLeft size={14}/> All decks</Link><span>/</span><Link href={`/collections/${getCollectionSlug(p.category)}`}>{p.category}</Link><span>/</span><b>{p.name}</b></div>
      <section className="dl-product-detail">
        <div className="dl-product-preview-area"><div className="dl-preview-topline"><span>LIVE SLIDE INSPECTOR</span><span>16:9 / 4 SCENES</span></div><DeckShowcase deck={p} autoPlay showFilmstrip/><div className="dl-preview-foot"><span>VISUAL PREVIEW / {p.coverType.toUpperCase()}</span><span>DECK ID / {p.id.toUpperCase()}</span></div></div>
        <div className="dl-product-detail-copy">
          <div className="dl-eyebrow"><i/> {p.category.toUpperCase()} / DECK {String(products.indexOf(p)+1).padStart(2,"0")}</div>
          <h1>{p.name}</h1><p className="dl-product-description">{p.description}</p>
          <div className="dl-product-specs"><div><span>SLIDE COUNT</span><strong>{p.slides}</strong></div><div><span>ASPECT RATIO</span><strong>16:9</strong></div><div><span>AVAILABLE FORMATS</span><strong>{p.formats.join(" / ")}</strong></div></div>
          <ProductOffer product={p}/>
          <div className="dl-product-includes"><span className="dl-offer-label">DESIGNED FOR</span><p><Check size={14}/> Investor and executive presentations</p><p><Check size={14}/> Product, strategy and performance storytelling</p><p><Check size={14}/> PowerPoint, Keynote or Slides workflows as listed above</p></div>
          <p className="dl-product-disclaimer">The screen preview is a design concept. Downloadable presentation masters and live checkout are not yet enabled.</p>
        </div>
      </section>

      {related.length>0 && <section className="dl-related-decks"><div className="dl-section-heading"><div><span className="dl-eyebrow">KEEP EXPLORING / {p.category.toUpperCase()}</span><h2>Related directions.</h2></div><Link href={`/collections/${getCollectionSlug(p.category)}`} className="dl-text-link">View this collection <ArrowUpRight size={15}/></Link></div><div className="dl-related-grid">{related.map((item)=><Link href={`/templates/${item.slug}`} key={item.slug}><span>{item.category.toUpperCase()} / {item.slides} SLIDES</span><strong>{item.name}</strong><small>${item.price} USD <ArrowUpRight size={13}/></small></Link>)}</div></section>}
      <SiteFooter/>
    </main>
  );
}
