import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots{
 const base=process.env.APP_URL||"https://deckluma-marketplace-hk777.vercel.app";
 return {rules:{userAgent:"*",allow:"/",disallow:["/admin"]},sitemap:base+"/sitemap.xml"};
}
