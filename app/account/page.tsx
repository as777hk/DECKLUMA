import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Download, ReceiptText, ShieldCheck } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = { title: "Your Deckluma Library", robots: { index: false, follow: true } };

export default function AccountPage() {
  return (
    <main className="dl-site-shell">
      <SiteHeader/>
      <section className="dl-account-modern">
        <aside className="dl-account-modern-side"><span className="dl-eyebrow"><i/> CUSTOMER SPACE / PREVIEW</span><h2>Your library<br/><em>starts here.</em></h2><div className="dl-account-modern-nav"><b>Overview</b><span>My purchases</span><span>Downloads</span><span>Account details</span></div><Link href="/templates" className="dl-text-link">Back to the library <ArrowUpRight size={14}/></Link></aside>
        <div className="dl-account-modern-main"><div className="dl-eyebrow">YOUR DECKLUMA / ACCOUNT AREA</div><h1>Keep your<br/><em>work together.</em></h1><p className="dl-account-modern-lead">A home for your presentation purchases, order history and secure downloads — once customer sign-in is connected.</p><div className="dl-info-notice"><b><ShieldCheck size={14}/> ACCOUNT CONNECTION PENDING</b><p>Authentication, order history and protected file access have not been implemented. This page is a visual preview only; no sign-in or purchases are available.</p></div><div className="dl-account-modern-cards"><article><BookOpen/><span>THE LIBRARY</span><b>Browse 25 deck concepts</b><Link href="/templates">Find a deck <ArrowUpRight size={13}/></Link></article><article><ReceiptText/><span>YOUR ORDERS</span><b>Purchase history</b><p>Will appear after checkout and account setup.</p></article><article><Download/><span>YOUR FILES</span><b>Secure downloads</b><p>Will appear after source files are delivered.</p></article></div></div>
      </section>
      <SiteFooter/>
    </main>
  );
}
