import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read current Deckluma storefront information and important terms for the presentation-template preview.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="dl-document-page"><SiteHeader/><section className="dl-document-layout"><span className="dl-page-eyebrow">INFORMATION / 02</span><h1>Terms of<br/><em>use.</em></h1><p className="dl-document-lead">The current storefront is a product preview. These notes are not a final purchase agreement.</p><div className="dl-document-notice">STARTER TEXT — NOT LEGAL ADVICE</div><h2>Current site status</h2><p>The Deckluma storefront currently displays presentation product concepts and catalogue information. Payment checkout, order processing and secure file delivery are not enabled.</p><h2>Final terms required before sales</h2><p>Before launch, publish the legal entity, governing law, digital delivery rules, refund policy, privacy notice, customer support process and dispute procedure.</p><h2>Purchases and downloads</h2><p>No payment is collected and no template download is issued through the current preview site. Do not enable checkout until the final terms and payment provider requirements are confirmed.</p><Link href="/faq">Read the frequently asked questions ↗</Link></section><SiteFooter/></main>
  );
}
