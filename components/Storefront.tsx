import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const collectionLinks = [
  { slug: "business-presentation-templates", number: "01", title: "Business & corporate", copy: "Company stories, strategy and operations.", art: "business" },
  { slug: "startup-pitch-deck-templates", number: "02", title: "Startup & pitch decks", copy: "Investor narratives and venture launches.", art: "pitch" },
  { slug: "technology-presentation-templates", number: "03", title: "Technology & AI", copy: "Products, platforms and transformation.", art: "tech" },
  { slug: "finance-presentation-templates", number: "04", title: "Finance & analytics", copy: "Performance, forecasts and investment.", art: "finance" },
  { slug: "marketing-presentation-templates", number: "05", title: "Marketing & creative", copy: "Brand direction and campaign stories.", art: "marketing" },
];

function HomeArtwork({ label, index }: { label: string; index: number }) {
  return (
    <div className={`dl-home-artwork dl-home-artwork-${index % 3}`}>
      <span className="dl-home-artwork-kicker">DECKLUMA / PRESENTATION SYSTEM</span>
      <div className="dl-home-artwork-main"><small>{["THE NEXT CHAPTER", "A CLEARER PICTURE", "MAKE THE CASE"][index % 3]}</small><strong>{label}</strong></div>
      <div className="dl-home-artwork-lines"><i/><i/><i/></div>
      <div className="dl-home-artwork-footer"><span>EDITABLE / WIDESCREEN</span><b>01—53</b></div>
    </div>
  );
}

export default function Storefront() {
  const picks = [products[3], products[6], products[9]];
  return (
    <main className="dl-home">
      <SiteHeader active="home"/>
      <section className="dl-home-hero">
        <div className="dl-home-hero-copy">
          <span className="dl-page-eyebrow"><i/> PRESENTATION DESIGN, WITH INTENTION</span>
          <h1>Make your<br/>next idea <em>matter.</em></h1>
          <p>Thoughtful PowerPoint systems for sharper stories, clearer thinking and work that deserves to be remembered.</p>
          <div className="dl-home-hero-actions"><Link className="dl-page-button" href="/templates">Explore the library <ArrowUpRight size={16}/></Link><Link className="dl-home-text-link" href="/collections">Find your discipline <ArrowRight size={15}/></Link></div>
          <div className="dl-home-hero-meta"><span>15 CURATED SYSTEMS</span><span>795 EDITABLE SLIDES</span><span>16:9 FORMAT</span></div>
        </div>
        <div className="dl-home-hero-visual">
          <div className="dl-home-visual-note">FIELD NOTE / 001</div>
          <div className="dl-home-visual-back"><span>02 / STRATEGY</span><div><i/><i/><i/><i/></div></div>
          <div className="dl-home-visual-front">
            <div className="dl-home-visual-top"><span>DECKLUMA / VENTURE SERIES</span><span>01 — 53</span></div>
            <div className="dl-home-visual-heading"><small>THE INVESTOR STORY</small><strong>Build a case<br/>for what’s <em>next.</em></strong></div>
            <div className="dl-home-visual-bottom"><span>VISION / MOMENTUM / GROWTH</span><span>2026</span></div>
            <div className="dl-home-visual-orbit"><i/><i/><i/></div>
          </div>
          <div className="dl-home-visual-stamp"><span>THE PRESENTATION EDIT</span><strong>VOL.<br/>01</strong></div>
          <div className="dl-home-visual-caption">IDEAS, MADE VISIBLE. <span>FIG. 001</span></div>
        </div>
      </section>
      <section className="dl-home-proof"><div><strong>15</strong><span>ORIGINAL SYSTEMS</span></div><i/><div><strong>795</strong><span>EDITABLE SLIDES</span></div><i/><div><strong>05</strong><span>CREATIVE DISCIPLINES</span></div><i/><div><strong>16:9</strong><span>WIDESCREEN FORMAT</span></div></section>

      <section className="dl-home-collections">
        <div className="dl-home-section-head"><div><span className="dl-page-eyebrow">01 / THE COLLECTIONS</span><h2>One library.<br/><em>Five disciplines.</em></h2></div><div><p>Different challenges call for different ways of thinking. Start with the kind of story you need to tell.</p><Link href="/collections">Explore all collections <ArrowUpRight size={14}/></Link></div></div>
        <div className="dl-home-collection-list">
          {collectionLinks.map((item) => (
            <Link href={`/collections/${item.slug}`} className="dl-home-collection-row" key={item.slug}>
              <span className="dl-home-collection-num">{item.number}</span><div><strong>{item.title}</strong><small>{item.copy}</small></div><span className={`dl-home-collection-symbol ${item.art}`}>{["B","P","T","F","M"][Number(item.number)-1]}</span><ArrowUpRight className="dl-home-collection-arrow" size={21}/>
            </Link>
          ))}
        </div>
      </section>

      <section className="dl-home-feature">
        <div className="dl-home-feature-art">
          <div className="dl-home-feature-paper"><span>DECKLUMA / EDITOR'S SELECTION</span><small>VENTURE / 001</small><strong>The next chapter<br/>starts with a <em>story.</em></strong><div className="dl-home-feature-chart"><i/><i/><i/><i/><i/><i/><i/></div><div className="dl-home-feature-paper-foot"><span>MARKET / MOMENTUM / OPPORTUNITY</span><b>2026</b></div></div>
          <div className="dl-home-feature-bubble"><strong>53</strong><span>EDITABLE<br/>SLIDES</span></div>
        </div>
        <div className="dl-home-feature-copy"><span className="dl-page-eyebrow">02 / EDITOR'S PICK</span><p className="dl-home-feature-label">FOR THE NEXT BIG CONVERSATION</p><h2>Give your big idea<br/>a <em>better story.</em></h2><p>A structured pitch narrative for founders and teams who need to make the opportunity clear — from the opening insight to the ask.</p><div className="dl-home-feature-meta"><span>VENTURE LAUNCH PITCH</span><strong>$22 USD</strong></div><Link href={`/templates/${products[3].slug}`} className="dl-page-button dl-page-button-light">View the featured system <ArrowUpRight size={15}/></Link></div>
      </section>

      <section className="dl-home-picks">
        <div className="dl-home-section-head"><div><span className="dl-page-eyebrow">03 / A FEW PLACES TO START</span><h2>Find the right<br/><em>way to tell it.</em></h2></div><div><p>Explore a few systems selected from the Deckluma library. Every product has its own detail page.</p><Link href="/templates">Browse all 15 systems <ArrowUpRight size={14}/></Link></div></div>
        <div className="dl-home-picks-grid">
          {picks.map((product, index) => (
            <article key={product.slug} className="dl-home-pick">
              <Link className="dl-home-pick-visual" href={`/templates/${product.slug}`}><span>0{index+1}</span><HomeArtwork label={product.name} index={index}/><b><ArrowUpRight size={18}/></b></Link>
              <div className="dl-home-pick-meta"><span>{product.category.toUpperCase()} / {product.slides} SLIDES</span><strong>${product.price}</strong></div>
              <h3><Link href={`/templates/${product.slug}`}>{product.name}</Link></h3>
              <p>{product.description}</p>
              <Link className="dl-home-pick-link" href={`/templates/${product.slug}`}>Explore template <ArrowRight size={14}/></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="dl-home-studio">
        <div className="dl-home-studio-mark">d<span>.</span></div><div><span className="dl-page-eyebrow">04 / THE DECKLUMA POINT OF VIEW</span><h2>Less noise.<br/><em>More meaning.</em></h2><p>Great presentations don’t happen by adding more. They happen when every slide has a reason to exist. Deckluma gives your thinking a considered structure — so your message gets the attention it deserves.</p><Link href="/about">Discover our approach <ArrowUpRight size={15}/></Link></div><div className="dl-home-studio-note"><span>OUR DESIGN PRINCIPLES</span><b>01 — Clarity before decoration</b><b>02 — Structure with flexibility</b><b>03 — Details with purpose</b></div>
      </section>
      <SiteFooter/>
    </main>
  );
}
