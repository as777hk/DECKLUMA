import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Studio Dashboard Preview",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="dl-admin-page">
      <SiteHeader/>
      <section className="dl-admin-wrap"><span className="dl-page-eyebrow">DECKLUMA STUDIO / WORKSPACE PREVIEW</span><div className="dl-admin-heading"><div><h1>Studio<br/><em>overview.</em></h1><p>Catalogue snapshot for the 25-concept motion-led library.</p></div><span className="dl-admin-status">PREVIEW MODE / NO LIVE ORDER DATA</span></div><div className="dl-admin-stats"><div><span>CATALOGUE PRODUCTS</span><strong>{products.length.toString().padStart(2,"0")}</strong></div><div><span>COLLECTIONS</span><strong>06</strong></div><div><span>SLIDES IN LAUNCH SET</span><strong>891</strong></div></div><div className="dl-admin-table-head"><h2>Current catalogue</h2><Link href="/templates">View public shop <ArrowUpRight size={14}/></Link></div><div className="dl-admin-list">{products.map((product,index)=><div key={product.slug}><span className="dl-admin-index">{String(index+1).padStart(2,"0")}</span><div><strong>{product.name}</strong><small>{product.category}</small></div><span>{product.slides} slides</span><b>${product.price}</b></div>)}</div><p className="dl-admin-warning">This dashboard is a visual preview only. It is not protected by authentication or role-based access. Do not use it to manage production data until server-side authorization is implemented.</p></section>
      <SiteFooter/>
    </main>
  );
}
