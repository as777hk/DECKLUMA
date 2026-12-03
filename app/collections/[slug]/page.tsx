import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { collections, products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import DeckSlide from "@/components/DeckSlide";

const siteUrl = "https://deckluma-marketplace.vercel.app";

export function generateStaticParams() {
  return collections.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) return { title: "Collection Not Found", robots: { index: false, follow: true } };
  return {
    title: collection.title,
    description: collection.intro,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: { title: `${collection.title} | Deckluma`, description: collection.intro, url: `${siteUrl}/collections/${collection.slug}`, type: "website" },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();
  const items = products.filter((product) => product.category === collection.category);
  const pageUrl = `${siteUrl}/collections/${collection.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": `${pageUrl}#page`, url: pageUrl, name: collection.title, description: collection.intro, isPartOf: { "@id": `${siteUrl}/#website` } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Collections", item: `${siteUrl}/collections` },
        { "@type": "ListItem", position: 3, name: collection.title, item: pageUrl }
      ]},
      { "@type": "ItemList", numberOfItems: items.length, itemListElement: items.map((product,index)=>({ "@type":"ListItem", position:index+1, url:`${siteUrl}/templates/${product.slug}`, name:product.name })) }
    ]
  };
  return (
    <main className="dl-site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g,"\\u003c") }}/>
      <SiteHeader active="collections"/>
      <section className="dl-collection-detail-hero">
        <div className="dl-eyebrow"><i/> COLLECTION / {collection.category.toUpperCase()}</div>
        <div className="dl-collection-detail-heading"><div><h1>{collection.title}</h1><p>{collection.intro}</p></div><div className="dl-collection-detail-count"><strong>{String(items.length).padStart(2,"0")}</strong><span>DECKS<br/>IN THIS FIELD</span></div></div>
        <div className="dl-collection-detail-foot"><span>16:9 PRESENTATION CONCEPTS</span><span>{items.length} DISTINCT DIRECTIONS / 001—{String(items.length).padStart(2,"0")}</span></div>
      </section>
      <section className="dl-collection-products">
        <div className="dl-section-heading"><div><span className="dl-eyebrow">THE COLLECTION</span><h2>Explore the systems.</h2></div><Link href="/templates" className="dl-text-link">Browse all 25 decks <ArrowUpRight size={15}/></Link></div>
        <div className="dl-deck-grid">
          {items.map((product,index)=><article className="dl-deck-card" key={product.slug}>
            <Link className="dl-deck-card-preview" href={`/templates/${product.slug}`}><span className="dl-deck-card-number">{String(index+1).padStart(2,"0")}</span><DeckSlide deck={product} compact/><span className="dl-deck-card-open"><ArrowUpRight size={16}/></span></Link>
            <div className="dl-deck-card-info"><div className="dl-deck-card-meta"><span>{product.category.toUpperCase()} / {product.slides} SLIDES</span><strong>${product.price} USD</strong></div><h3><Link href={`/templates/${product.slug}`}>{product.name}</Link></h3><p>{product.description}</p><div className="dl-deck-card-foot"><span>{product.formats.join(" / ")}</span><Link href={`/templates/${product.slug}`}>View deck <ArrowUpRight size={14}/></Link></div></div>
          </article>)}
        </div>
      </section>
      <section className="dl-collection-story"><span className="dl-eyebrow">THE DESIGN INTENT</span><h2>Give every idea<br/><em>its own visual logic.</em></h2><p>{collection.note} {collection.intro}</p><Link href="/templates" className="dl-primary-button">Explore the complete library <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
