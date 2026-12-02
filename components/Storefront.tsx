"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, Plus, Search, X } from "lucide-react";
import { categories, products, type Product } from "@/lib/products";

const categoryDetails = [
  { name: "Business", number: "01", count: "03 SYSTEMS", description: "Corporate stories, strategy and operations." },
  { name: "Pitch Deck", number: "02", count: "03 SYSTEMS", description: "Investor narratives and venture launches." },
  { name: "Technology", number: "03", count: "03 SYSTEMS", description: "Product, platform and transformation." },
  { name: "Finance", number: "04", count: "03 SYSTEMS", description: "Performance, forecasts and investment." },
  { name: "Marketing", number: "05", count: "03 SYSTEMS", description: "Brand, campaigns and creative work." },
] as const;

function DeckArtwork({ product, index, large = false }: { product: Product; index: number; large?: boolean }) {
  const variant = index % 4;
  return (
    <div className={`dl-artwork dl-artwork-${variant}${large ? " dl-artwork-large" : ""}`} style={{ ["--deck-accent" as string]: product.accent }}>
      <div className="dl-art-meta"><span>DECKLUMA / EDITION {String(index + 1).padStart(2, "0")}</span><span>16:09</span></div>
      {variant === 0 && (
        <div className="dl-art-editorial">
          <p className="dl-art-kicker">A CLEARER POINT OF VIEW</p>
          <h3>{product.name}</h3>
          <div className="dl-art-rule" />
          <div className="dl-art-bottom"><span>STRATEGY / STORY / STRUCTURE</span><strong>01—53</strong></div>
          <span className="dl-art-orb" />
        </div>
      )}
      {variant === 1 && (
        <div className="dl-art-dashboard">
          <p className="dl-art-kicker">THE NUMBERS, IN CONTEXT</p>
          <h3>{product.name}</h3>
          <div className="dl-art-metrics"><div><small>GROWTH</small><strong>+28.4%</strong></div><div><small>RUN RATE</small><strong>$4.8M</strong></div><div><small>RETENTION</small><strong>94.2</strong></div></div>
          <div className="dl-art-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
          <div className="dl-art-bottom"><span>QUARTERLY OVERVIEW</span><strong>FY / 26</strong></div>
        </div>
      )}
      {variant === 2 && (
        <div className="dl-art-system">
          <p className="dl-art-kicker">FROM COMPLEXITY TO CLARITY</p>
          <h3>{product.name}</h3>
          <div className="dl-art-flow"><span>01<br/><b>INPUT</b></span><i/><span>02<br/><b>PROCESS</b></span><i/><span>03<br/><b>OUTCOME</b></span></div>
          <div className="dl-art-bottom"><span>CONNECTED THINKING</span><strong>01—53</strong></div>
        </div>
      )}
      {variant === 3 && (
        <div className="dl-art-statement">
          <p className="dl-art-kicker">MAKE THE NEXT MOVE</p>
          <h3>{product.name}</h3>
          <div className="dl-art-statement-mark">↗</div>
          <div className="dl-art-bottom"><span>BUILT FOR THE BIG PICTURE</span><strong>01—53</strong></div>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, index, onAdd }: { product: Product; index: number; onAdd: (slug: string) => void }) {
  return (
    <article className="dl-product-card">
      <Link href={`/templates/${product.slug}`} className="dl-product-visual" aria-label={`View ${product.name}`}>
        <span className="dl-product-index">0{index + 1}</span>
        <span className="dl-product-category">{product.category}</span>
        <DeckArtwork product={product} index={index} />
        <span className="dl-product-open"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
      </Link>
      <div className="dl-product-copy">
        <div><p>{product.category} / {product.slides} SLIDES</p><h3><Link href={`/templates/${product.slug}`}>{product.name}</Link></h3></div>
        <strong>${product.price}</strong>
      </div>
      <div className="dl-product-actions">
        <Link href={`/templates/${product.slug}`}>Explore template <ArrowUpRight size={13} /></Link>
        <button type="button" onClick={() => onAdd(product.slug)} aria-label={`Add ${product.name} to bag`}><Plus size={14} /> Add to bag</button>
      </div>
    </article>
  );
}

export default function Storefront() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const featured = products[3];
  const filtered = useMemo(() => products.filter((product) =>
    (category === "All" || product.category === category) &&
    (product.name.toLowerCase().includes(query.toLowerCase()) || product.description.toLowerCase().includes(query.toLowerCase()))
  ), [category, query]);

  const selectCategory = (value: string) => {
    setCategory(value);
    setMenuOpen(false);
    document.getElementById("dl-library")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="dl-home">
      <div className="dl-topline"><span>THE DECKLUMA PRESENTATION LIBRARY</span><span>EDITABLE POWERPOINT SYSTEMS <i /> ISSUE 001 / 2026</span></div>
      <header className="dl-header">
        <Link href="/" className="dl-brand" aria-label="Deckluma home"><span className="dl-brand-mark">d<span>.</span></span><span>DECKLUMA</span></Link>
        <nav className={menuOpen ? "dl-nav-links dl-nav-open" : "dl-nav-links"}>
          <a href="#dl-library" onClick={() => setMenuOpen(false)}>The library</a>
          <a href="#dl-categories" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#dl-studio" onClick={() => setMenuOpen(false)}>Our approach</a>
        </nav>
        <div className="dl-header-actions"><Link href="/account" className="dl-account-link">Account <ArrowUpRight size={13}/></Link><a href="#dl-library" className="dl-bag-link">Bag <span>{bag.length.toString().padStart(2, "0")}</span></a></div>
        <button type="button" className="dl-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="dl-hero">
          <div className="dl-hero-copy">
            <p className="dl-overline"><span className="dl-live-dot" /> PRESENTATION DESIGN, WITH INTENTION</p>
            <h1>Make your<br/>next idea <em>matter.</em></h1>
            <p className="dl-hero-description">Thoughtful PowerPoint systems for sharper stories, clearer thinking and work that deserves to be remembered.</p>
            <div className="dl-hero-ctas"><a href="#dl-library" className="dl-primary-cta">Explore the collection <ArrowUpRight size={16}/></a><a href="#dl-categories" className="dl-secondary-cta">Find your format <ArrowRight size={15}/></a></div>
            <div className="dl-hero-footnote"><span>15 CURATED PRESENTATION SYSTEMS</span><span>53 SLIDES EACH · 16:9 FORMAT</span></div>
          </div>
          <div className="dl-hero-art-wrap">
            <div className="dl-hero-stamp"><span>THE PRESENTATION EDIT</span><strong>VOL.<br/>01</strong></div>
            <div className="dl-hero-art-back"><span>02 / STRATEGY</span><div className="dl-back-lines"><i/><i/><i/><i/></div></div>
            <div className="dl-hero-art-front">
              <div className="dl-hero-card-top"><span>DECKLUMA / VENTURE SERIES</span><span>01 — 53</span></div>
              <div className="dl-hero-card-content"><p>THE INVESTOR STORY</p><h2>Build a case<br/>for what’s <em>next.</em></h2><div className="dl-hero-card-bottom"><span>VISION / MOMENTUM / GROWTH</span><span>2026</span></div></div>
              <div className="dl-hero-card-orbit"><i/><i/><i/></div>
            </div>
            <div className="dl-hero-side-note"><span>01</span><i/> A BETTER WAY<br/>TO PRESENT</div>
            <div className="dl-hero-caption"><span>FIG. 001</span><span>IDEAS, MADE VISIBLE.</span></div>
          </div>
          <div className="dl-hero-index">D / 001</div>
        </section>

        <section className="dl-proof-strip" aria-label="Collection highlights"><div><strong>15</strong><span>ORIGINAL SYSTEMS</span></div><i/><div><strong>795</strong><span>EDITABLE SLIDES</span></div><i/><div><strong>05</strong><span>CREATIVE CATEGORIES</span></div><i/><div><strong>16:9</strong><span>WIDESCREEN FORMAT</span></div><p>DESIGNED TO HELP IDEAS LAND.</p></section>

        <section className="dl-categories" id="dl-categories">
          <div className="dl-section-intro"><div><p className="dl-overline">01 / FIND YOUR DIRECTION</p><h2>One library.<br/><em>Five disciplines.</em></h2></div><p>Different challenges call for different ways of thinking. Start with the kind of story you need to tell.</p></div>
          <div className="dl-category-list">{categoryDetails.map((item) => <button type="button" key={item.name} className="dl-category-row" onClick={() => selectCategory(item.name)}><span className="dl-category-num">{item.number}</span><span className="dl-category-main"><strong>{item.name === "Pitch Deck" ? "Startup & Pitch Decks" : item.name === "Technology" ? "Technology & AI" : item.name === "Finance" ? "Finance & Analytics" : item.name === "Marketing" ? "Marketing & Creative" : "Business & Corporate"}</strong><small>{item.description}</small></span><span className="dl-category-count">{item.count}</span><span className="dl-category-arrow"><ArrowUpRight size={21}/></span></button>)}</div>
        </section>

        <section className="dl-featured">
          <div className="dl-featured-art">
            <div className="dl-featured-paper"><div className="dl-featured-paper-top"><span>DECKLUMA / FEATURED SYSTEM</span><span>03—53</span></div><div className="dl-featured-paper-main"><span>VENTURE / 001</span><h3>The next chapter<br/>starts with a <em>story.</em></h3><div className="dl-featured-chart"><i/><i/><i/><i/><i/><i/><i/></div><p>MARKET / MOMENTUM / OPPORTUNITY</p></div></div>
            <div className="dl-featured-floater"><span>53</span><small>EDITABLE<br/>SLIDES</small></div>
            <div className="dl-featured-caption">THE VENTURE LAUNCH SERIES — 2026</div>
          </div>
          <div className="dl-featured-copy"><p className="dl-overline">02 / EDITOR’S PICK</p><p className="dl-featured-label">FOR THE NEXT BIG CONVERSATION</p><h2>Give your<br/>big idea a<br/><em>better story.</em></h2><p>A structured pitch narrative for founders and teams who need to make the opportunity clear — from the opening insight to the ask.</p><div className="dl-featured-meta"><span>VENTURE LAUNCH PITCH</span><strong>$22 USD</strong></div><Link href={`/templates/${featured.slug}`} className="dl-primary-cta">Explore featured template <ArrowUpRight size={16}/></Link></div>
        </section>

        <section className="dl-library" id="dl-library">
          <div className="dl-library-heading"><div><p className="dl-overline">03 / THE FULL COLLECTION</p><h2>Find the right<br/><em>way to tell it.</em></h2></div><p>Explore the complete Deckluma library. Every system is built as an editable PowerPoint starting point for your next presentation.</p></div>
          <div className="dl-library-toolbar"><div className="dl-filters">{categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={category === item ? "dl-filter is-active" : "dl-filter"}>{item === "All" ? "All systems" : item}</button>)}</div><label className="dl-search"><Search size={16}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the library" aria-label="Search templates"/><span>↵</span></label></div>
          <div className="dl-library-count"><span>{filtered.length.toString().padStart(2, "0")} SYSTEMS</span><span>SCROLL TO EXPLORE <span className="dl-count-line"/></span></div>
          <div className="dl-product-grid">{filtered.map((product) => <ProductCard key={product.slug} product={product} index={products.indexOf(product)} onAdd={(slug) => setBag((current) => [...current, slug])}/>)}</div>
          {filtered.length === 0 && <div className="dl-no-results"><p>NO MATCHES IN THIS EDITION.</p><button type="button" onClick={() => {setCategory("All");setQuery("");}}>Clear filters <ArrowRight size={14}/></button></div>}
        </section>

        <section className="dl-studio" id="dl-studio">
          <div className="dl-studio-mark">d<span>.</span></div>
          <div className="dl-studio-copy"><p className="dl-overline">04 / THE DECKLUMA POINT OF VIEW</p><h2>Less noise.<br/><em>More meaning.</em></h2><p>Great presentations don’t happen by adding more. They happen when every slide has a reason to exist. Deckluma gives your thinking a considered structure — so your message gets the attention it deserves.</p><Link href="/templates" className="dl-studio-link">Explore all presentation systems <ArrowUpRight size={16}/></Link></div>
          <div className="dl-studio-note"><span>OUR DESIGN PRINCIPLES</span><ol><li><b>01</b> Clarity before decoration</li><li><b>02</b> Structure with flexibility</li><li><b>03</b> Details with purpose</li></ol><span className="dl-studio-signoff">PRESENT WITH INTENT.</span></div>
        </section>
      </main>

      <footer className="dl-footer">
        <div className="dl-footer-main"><div className="dl-footer-brand"><Link href="/" className="dl-brand"><span className="dl-brand-mark">d<span>.</span></span><span>DECKLUMA</span></Link><p>Thoughtful presentation systems<br/>for ideas worth sharing.</p></div><div className="dl-footer-column"><span>THE LIBRARY</span><Link href="/templates">All templates</Link><a href="#dl-categories">Collections</a><a href="#dl-library">Browse systems</a></div><div className="dl-footer-column"><span>THE STUDIO</span><a href="#dl-studio">Our approach</a><Link href="/account">Customer account</Link><a href="mailto:studio@deckluma.example">Contact</a></div><div className="dl-footer-column"><span>INFORMATION</span><Link href="/license">License</Link><Link href="/terms">Terms</Link></div><div className="dl-footer-aside"><span>READY WHEN<br/>YOU ARE.</span><a href="#dl-library">FIND YOUR FORMAT <ArrowUpRight size={14}/></a></div></div>
        <div className="dl-footer-bottom"><span>© 2026 DECKLUMA STUDIO</span><span>DESIGNED FOR THE NEXT BIG IDEA.</span><span>ISSUE 001 / 2026</span></div>
      </footer>
    </div>
  );
}
