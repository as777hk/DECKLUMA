import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Presentation Collections",
  description: "Explore Deckluma's focused PowerPoint collections for business, startup pitch decks, technology, finance and marketing.",
  alternates: { canonical: "/collections" },
};

const groups = [
  { slug: "business-presentation-templates", category: "Business", title: "Business & corporate", index: "01", note: "Company profiles, strategy and the way work gets done.", tone: "sand", focus: "THE BIG PICTURE" },
  { slug: "startup-pitch-deck-templates", category: "Pitch Deck", title: "Startup & pitch decks", index: "02", note: "Investor stories, venture launches and growth narratives.", tone: "rose", focus: "MAKE THE CASE" },
  { slug: "technology-presentation-templates", category: "Technology", title: "Technology & AI", index: "03", note: "Products, platforms, workflows and transformation plans.", tone: "sage", focus: "EXPLAIN WHAT'S NEXT" },
  { slug: "finance-presentation-templates", category: "Finance", title: "Finance & analytics", index: "04", note: "Performance, investment thinking and financial forecasts.", tone: "blue", focus: "NUMBERS WITH CONTEXT" },
  { slug: "marketing-presentation-templates", category: "Marketing", title: "Marketing & creative", index: "05", note: "Brand direction, campaign reviews and agency capabilities.", tone: "ochre", focus: "TURN IDEAS INTO ACTION" },
];

export default function CollectionsPage() {
  return (
    <main className="dl-collections-page">
      <SiteHeader active="collections"/>
      <section className="dl-collections-hero">
        <span className="dl-page-eyebrow">THE COLLECTIONS / 05 DISCIPLINES</span>
        <div className="dl-collections-hero-row"><h1>Start with<br/><em>the story.</em></h1><p>Every presentation begins with a different question. Choose the discipline that fits yours, then find a system built to help you communicate it.</p></div>
        <div className="dl-collections-hero-bottom"><span>FIVE WAYS TO THINK CLEARER</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="dl-collections-list">
        {groups.map((group) => {
          const count = products.filter((product) => product.category === group.category).length;
          return (
            <Link key={group.slug} href={`/collections/${group.slug}`} className={`dl-collection-tile dl-collection-${group.tone}`}>
              <div className="dl-collection-tile-meta"><span>{group.index} / {group.focus}</span><span>{String(count).padStart(2, "0")} SYSTEMS</span></div>
              <div className="dl-collection-tile-main"><div><h2>{group.title}</h2><p>{group.note}</p></div><span className="dl-collection-tile-mark"><ArrowUpRight size={27}/></span></div>
              <div className="dl-collection-tile-bottom"><span>EXPLORE COLLECTION</span><span>DECKLUMA / 16:09</span></div>
            </Link>
          );
        })}
      </section>
      <section className="dl-collections-end"><div><span className="dl-page-eyebrow">NOT SURE WHERE TO BEGIN?</span><h2>Browse every<br/><em>presentation.</em></h2></div><Link href="/templates" className="dl-page-button">Visit the full catalogue <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
