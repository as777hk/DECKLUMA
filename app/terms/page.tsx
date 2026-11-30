import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read Deckluma's current storefront terms and important information about the presentation-template preview experience.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="document-page wrap">
      <Link href="/" className="brand"><span className="brand-mark">D</span> DECKLUMA</Link>
      <p className="eyebrow">INFORMATION</p>
      <h1>Terms of use</h1>
      <p>This is starter text, not final legal advice or a complete commercial agreement. Add the legal entity, governing law, digital delivery rules, refund policy, privacy notice and dispute process before launch.</p>
      <p>Do not enable checkout until final terms and the payment provider's product/category approval are confirmed.</p>
      <Link href="/">← Back to storefront</Link>
    </main>
  );
}
