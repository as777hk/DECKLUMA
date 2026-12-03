import type { Metadata } from "next";
import BagPage from "@/components/BagPage";

export const metadata: Metadata = {
  title: "Your Bag",
  description: "Review your selected Deckluma presentation decks and license options.",
  alternates: { canonical: "/bag" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <BagPage/>;
}
