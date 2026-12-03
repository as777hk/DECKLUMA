import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Current Deckluma storefront status and draft terms for the presentation preview experience.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="dl-site-shell">
      <SiteHeader/>
      <section className="dl-info-hero"><span className="dl-eyebrow"><i/> INFORMATION / 02 — TERMS</span><h1>Clear terms.<br/><em>Better work.</em></h1><p>These notes describe the current preview experience. They are not a final purchase agreement or legal advice.</p><div><span>STOREFRONT PREVIEW</span><span>UPDATED / 2026</span></div></section>
      <section className="dl-legal-content"><div className="dl-info-notice"><b>STARTER TEXT — FINAL TERMS REQUIRED BEFORE SALES</b><p>The site currently displays 25 deck concepts and preview renderings. Checkout and secure presentation-master delivery are not active.</p></div><h2>Product previews</h2><p>Product pages show illustrative slide scenes, metadata and indicative pricing based on the supplied reference. They do not represent final downloadable PPTX, Keynote or Google Slides files.</p><h2>Pricing and bag</h2><p>The bag stores selections locally in the current browser. Adding, removing or changing an item does not create an order or charge a payment method. Pricing and licensing descriptions remain subject to the final published agreement.</p><h2>Purchases and downloads</h2><p>No payment is collected and no source deck is delivered through the current preview site. A live payment provider, verified order processing and secure file delivery must be connected before the checkout process is activated.</p><h2>Final policies</h2><p>Before commercial launch, the legal entity, governing law, privacy notice, refund policy, digital delivery rules, support channels and dispute procedure must be published.</p><Link href="/faq" className="dl-text-link">Read the frequently asked questions <ArrowUpRight size={14}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
