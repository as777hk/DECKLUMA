import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers3, Package, Presentation } from "lucide-react";
import { collections, products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = { title: "Studio Dashboard Preview", robots: { index: false, follow: false } };

export default function AdminPage() {
  const slides = products.reduce((total,product)=>total+product.slides,0);
  return (
    <main className="dl-site-shell">
      <SiteHeader/>
      <section className="dl-admin-modern">
        <div className="dl-eyebrow"><i/> DECKLUMA STUDIO / INTERNAL PREVIEW</div>
        <div className="dl-admin-modern-heading"><div><h1>Studio<br/><em>overview.</em></h1><p>Catalogue snapshot for the redesigned marketplace.</p></div><span>PREVIEW MODE / NO LIVE ORDER DATA</span></div>
        <div className="dl-admin-modern-stats"><article><Package/><span>DECK CONCEPTS</span><strong>{products.length.toString().padStart(2,"0")}</strong></article><article><Layers3/><span>COLLECTIONS</span><strong>{collections.length.toString().padStart(2,"0")}</strong></article><article><Presentation/><span>LISTED SLIDE COUNT</span><strong>{slides}</strong></article></div>
        <div className="dl-admin-modern-table-head"><div><span className="dl-eyebrow">THE CURRENT LIBRARY</span><h2>25 presentation concepts</h2></div><Link href="/templates">View the public library <ArrowUpRight size={14}/></Link></div>
        <div className="dl-admin-modern-list">{products.map((product,index)=><Link href={`/templates/${product.slug}`} key={product.slug}><span>{String(index+1).padStart(2,"0")}</span><div><b>{product.name}</b><small>{product.category}</small></div><small>{product.slides} slides / {product.formats.join(" · ")}</small><strong>${product.price}</strong><ArrowUpRight size={14}/></Link>)}</div>
        <div className="dl-info-notice"><b>SECURITY NOTICE / PREVIEW ONLY</b><p>This dashboard is not protected by authentication or role-based access. It does not expose live orders or manage production products. Do not use it for operations until server-side authorization and data controls are implemented.</p></div>
      </section>
      <SiteFooter/>
    </main>
  );
}
