"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import DeckSlide from "@/components/DeckSlide";

type BagItem = { slug: string; license: "personal" | "studio"; qty: number };

export default function BagPage() {
  const [items,setItems] = useState<BagItem[]>([]);
  const [ready,setReady] = useState(false);
  const [promo,setPromo] = useState("");
  const [discount,setDiscount] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(window.localStorage.getItem("deckluma-bag") || "[]") as BagItem[]); } catch { setItems([]); }
    setReady(true);
  }, []);

  const persist = (next: BagItem[]) => {
    setItems(next);
    window.localStorage.setItem("deckluma-bag",JSON.stringify(next));
    window.dispatchEvent(new Event("deckluma-cart-updated"));
  };
  const lineTotal = (item: BagItem) => {
    const deck = products.find((product)=>product.slug===item.slug);
    return deck ? (deck.price + (item.license==="studio"?30:0))*item.qty : 0;
  };
  const subtotal = useMemo(()=>items.reduce((sum,item)=>sum+lineTotal(item),0),[items]);
  const total = discount ? Math.round(subtotal*0.8) : subtotal;

  const changeQty = (index:number,delta:number) => {
    const next = [...items];
    next[index] = {...next[index],qty:next[index].qty+delta};
    if (next[index].qty < 1) next.splice(index,1);
    persist(next);
  };
  const remove = (index:number) => persist(items.filter((_,i)=>i!==index));

  return (
    <main className="dl-site-shell">
      <SiteHeader active=""/>
      <section className="dl-bag-page">
        <div className="dl-eyebrow"><i/> YOUR SELECTION / BAG</div>
        <div className="dl-bag-heading"><h1>Good ideas<br/><em>start here.</em></h1><p>{items.reduce((sum,item)=>sum+item.qty,0)} items in your bag. Review your deck and license selection before proceeding.</p></div>
        {!ready ? <div className="dl-bag-empty">Loading your bag…</div> : items.length===0 ? <div className="dl-bag-empty"><ShoppingBag size={26}/><h2>Your bag is empty.</h2><p>Explore the library and find a system for your next presentation.</p><Link href="/templates" className="dl-primary-button">Explore 25 decks <ArrowUpRight size={15}/></Link></div> : <div className="dl-bag-layout">
          <div className="dl-bag-items">{items.map((item,index)=>{
            const deck = products.find((product)=>product.slug===item.slug);
            if (!deck) return null;
            const price = deck.price + (item.license==="studio"?30:0);
            return <article className="dl-bag-item" key={item.slug+"-"+item.license}>
              <Link href={`/templates/${deck.slug}`} className="dl-bag-item-art"><DeckSlide deck={deck} compact/></Link>
              <div className="dl-bag-item-info"><span>{deck.category.toUpperCase()} / {deck.slides} SLIDES</span><h2><Link href={`/templates/${deck.slug}`}>{deck.name}</Link></h2><p>{item.license==="studio"?"Studio / Commercial":"Personal"} license</p><div className="dl-bag-item-actions"><div className="dl-qty"><button type="button" onClick={()=>changeQty(index,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><b>{item.qty}</b><button type="button" onClick={()=>changeQty(index,1)} aria-label="Increase quantity"><Plus size={13}/></button></div><button type="button" className="dl-remove-item" onClick={()=>remove(index)}><Trash2 size={13}/> Remove</button></div></div>
              <strong className="dl-bag-item-price">${price*item.qty}</strong>
            </article>;
          })}</div>
          <aside className="dl-bag-summary"><span className="dl-eyebrow">ORDER SUMMARY</span><div><span>Subtotal</span><b>${subtotal} USD</b></div>{discount&&<div><span>Promo / LUMA20</span><b>−${Math.round(subtotal*.2)} USD</b></div>}<div className="dl-bag-total"><span>Total</span><strong>${total} USD</strong></div><form onSubmit={(event)=>{event.preventDefault();setDiscount(promo.trim().toUpperCase()==="LUMA20");}}><label htmlFor="dl-promo">PROMO CODE</label><div><input id="dl-promo" value={promo} onChange={(event)=>setPromo(event.target.value)} placeholder="Enter code"/><button type="submit">Apply</button></div></form><button type="button" disabled className="dl-checkout-disabled">Checkout unavailable</button><p>Payment and master-file delivery are not connected yet. Your bag is stored locally in this browser; no payment will be taken.</p><Link href="/templates" className="dl-text-link">Continue browsing <ArrowUpRight size={14}/></Link></aside>
        </div>}
      </section>
      <SiteFooter/>
    </main>
  );
}
