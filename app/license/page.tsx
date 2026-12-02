import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Template License",
  description: "Important draft information about intended use of Deckluma presentation templates.",
  alternates: { canonical: "/license" },
};

export default function LicensePage() {
  return (
    <main className="dl-document-page"><SiteHeader/><section className="dl-document-layout"><span className="dl-page-eyebrow">INFORMATION / 01</span><h1>Template<br/><em>license.</em></h1><p className="dl-document-lead">A clear license should explain what you can do with a presentation system before you use it.</p><div className="dl-document-notice">DRAFT POLICY — NOT A FINAL COMMERCIAL LICENSE</div><h2>What this page currently says</h2><p>This page is a draft policy placeholder. Before commercial sales, it must be replaced with a complete, reviewed license that clearly states personal use, commercial use, client work, redistribution, modification and seat limits.</p><h2>Redistribution</h2><p>Do not resell, redistribute or repackage a Deckluma template as a competing template product unless a final written license expressly permits it.</p><h2>Before launch</h2><p>Checkout should remain disabled until the final license, product delivery terms and refund conditions are published.</p><Link href="/faq">Read the frequently asked questions ↗</Link></section><SiteFooter/></main>
  );
}
