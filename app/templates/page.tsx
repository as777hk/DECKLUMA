import type { Metadata } from "next";
import CataloguePage from "@/components/CataloguePage";

export const metadata: Metadata = {
  title: "The 25-Deck Presentation Library",
  description: "Browse 25 motion-led presentation concepts across six disciplines. Filter by category, format and price, then inspect each deck.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return <CataloguePage />;
}
