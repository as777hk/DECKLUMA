import type { Metadata } from "next";
import Storefront from "@/components/Storefront";

export const metadata: Metadata = {
  title: "Editable PowerPoint Templates",
  description: "Thoughtful presentation systems for sharper stories, clearer thinking and work that deserves to be remembered.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <Storefront />;
}
