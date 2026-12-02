import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Our Studio",
  description: "Discover the Deckluma point of view: thoughtful presentation systems built around clarity, structure and purposeful design.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="dl-about-page">
      <SiteHeader active="about"/>
      <section className="dl-about-hero">
        <span className="dl-page-eyebrow">THE DECKLUMA POINT OF VIEW / EST. FOR IDEAS</span>
        <h1>Good ideas deserve<br/>a <em>clearer stage.</em></h1>
        <div className="dl-about-hero-bottom"><p>Deckluma is a presentation design library built around one simple belief: when the structure is right, the message can do its best work.</p><span>01 — CLARITY<br/>02 — STRUCTURE<br/>03 — INTENTION</span></div>
        <div className="dl-about-hero-art"><div className="dl-about-sheet dl-about-sheet-back"><span>IDEAS / IN PROGRESS</span><i/><i/><i/></div><div className="dl-about-sheet dl-about-sheet-front"><small>DECKLUMA / DESIGN PRINCIPLE 001</small><strong>Make every<br/>slide <em>matter.</em></strong><span>LESS NOISE. MORE MEANING.</span></div><span className="dl-about-art-note">A SYSTEM FOR<br/>CLEAR THINKING ↗</span></div>
      </section>
      <section className="dl-about-manifesto">
        <span className="dl-page-eyebrow">WHY WE EXIST</span>
        <div><h2>Not more slides.<br/><em>More thoughtful ones.</em></h2><p>Presentations are often where important decisions happen. Yet the work of shaping a clear story can get lost in formatting, inconsistent layouts and starting from a blank page. Deckluma brings structure to that process with editable systems designed to help people focus on the idea, the evidence and the next step.</p></div>
      </section>
      <section className="dl-about-principles">
        <div className="dl-about-principles-head"><span className="dl-page-eyebrow">THE DESIGN PRINCIPLES</span><h2>A little less.<br/><em>A lot clearer.</em></h2></div>
        <div className="dl-about-principle-list">
          <article><span>01</span><div><h3>Clarity before decoration</h3><p>Every visual choice should make the message easier to understand. Ornament comes second.</p></div></article>
          <article><span>02</span><div><h3>Structure with flexibility</h3><p>A good system gives you a useful starting point without locking your story into one rigid sequence.</p></div></article>
          <article><span>03</span><div><h3>Details with purpose</h3><p>Hierarchy, spacing, labels and rhythm all work together to make complex information feel considered.</p></div></article>
        </div>
      </section>
      <section className="dl-about-cta"><div><span className="dl-page-eyebrow">YOUR NEXT IDEA STARTS HERE</span><h2>Give your thinking<br/>a <em>better format.</em></h2></div><Link href="/templates" className="dl-page-button dl-page-button-light">Explore the library <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
