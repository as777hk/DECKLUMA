import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ArrowRight, MoveUpRight } from "lucide-react";
import { collections, products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import DeckShowcase from "@/components/DeckShowcase";

export default function Storefront() {
  const featured = [products[0], products[6], products[22], products[21]];
  return (
    <main className="dl-site-shell">
      <SiteHeader active="home"/>
      <section className="dl-home-hero">
        <div className="dl-home-hero-copy">
          <div className="dl-eyebrow"><i/> THE PRESENTATION SYSTEM, REIMAGINED</div>
          <h1>Make your<br/><em>next move</em><br/>visible.</h1>
          <p>Motion-led presentation systems for people building, explaining and changing what comes next.</p>
          <div className="dl-home-actions"><Link href="/templates" className="dl-primary-button">Explore all decks <MoveUpRight size={16}/></Link><Link href="/collections" className="dl-secondary-link">Find your discipline <ArrowRight size={15}/></Link></div>
          <div className="dl-home-footnote"><span>01 / THE DECKLUMA LIBRARY</span><span>BUILT FOR POWERPOINT & KEYNOTE</span></div>
        </div>
        <div className="dl-home-hero-stage">
          <div className="dl-home-stage-label"><span>LIVE DECK PREVIEW</span><b>01 — AETHER HUD</b></div>
          <DeckShowcase deck={products[0]} autoPlay showFilmstrip={false}/>
          <div className="dl-home-stage-note"><span>FIG. 001</span><span>FOUR SCENES / ONE SYSTEM</span></div>
        </div>
      </section>

      <section className="dl-home-metrics">
        <div><strong>25</strong><span>ORIGINAL DECK CONCEPTS</span></div><i/>
        <div><strong>06</strong><span>CREATIVE DISCIPLINES</span></div><i/>
        <div><strong>16:9</strong><span>WIDESCREEN FORMAT</span></div><i/>
        <div><strong>03</strong><span>SUPPORTED FILE FORMATS*</span></div>
        <small>* Formats vary by individual deck. Master-file fulfilment is not yet enabled.</small>
      </section>

      <section className="dl-home-collections">
        <div className="dl-section-intro">
          <div><span className="dl-eyebrow">01 / FIND YOUR FIELD</span><h2>Six disciplines.<br/><em>One sharper story.</em></h2></div>
          <div><p>Choose the creative territory that matches the conversation you need to lead. Each collection has its own visual language.</p><Link href="/collections" className="dl-text-link">Explore all collections <ArrowUpRight size={15}/></Link></div>
        </div>
        <div className="dl-collection-grid">
          {collections.map((item,index) => (
            <Link href={`/collections/${item.slug}`} key={item.slug} className={`dl-collection-card dl-collection-card-${index+1}`}>
              <div className="dl-collection-card-head"><span>{String(index+1).padStart(2,"0")} / COLLECTION</span><ArrowUpRight size={17}/></div>
              <div className="dl-collection-card-art"><i/><i/><i/><b>{["HUD","PITCH","CFO","STRATEGY","STUDIO","TECH"][index]}</b></div>
              <h3>{item.title}</h3><p>{item.note}</p>
              <span className="dl-collection-card-foot">{products.filter((product)=>product.category===item.category).length} DECKS <i/> EXPLORE</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="dl-home-feature">
        <div className="dl-home-feature-visual"><DeckShowcase deck={products[22]} autoPlay={false} compact showFilmstrip={false}/><span className="dl-feature-stamp">EDITOR'S<br/>SELECTION / 07</span></div>
        <div className="dl-home-feature-copy"><span className="dl-eyebrow">02 / EDITOR'S SELECTION</span><p className="dl-feature-kicker">FOR THE NEXT BIG CONVERSATION</p><h2>A story is only<br/>powerful when<br/><em>it moves.</em></h2><p>Frontier AI, technology and strategy can be difficult to explain. Give the idea a visual system that helps people see how the pieces connect.</p><div className="dl-feature-meta"><span>{products[22].name.toUpperCase()}</span><strong>${products[22].price} USD</strong></div><Link href={`/templates/${products[22].slug}`} className="dl-primary-button">Explore this deck <ArrowUpRight size={16}/></Link></div>
      </section>

      <section className="dl-home-picks">
        <div className="dl-section-intro"><div><span className="dl-eyebrow">03 / A FEW PLACES TO START</span><h2>Find your next<br/><em>point of view.</em></h2></div><div><p>Distinctive visual directions for different kinds of work. Every deck has its own dedicated product page and preview.</p><Link href="/templates" className="dl-text-link">Browse all 25 decks <ArrowUpRight size={15}/></Link></div></div>
        <div className="dl-home-pick-grid">
          {featured.map((product,index)=>(
            <article className="dl-home-pick" key={product.slug}>
              <Link href={`/templates/${product.slug}`} className="dl-home-pick-preview"><DeckShowcase deck={product} compact autoPlay={false} showFilmstrip={false}/><span className="dl-pick-index">{String(index+1).padStart(2,"0")}</span><span className="dl-pick-open"><ArrowUpRight size={18}/></span></Link>
              <div className="dl-home-pick-meta"><span>{product.category.toUpperCase()} / {product.slides} SLIDES</span><strong>${product.price}</strong></div>
              <h3><Link href={`/templates/${product.slug}`}>{product.name}</Link></h3><p>{product.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dl-home-studio"><div className="dl-studio-glyph">D<span>/</span>L</div><div><span className="dl-eyebrow">04 / THE DECKLUMA POINT OF VIEW</span><h2>Clarity is a<br/><em>creative decision.</em></h2><p>We believe the best presentation design is more than decoration. It creates rhythm, hierarchy and a point of view — so the message stays with the room after the screen goes dark.</p><Link href="/about" className="dl-text-link">Step inside the studio <ArrowUpRight size={15}/></Link></div><div className="dl-studio-principles"><span>THE DESIGN CODE</span><b>01 / PURPOSE BEFORE EFFECT</b><b>02 / MOTION WITH MEANING</b><b>03 / FLEXIBILITY BY DESIGN</b></div></section>
      <SiteFooter/>
    </main>
  );
}
