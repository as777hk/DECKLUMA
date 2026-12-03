"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";

const links = [
  { href: "/", label: "Studio", key: "home" },
  { href: "/templates", label: "All decks", key: "shop" },
  { href: "/collections", label: "Collections", key: "collections" },
  { href: "/license", label: "Licensing", key: "license" },
  { href: "/about", label: "About", key: "about" },
];

export function SiteHeader({ active = "" }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const saved = window.localStorage.getItem("deckluma-theme");
    const isDark = saved ? saved === "dark" : true;
    root.classList.toggle("dark", isDark);
    setDark(isDark);
    const syncCart = () => {
      try {
        const items = JSON.parse(window.localStorage.getItem("deckluma-bag") || "[]") as { qty?: number }[];
        setCount(items.reduce((sum, item) => sum + (item.qty || 0), 0));
      } catch { setCount(0); }
    };
    syncCart();
    window.addEventListener("deckluma-cart-updated", syncCart);
    window.addEventListener("storage", syncCart);
    return () => {
      window.removeEventListener("deckluma-cart-updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("deckluma-theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <>
      <div className="dl-topline"><span>DECKLUMA / MOTION-LED PRESENTATION STUDIO</span><span>ISSUE 001 <i/> DESIGNED TO MOVE IDEAS FORWARD</span></div>
      <header className="dl-header">
        <Link href="/" className="dl-brand" aria-label="Deckluma home">
          <span className="dl-brand-symbol"><i/><i/><i/></span><span>DECKLUMA</span>
        </Link>
        <nav className={open ? "dl-nav is-open" : "dl-nav"} aria-label="Main navigation">
          {links.map((item) => <Link key={item.key} href={item.href} className={active === item.key ? "is-active" : ""} onClick={() => setOpen(false)}>{item.label}</Link>)}
        </nav>
        <div className="dl-header-actions">
          <button type="button" className="dl-theme-toggle" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>{dark ? <Sun size={15}/> : <Moon size={15}/>}</button>
          <Link className="dl-bag-link" href="/bag"><ShoppingBag size={15}/><span>Bag</span><b>{count}</b></Link>
        </div>
        <button className="dl-menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X size={19}/> : <Menu size={19}/>}</button>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="dl-footer">
      <div className="dl-footer-main">
        <div className="dl-footer-brand"><Link href="/" className="dl-brand"><span className="dl-brand-symbol"><i/><i/><i/></span><span>DECKLUMA</span></Link><p>Presentation systems with<br/>a point of view.</p><span>PRESENT WITH INTENT.</span></div>
        <div className="dl-footer-col"><b>THE LIBRARY</b><Link href="/templates">All 25 decks</Link><Link href="/collections">Six collections</Link><Link href="/license">Licensing</Link></div>
        <div className="dl-footer-col"><b>THE STUDIO</b><Link href="/about">About Deckluma</Link><Link href="/faq">FAQs</Link><Link href="/account">Your library</Link></div>
        <div className="dl-footer-col"><b>INFORMATION</b><Link href="/terms">Terms of use</Link><Link href="/license">License guide</Link><Link href="/bag">Shopping bag</Link></div>
      </div>
      <div className="dl-footer-bottom"><span>© 2026 DECKLUMA STUDIO</span><span>25 DECKS / 06 DISCIPLINES / 16:9</span><span>ISSUE 001 — 2026</span></div>
    </footer>
  );
}
