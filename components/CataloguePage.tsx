"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { categories, products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const collectionSlugs: Record<string, string> = {
  Business: "business-presentation-templates",
  "Pitch Deck": "startup-pitch-deck-templates",
  Technology: "technology-presentation-templates",
  Finance: "finance-presentation-templates",
  Marketing: "marketing-presentation-templates",
};

function CatalogueArtwork({ name, accent, index }: { name: string; accent: string; index: number }) {
  return (
    <div className={`dl-catalog-art dl-catalog-art-${index % 4}`} style={{ ["--catalog-accent" as string]: accent }}>
      <div className="dl-catalog-art-top"><span>DECKLUMA / FIELD NOTES</span><span>{String(index + 1).padStart(2, "0")}</span></div>
      <div className="dl-catalog-art-content">
        <span>{["A CLEARER STORY", "INSIGHT / EVIDENCE", "SYSTEMS IN MOTION", "THE NEXT CHAPTER"][index % 4]}</span>
        <h3>{name}</h3>
        <div className="dl-catalog-art-graphic"><i/><i/><i/><i/><i/></div>
      </div>
      <div className="dl-catalog-art-bottom"><span>EDITABLE PRESENTATION SYSTEM</span><b>16:09</b></div>
    </div>
  );
}

export default function CataloguePage() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) =>
    (category === "All" || product.category === category) &&
    (product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()))
  ), [category, query]);

  return (
    <main className="dl-catalogue-page">
      <SiteHeader active="shop"/>
      <section className="dl-catalogue-hero">
        <div className="dl-page-eyebrow"><span>THE DECKLUMA LIBRARY</span><i/> 001 — 015</div>
        <div className="dl-catalogue-hero-grid">
          <div><h1>Find your<br/><em>point of view.</em></h1></div>
          <div className="dl-catalogue-hero-copy"><p>A considered collection of editable presentation systems, made to give your thinking structure and your story room to land.</p><span>15 SYSTEMS / 795 SLIDES / 05 DISCIPLINES</span></div>
        </div>
        <div className="dl-catalogue-marquee"><span>BUSINESS</span><i>✳</i><span>PITCH DECKS</span><i>✳</i><span>TECHNOLOGY</span><i>✳</i><span>FINANCE</span><i>✳</i><span>MARKETING</span></div>
      </section>

      <section className="dl-catalogue-body">
        <div className="dl-catalogue-controls">
          <div><span className="dl-page-eyebrow">BROWSE THE COLLECTION</span><h2>Choose your format.</h2></div>
          <label className="dl-catalogue-search"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates, topics or ideas" aria-label="Search templates"/><span>↵</span></label>
        </div>
        <div className="dl-catalogue-filter-row">
          <div className="dl-catalogue-filters">{categories.map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} className={category === item ? "is-active" : ""}>{item === "All" ? "All systems" : item}</button>
          ))}</div>
          <span>{filtered.length.toString().padStart(2, "0")} RESULTS</span>
        </div>
        {filtered.length ? (
          <div className="dl-catalogue-grid">
            {filtered.map((product) => {
              const index = products.indexOf(product);
              return (
                <article className="dl-catalogue-card" key={product.slug}>
                  <Link href={`/templates/${product.slug}`} className="dl-catalogue-visual" aria-label={`View ${product.name}`}>
                    <span className="dl-catalogue-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="dl-catalogue-category">{product.category}</span>
                    <CatalogueArtwork name={product.name} accent={product.accent} index={index}/>
                    <span className="dl-catalogue-arrow"><ArrowUpRight size={18}/></span>
                  </Link>
                  <div className="dl-catalogue-card-meta"><span>{product.category.toUpperCase()} / {product.slides} SLIDES</span><strong>${product.price} USD</strong></div>
                  <h3><Link href={`/templates/${product.slug}`}>{product.name}</Link></h3>
                  <p>{product.description}</p>
                  <Link className="dl-catalogue-detail-link" href={`/templates/${product.slug}`}>Explore presentation <ArrowRight size={14}/></Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="dl-catalogue-empty"><span>NO MATCHES FOUND</span><p>Try another search or reset your filters.</p><button type="button" onClick={() => {setQuery("");setCategory("All");}}>Reset catalogue <ArrowRight size={14}/></button></div>
        )}
      </section>

      <section className="dl-catalogue-collections">
        <div><span className="dl-page-eyebrow">NEED A PLACE TO START?</span><h2>Browse by<br/><em>discipline.</em></h2></div>
        <p>Explore focused collections built around the kind of story you need to tell.</p>
        <Link href="/collections" className="dl-page-button dl-page-button-light">Explore all collections <ArrowUpRight size={15}/></Link>
      </section>
      <SiteFooter/>
    </main>
  );
}
