"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { Product } from "@/lib/products";
import AddToBagButton from "@/components/AddToBagButton";

export default function ProductOffer({ product }: { product: Product }) {
  const [license,setLicense] = useState<"personal"|"studio">("personal");
  const price = product.price + (license === "studio" ? 30 : 0);
  return (
    <div className="dl-product-offer">
      <div className="dl-offer-price"><span>FROM</span><strong>${product.price}<small> USD</small></strong><i>ONE-TIME LIST PRICE</i></div>
      <div className="dl-license-choice"><span className="dl-offer-label">CHOOSE YOUR LICENSE</span>
        <button type="button" onClick={()=>setLicense("personal")} className={license==="personal"?"is-active":""}><span><b>Personal</b><small>For your own presentations and internal use</small></span><strong>${product.price}</strong></button>
        <button type="button" onClick={()=>setLicense("studio")} className={license==="studio"?"is-active":""}><span><b>Studio / Commercial</b><small>For client work and commercial projects</small></span><strong>${product.price+30}</strong></button>
      </div>
      <AddToBagButton product={product} license={license}/>
      <p className="dl-offer-note"><CheckCircle2 size={14}/> Checkout and master-file delivery are being configured. Adding to bag does not charge your card.</p>
    </div>
  );
}
