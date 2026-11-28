import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title:{default:"Deckluma — Present with intent",template:"%s | Deckluma"},
  description:"Thoughtfully designed, fully editable presentation templates for business, startups, technology, finance and creative teams.",
  openGraph:{title:"Deckluma — Present with intent",description:"Premium presentation systems for ideas worth sharing.",type:"website"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
