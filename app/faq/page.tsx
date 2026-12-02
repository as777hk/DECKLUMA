import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about Deckluma presentation templates, editable PowerPoint files, file formats, licensing and current storefront availability.",
  alternates: { canonical: "/faq" },
};

const sections = [
  { label: "THE TEMPLATES", items: [
    ["What is a Deckluma presentation system?", "A structured presentation starting point with a consistent visual direction. The catalogue currently describes each listed system as a 53-slide, 16:9 widescreen PowerPoint concept."],
    ["Can I edit the slides?", "The products are intended to be editable PowerPoint systems. Before purchasing or using any file, review the final product listing and included file formats once downloads are enabled."],
    ["Which presentation formats are available?", "The catalogue is currently presented around 16:9 widescreen PowerPoint systems. Individual product pages describe the intended source and preview formats."],
  ]},
  { label: "PURCHASE & DELIVERY", items: [
    ["Can I purchase and download a template right now?", "Not yet. The current website is a storefront preview. Payment checkout, order processing and secure file downloads have not been connected, so no payment is collected and no download is issued at this time."],
    ["Will I receive a PDF preview?", "The product descriptions refer to a PDF preview as part of the intended delivery. Final included files and delivery details will be confirmed when the purchase flow is launched."],
    ["How can I access my purchased templates?", "The customer account page is currently a preview. Purchase history and secure downloads will be available after authentication and order fulfilment are implemented."],
  ]},
  { label: "LICENSE & SUPPORT", items: [
    ["Can I use a template for client or commercial work?", "The final permitted uses will be defined in the published license. The current license page is marked as a draft, so please do not rely on it as a final commercial agreement."],
    ["Can I resell or redistribute a template?", "Do not resell, redistribute or repackage a Deckluma template as a competing template product unless the final written license expressly allows it."],
    ["How can I contact Deckluma?", "Official support contact details will be published with the checkout launch. Until then, review the FAQ, license and terms pages for current storefront information."],
  ]},
];

export default function FAQPage() {
  return (
    <main className="dl-faq-page">
      <SiteHeader active="faq"/>
      <section className="dl-faq-hero"><span className="dl-page-eyebrow">A FEW USEFUL DETAILS / HELP DESK</span><h1>Good to<br/><em>know.</em></h1><p>Clear answers about the Deckluma library, the files and what is currently available.</p><div className="dl-faq-index">QUESTIONS / ANSWERS <span>ISSUE 001</span></div></section>
      <section className="dl-faq-content">
        {sections.map((section, index) => (
          <div className="dl-faq-group" key={section.label}>
            <div className="dl-faq-group-label"><span>0{index + 1}</span><h2>{section.label}</h2></div>
            <div className="dl-faq-items">{section.items.map(([question, answer]) => (
              <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>
            ))}</div>
          </div>
        ))}
        <div className="dl-faq-note"><span>BEFORE YOU PURCHASE</span><p>The current site is a storefront preview. Final support details, license terms and purchase delivery information will be published before checkout is enabled.</p><Link href="/license">Review the draft license <ArrowUpRight size={14}/></Link></div>
      </section>
      <section className="dl-faq-bottom"><h2>Ready to find your<br/><em>presentation format?</em></h2><Link href="/templates" className="dl-page-button">Explore the catalogue <ArrowUpRight size={15}/></Link></section>
      <SiteFooter/>
    </main>
  );
}
