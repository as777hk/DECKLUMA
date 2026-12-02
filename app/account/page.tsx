import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Download, ReceiptText } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Your Deckluma Library",
  robots: { index: false, follow: true },
};

export default function AccountPage() {
  return (
    <main className="dl-account-page">
      <SiteHeader/>
      <section className="dl-account-layout">
        <aside className="dl-account-sidebar"><span className="dl-page-eyebrow">YOUR DECKLUMA</span><h2>Customer<br/><em>space.</em></h2><div className="dl-account-side-links"><span className="is-current">Overview</span><span>My purchases</span><span>Downloads</span><span>Account details</span></div><Link href="/templates">Back to the shop <ArrowUpRight size={14}/></Link></aside>
        <div className="dl-account-main"><span className="dl-page-eyebrow">CUSTOMER LIBRARY / PREVIEW</span><h1>Your ideas,<br/><em>in progress.</em></h1><p>This is the planned home for your Deckluma purchases, order history and secure downloads.</p><div className="dl-account-status"><span>ACCOUNT AREA</span><strong>Not connected yet</strong><p>Sign-in, authentication, order history and download permissions will appear after the customer account system is implemented.</p></div><div className="dl-account-shortcuts"><div><BookOpen/><span>THE LIBRARY</span><strong>Browse the catalogue</strong><Link href="/templates">Find a template <ArrowUpRight size={13}/></Link></div><div><ReceiptText/><span>YOUR ORDERS</span><strong>Purchase history</strong><p>Available after checkout setup.</p></div><div><Download/><span>YOUR FILES</span><strong>Secure downloads</strong><p>Available after fulfilment setup.</p></div></div></div>
      </section>
      <SiteFooter/>
    </main>
  );
}
