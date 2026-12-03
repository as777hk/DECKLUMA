"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/products";

export default function AddToBagButton({ product, license = "personal", compact = false }: { product: Product; license?: "personal" | "studio"; compact?: boolean }) {
  const [added, setAdded] = useState(false);
  const add = () => {
    try {
      const bag = JSON.parse(window.localStorage.getItem("deckluma-bag") || "[]") as { slug: string; license: string; qty: number }[];
      const found = bag.find((item) => item.slug === product.slug && item.license === license);
      if (found) found.qty += 1;
      else bag.push({ slug: product.slug, license, qty: 1 });
      window.localStorage.setItem("deckluma-bag", JSON.stringify(bag));
      window.dispatchEvent(new Event("deckluma-cart-updated"));
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1500);
    } catch {
      setAdded(false);
    }
  };
  return <button type="button" className={compact ? "dl-add-button is-compact" : "dl-add-button"} onClick={add}>{added ? <Check size={15}/> : <ShoppingBag size={15}/>}<span>{added ? "Added to bag" : "Add to bag"}</span></button>;
}
