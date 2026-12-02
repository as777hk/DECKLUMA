"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home", key: "home" },
  { href: "/templates", label: "Shop", key: "shop" },
  { href: "/collections", label: "Collections", key: "collections" },
  { href: "/about", label: "Our studio", key: "about" },
  { href: "/faq", label: "FAQ", key: "faq" },
];

export function SiteHeader({ active = "" }: { active?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="dl-page-topline">
        <span>THE DECKLUMA PRESENTATION LIBRARY</span>
        <span>EDITABLE POWERPOINT SYSTEMS <i /> PRESENT WITH INTENT</span>
      </div>
      <header className="dl-page-header">
        <Link href="/" className="dl-brand" aria-label="Deckluma home">
          <span className="dl-brand-mark">d<span>.</span></span><span>DECKLUMA</span>
        </Link>
        <nav className={open ? "dl-page-nav is-open" : "dl-page-nav"} aria-label="Main navigation">
          {links.map((item) => (
            <Link key={item.key} href={item.href} className={active === item.key ? "is-active" : ""} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="dl-page-header-side">
          <Link href="/account">Your library <ArrowUpRight size={13}/></Link>
        </div>
        <button className="dl-page-menu" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
          {open ? <X size={19}/> : <Menu size={19}/>}
        </button>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="dl-page-footer">
      <div className="dl-page-footer-main">
        <div className="dl-page-footer-brand">
          <Link href="/" className="dl-brand"><span className="dl-brand-mark">d<span>.</span></span><span>DECKLUMA</span></Link>
          <p>Thoughtful presentation systems<br/>for ideas worth sharing.</p>
          <span className="dl-page-footer-tag">PRESENT WITH INTENT.</span>
        </div>
        <div className="dl-page-footer-col"><span>EXPLORE</span><Link href="/templates">All templates</Link><Link href="/collections">Collections</Link><Link href="/about">Our studio</Link></div>
        <div className="dl-page-footer-col"><span>SUPPORT</span><Link href="/faq">Frequently asked questions</Link><Link href="/account">Customer account</Link><Link href="/license">Template license</Link></div>
        <div className="dl-page-footer-col"><span>INFORMATION</span><Link href="/terms">Terms of use</Link><a href="mailto:studio@deckluma.example">Contact the studio</a></div>
      </div>
      <div className="dl-page-footer-bottom"><span>© 2026 DECKLUMA STUDIO</span><span>BUILT FOR IDEAS THAT MOVE THINGS FORWARD.</span><span>ISSUE 001 / 2026</span></div>
    </footer>
  );
}
