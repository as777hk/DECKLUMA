import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Presentation License",
  description: "Review the current draft license information for Deckluma presentation systems.",
  alternates: { canonical: "/license" },
};

export default function LicensePage() {
  return (
    <main className="dl-site-shell">
      <SiteHeader active="license"/>
      <section className="dl-info-hero"><span className="dl-eyebrow"><i/> INFORMATION / 01 — LICENSING</span><h1>Use with<br/><em>intention.</em></h1><p>The license should make permitted uses clear before a template is purchased or used in client work.</p><div><span>PERSONAL / STUDIO</span><span>DRAFT POLICY — NOT FINAL</span></div></section>
      <section className="dl-legal-content"><div className="dl-info-notice"><b>DRAFT POLICY — NOT A FINAL COMMERCIAL LICENSE</b><p>Checkout remains unavailable until the final legal license, digital delivery terms and refund conditions have been reviewed and published.</p></div><h2>Personal use</h2><p>The storefront currently describes the Personal option as suitable for an individual's own presentations and internal use. Permitted uses, user seats, sharing rights and modification rules must be confirmed in the final license.</p><h2>Studio / commercial use</h2><p>The Studio option is displayed for client work and commercial projects. The scope of client delivery, seat limits, end-client rights and restrictions on redistribution will be specified in the final license before sales begin.</p><h2>Redistribution and resale</h2><p>Do not resell, redistribute or repackage a Deckluma presentation concept or master file as a competing template product unless an executed written license expressly permits it.</p><h2>Price display</h2><p>The redesigned catalogue follows the supplied reference pricing: $38–$59 USD per deck, with Studio / Commercial shown at an additional $30. These prices do not create a purchase agreement while checkout is disabled.</p><Link href="/faq" className="dl-text-link">Read the frequently asked questions <ArrowUpRight size={14}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
