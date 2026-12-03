import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections, products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Presentation Collections",
  description: "Explore six motion-led presentation disciplines from the 25-deck Deckluma library.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <main className="dl-site-shell">
      <SiteHeader active="collections"/>
      <section className="dl-collections-hero">
        <span className="dl-eyebrow"><i/> SIX CREATIVE DISCIPLINES / 001—006</span>
        <div className="dl-collections-heading"><h1>Different fields.<br/><em>Distinct visual languages.</em></h1><p>Find the design system that fits the story you need to tell. Each collection brings its own rhythm, color, structure and way of making an idea visible.</p></div>
        <div className="dl-collections-hero-bottom"><span>25 DECK CONCEPTS</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="dl-collections-list">
        {collections.map((collection,index)=>{
          const items = products.filter((product)=>product.category===collection.category);
          return <Link key={collection.slug} href={`/collections/${collection.slug}`} className={`dl-collection-row dl-collection-row-${index+1}`}>
            <div className="dl-collection-row-top"><span>{String(index+1).padStart(2,"0")} / {collection.category.toUpperCase()}</span><span>{String(items.length).padStart(2,"0")} DECKS</span></div>
            <div className="dl-collection-row-main"><div><h2>{collection.title}</h2><p>{collection.note}</p></div><div className="dl-collection-row-art"><i/><i/><i/><b>{["HUD","VENTURE","METRICS","STRATEGY","STUDIO","TECH"][index]}</b></div><span className="dl-collection-row-arrow"><ArrowUpRight size={25}/></span></div>
            <div className="dl-collection-row-bottom"><span>EXPLORE THIS COLLECTION</span><span>DECKLUMA / 16:9</span></div>
          </Link>;
        })}
      </section>
      <section className="dl-collections-end"><div><span className="dl-eyebrow">CAN'T PICK A DISCIPLINE?</span><h2>Browse the full<br/><em>Deckluma library.</em></h2></div><Link href="/templates" className="dl-primary-button">View all 25 decks <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
