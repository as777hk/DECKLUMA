import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about the Deckluma 25-deck library, preview formats, price display and current storefront availability.",
  alternates: { canonical: "/faq" },
};

const sections = [
  { label: "THE LIBRARY", items: [
    ["How many presentation systems are in the library?", "The redesigned library replaces the previous catalogue with 25 deck concepts across six disciplines: Motion HUD, Pitch & Startup, Corporate & Finance, Strategy & Consulting, Creative & Brand, and Tech & SaaS."],
    ["How many slides does each deck include?", "The reference catalogue lists deck sizes between 26 and 48 slides. Slide counts and supported formats are shown on each individual product page."],
    ["Which formats are listed?", "Depending on the deck, the reference catalogue lists PowerPoint (PPTX), Keynote (KEY) and Google Slides (SLIDES). Check the individual product page for its format availability."],
    ["Can I inspect the deck before choosing it?", "Yes. The catalogue includes a quick inspector with four visual preview scenes. Each product page also has a larger slide-preview area."],
  ]},
  { label: "PRICING & LICENSING", items: [
    ["What are the listed prices?", "The current reference prices range from $38 to $59 USD per deck. The Studio / Commercial option is displayed at $30 above the Personal option. Final commercial terms still need to be published."],
    ["What is the difference between Personal and Studio?", "The interface currently presents Personal for your own presentations and internal use, and Studio / Commercial for client work and commercial projects. These are draft descriptions until the final license is approved."],
    ["Can I purchase and download a deck right now?", "Not yet. The site is currently a storefront and preview experience. Checkout, payment processing and secure master-file delivery have not been connected. Adding an item to your bag does not charge your card."],
  ]},
  { label: "FILES & SUPPORT", items: [
    ["Are the preview slides the finished PowerPoint masters?", "No. The site currently renders visual preview concepts for each deck. The source PPTX, Keynote and Google Slides master files still need to be created, quality-checked and securely delivered before sales launch."],
    ["Will I be able to access my purchases from an account?", "The account area is still a preview. Authentication, order history and secure downloads will be added as part of the production commerce setup."],
    ["Where can I read the current terms?", "The License and Terms pages are draft information pages, not a final legal agreement. They must be completed before checkout is enabled."],
  ]},
];

export default function FAQPage() {
  return (
    <main className="dl-site-shell">
      <SiteHeader active=""/>
      <section className="dl-info-hero"><span className="dl-eyebrow"><i/> HELP DESK / ISSUE 001</span><h1>Good to<br/><em>know.</em></h1><p>Clear answers about the Deckluma library, preview experience, pricing and what is currently available.</p><div><span>QUESTIONS / ANSWERS</span><span>25 DECK CONCEPTS / 06 DISCIPLINES</span></div></section>
      <section className="dl-info-content">
        {sections.map((section,index)=><div className="dl-info-group" key={section.label}><div className="dl-info-label"><span>0{index+1}</span><h2>{section.label}</h2></div><div className="dl-info-items">{section.items.map(([question,answer])=><details key={question}><summary>{question}<b>+</b></summary><p>{answer}</p></details>)}</div></div>)}
        <div className="dl-info-notice"><b>BEFORE YOU PURCHASE</b><p>Deckluma is currently showing product concepts and preview renderings. The source presentation masters, final license and payment flow are not yet live.</p><Link href="/license">Review the draft licensing information <ArrowUpRight size={14}/></Link></div>
      </section>
      <section className="dl-collections-end"><div><span className="dl-eyebrow">YOUR NEXT DECK STARTS HERE</span><h2>Find a system<br/><em>for the story.</em></h2></div><Link href="/templates" className="dl-primary-button">Explore all 25 decks <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
