import type { Metadata } from "next";
import CataloguePage from "@/components/CataloguePage";

export const metadata: Metadata = {
  title: "Presentation Template Catalogue",
  description: "Browse all Deckluma editable PowerPoint presentation systems. Filter business, pitch deck, technology, finance and marketing templates.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return <CataloguePage />;
}
