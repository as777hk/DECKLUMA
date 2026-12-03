import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "The Deckluma Studio",
  description: "Discover Deckluma's approach to motion-led presentation design, visual structure and purposeful storytelling.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="dl-site-shell">
      <SiteHeader active="about"/>
      <section className="dl-info-hero"><span className="dl-eyebrow"><i/> THE DECKLUMA POINT OF VIEW</span><h1>Clarity is a<br/><em>creative decision.</em></h1><p>Deckluma is a presentation design library built around one simple belief: when structure and motion serve the message, ideas become easier to understand — and harder to forget.</p><div><span>01 / CLARITY</span><span>02 / STRUCTURE</span><span>03 / INTENTION</span></div></section>
      <section className="dl-about-manifesto"><div><span className="dl-eyebrow">WHY WE EXIST</span><h2>Not more slides.<br/><em>More meaning.</em></h2></div><p>Important conversations happen in presentations: a business case, a funding decision, a product launch or a new direction for a team. But the message can disappear inside inconsistent layouts and visual noise. Deckluma creates visual systems that give the story hierarchy, rhythm and a point of view.</p></section>
      <section className="dl-about-principles"><span className="dl-eyebrow">THE DESIGN CODE / 03 PRINCIPLES</span><div className="dl-about-principle-grid"><article><b>01</b><h3>Purpose before effect</h3><p>Animation and visual detail should clarify a thought, not distract from it.</p></article><article><b>02</b><h3>Structure with freedom</h3><p>A strong framework makes a blank page easier without restricting the story.</p></article><article><b>03</b><h3>Distinct visual logic</h3><p>Every deck needs a language of its own — from typography and color to movement.</p></article></div></section>
      <section className="dl-collections-end"><div><span className="dl-eyebrow">THE LIBRARY / ISSUE 001</span><h2>Find the system<br/><em>that fits your idea.</em></h2></div><Link href="/templates" className="dl-primary-button">Explore all 25 decks <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
