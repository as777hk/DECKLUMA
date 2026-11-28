import type {MetadataRoute} from "next";
import {products} from "@/lib/products";
export default function sitemap():MetadataRoute.Sitemap{
 const base=process.env.APP_URL||"https://deckluma-marketplace-hk777.vercel.app";
 return [{url:base,changeFrequency:"weekly",priority:1},{url:base+"/templates",changeFrequency:"weekly",priority:.9},...products.map(p=>({url:base+"/templates/"+p.slug,changeFrequency:"monthly" as const,priority:.7}))];
}
