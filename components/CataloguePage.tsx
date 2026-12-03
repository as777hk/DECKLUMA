"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X, Grid2X2, Layers3, SlidersHorizontal } from "lucide-react";
import { categories, products, type Product } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import DeckSlide from "@/components/DeckSlide";
import DeckShowcase from "@/components/DeckShowcase";

export default function CataloguePage() {
  const [category,setCategory] = useState<string>("All");
  const [format,setFormat] = useState("All");
  const [sort,setSort] = useState("featured");
  const [query,setQuery] = useState("");
  const [view,setView] = useState<"grid"|"sheet">("grid");
  const [inspected,setInspected] = useState<Product|null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((product) =>
      (category === "All" || product.category === category) &&
      (format === "All" || product.formats.includes(format as "PPTX"|"KEY"|"SLIDES")) &&
      (!q || product.name.toLowerCase().includes(q) || product.description.toLowerCase().includes(q) || product.category.toLowerCase().includes(q))
    );
    if (sort === "price-low") list.sort((a,b)=>a.price-b.price);
    if (sort === "price-high") list.sort((a,b)=>b.price-a.price);
    if (sort === "name") list.sort((a,b)=>a.name.localeCompare(b.name));
    if (sort === "slides") list.sort((a,b)=>b.slides-a.slides);
    return list;
  },[category,format,sort,query]);

  return (
    <main className="dl-site-shell">
      <SiteHeader active="shop"/>
      <section className="dl-catalogue-hero">
        <div className="dl-eyebrow"><i/> THE DECKLUMA LIBRARY / 001—025</div>
        <div className="dl-catalogue-heading"><h1>Choose your<br/><em>visual language.</em></h1><div><p>25 motion-led presentation concepts. Six distinct disciplines. One library built to make the work more memorable.</p><span>POWERPOINT / KEYNOTE / GOOGLE SLIDES FORMATS VARY BY DECK</span></div></div>
        <div className="dl-catalogue-band"><span>EXECUTIVE SYSTEMS</span><i>✳</i><span>STORY & STRATEGY</span><i>✳</i><span>DATA & MOTION</span><i>✳</i><span>VISUAL IDENTITIES</span><i>✳</i><span>PRODUCT & TECH</span></div>
      </section>

      <section className="dl-catalogue-main">
        <div className="dl-catalogue-controls">
          <div><span className="dl-eyebrow">BROWSE THE LIBRARY</span><h2>Every deck has a point of view.</h2></div>
          <label className="dl-search-field"><Search size={17}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search decks, disciplines or details"/><kbd>⌘ K</kbd></label>
        </div>
        <div className="dl-filter-toolbar">
          <div className="dl-filter-tabs">{categories.map((item)=><button type="button" key={item} className={category===item?"is-active":""} onClick={()=>setCategory(item)}>{item==="All"?"All decks":item}<small>{item==="All"?products.length:products.filter(p=>p.category===item).length}</small></button>)}</div>
          <div className="dl-filter-options"><label><SlidersHorizontal size={14}/><select value={format} onChange={(e)=>setFormat(e.target.value)}><option value="All">All formats</option><option value="PPTX">PowerPoint</option><option value="KEY">Keynote</option><option value="SLIDES">Google Slides</option></select></label><select value={sort} onChange={(e)=>setSort(e.target.value)} aria-label="Sort catalogue"><option value="featured">Featured order</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="slides">Most slides</option><option value="name">Name A—Z</option></select><div className="dl-view-switch"><button type="button" aria-label="Grid view" className={view==="grid"?"is-active":""} onClick={()=>setView("grid")}><Grid2X2 size={15}/></button><button type="button" aria-label="Contact sheet view" className={view==="sheet"?"is-active":""} onClick={()=>setView("sheet")}><Layers3 size={15}/></button></div></div>
        </div>
        <div className="dl-catalogue-results"><span>{String(filtered.length).padStart(2,"0")} DECKS FOUND</span><span>{category==="All"?"ALL DISCIPLINES":category.toUpperCase()} / {format==="All"?"ALL FORMATS":format}</span></div>
        {filtered.length ? <div className={view==="sheet"?"dl-deck-grid is-sheet":"dl-deck-grid"}>
          {filtered.map((product)=>{
            const originalIndex = products.findIndex((item)=>item.slug===product.slug);
            return <article className="dl-deck-card" key={product.slug}>
              <button type="button" className="dl-deck-card-preview" onClick={()=>setInspected(product)} aria-label={`Inspect ${product.name}`}>
                <span className="dl-deck-card-number">{String(originalIndex+1).padStart(2,"0")}</span>{view === "sheet" ? <div className="dl-contact-grid">{[0,1,2,3].map((scene) => <div key={scene}><DeckSlide deck={product} slide={scene} compact/></div>)}</div> : <DeckSlide deck={product} slide={0} compact/>}<span className="dl-deck-card-open"><ArrowUpRight size={16}/></span>
              </button>
              <div className="dl-deck-card-info"><div className="dl-deck-card-meta"><span>{product.category.toUpperCase()} / {product.slides} SLIDES</span><strong>${product.price} USD</strong></div><h3><Link href={`/templates/${product.slug}`}>{product.name}</Link></h3><p>{product.description}</p><div className="dl-deck-card-foot"><span>{product.formats.join(" / ")}</span><button type="button" onClick={()=>setInspected(product)}>Quick inspect <ArrowUpRight size={14}/></button></div></div>
            </article>;
          })}
        </div> : <div className="dl-empty-state"><span>NO DECKS MATCH YOUR SEARCH</span><p>Try another keyword or reset the filters.</p><button type="button" onClick={()=>{setQuery("");setCategory("All");setFormat("All");setSort("featured");}}>Reset filters <ArrowUpRight size={14}/></button></div>}
      </section>

      <section className="dl-catalogue-end"><div><span className="dl-eyebrow">THE FULL LIBRARY / 25 SYSTEMS</span><h2>One good idea<br/><em>deserves a great stage.</em></h2></div><Link href="/collections" className="dl-primary-button">Explore collections <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>

      {inspected && <div className="dl-inspector-overlay" role="dialog" aria-modal="true" aria-label={`Preview ${inspected.name}`}><div className="dl-inspector-panel"><div className="dl-inspector-top"><div><span className="dl-eyebrow">QUICK INSPECT / {inspected.category.toUpperCase()}</span><h2>{inspected.name}</h2><p>{inspected.slides} slides / {inspected.formats.join(" · ")} / 16:9</p></div><button type="button" className="dl-inspector-close" onClick={()=>setInspected(null)} aria-label="Close preview"><X size={19}/></button></div><DeckShowcase deck={inspected} autoPlay showFilmstrip/><div className="dl-inspector-bottom"><p>{inspected.description}</p><div><strong>${inspected.price} USD</strong><Link href={`/templates/${inspected.slug}`} className="dl-primary-button">View full deck <ArrowUpRight size={15}/></Link></div></div></div></div>}
    </main>
  );
}
