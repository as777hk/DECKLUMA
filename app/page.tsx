import type { Metadata } from "next";
import Storefront from "@/components/Storefront";

export const metadata: Metadata = {
  title: "Motion-Led Presentation Systems",
  description: "25 distinctive presentation concepts across six creative disciplines. Find your visual language and present with intent.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <Storefront />;
}
