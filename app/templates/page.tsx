import type { Metadata } from "next";
import Storefront from "@/components/Storefront";

export const metadata: Metadata = {
  title: "Presentation Templates",
  description: "Browse Deckluma's editable PowerPoint presentation systems for business, pitch decks, technology, finance and marketing.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return <Storefront />;
}
