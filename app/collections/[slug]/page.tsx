import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const siteUrl = "https://deckluma-marketplace.vercel.app";

type Collection = {
  slug: string;
  category: (typeof products)[number]["category"];
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  audience: string;
  planningTitle: string;
  planningCopy: string;
  checklist: string[];
  faqs: { question: string; answer: string }[];
};

const collections: Collection[] = [
  {
    slug: "business-presentation-templates",
    category: "Business",
    title: "Business PowerPoint Presentation Templates",
    metaTitle: "Business Presentation Templates for PowerPoint",
    description:
      "Create clear company profiles, strategy presentations, operations playbooks and annual reviews with editable 16:9 business PowerPoint templates.",
    intro:
      "A business presentation should make the point easy to understand before the audience has to work to interpret the slides. Deckluma's business collection is designed for company overviews, strategic plans, operating models and performance reviews that need a consistent visual structure.",
    audience:
      "Use a business presentation template when preparing a company profile, leadership update, annual review, internal strategy session, operational playbook or client-facing overview. Start with the story your audience needs, then select the layouts that support that decision.",
    planningTitle: "Build the story before polishing the slides",
    planningCopy:
      "A useful company deck commonly moves from context to priorities and evidence, then closes with decisions or next steps. Keep each slide focused on one message, label metrics clearly and use the same terminology throughout the presentation.",
    checklist: [
      "State the purpose and audience near the beginning",
      "Group strategy, operating details and performance into clear sections",
      "Use consistent labels, dates and units for metrics",
      "Finish with decisions, owners or practical next steps",
    ],
    faqs: [
      {
        question: "What can I use a business PowerPoint template for?",
        answer:
          "Business templates can support company profiles, annual reviews, strategy presentations, operations playbooks, leadership updates and client presentations. Choose the slide structure that matches the meeting and the decision you need to communicate.",
      },
      {
        question: "Are the Deckluma business templates widescreen?",
        answer:
          "The current Deckluma collection is described as 16:9 widescreen and each listed business template is presented as a 53-slide editable PowerPoint system.",
      },
    ],
  },
  {
    slug: "startup-pitch-deck-templates",
    category: "Pitch Deck",
    title: "Startup Pitch Deck Templates",
    metaTitle: "Startup Pitch Deck Templates for PowerPoint",
    description:
      "Explore editable startup and investor pitch deck templates for presenting a venture, growth story or SaaS business in 16:9 PowerPoint format.",
    intro:
      "A strong pitch deck gives investors and partners a coherent view of the opportunity: what problem matters, why the solution is different, how the business can grow and what the team is asking for. Deckluma's pitch collection provides a visual starting point for shaping that story.",
    audience:
      "The collection is suited to founders preparing an early-stage pitch, teams refining an investor narrative, and SaaS companies explaining their product and growth model. Adapt the sequence to your stage and use verified company figures rather than generic placeholder claims.",
    planningTitle: "A practical pitch narrative",
    planningCopy:
      "Most investor presentations need a clear problem, solution, market context, product explanation, business model, evidence of traction, go-to-market approach, team and funding plan. Not every company needs the same emphasis, so put the strongest evidence where it answers the audience's main questions.",
    checklist: [
      "Define the customer problem and the cost of leaving it unsolved",
      "Explain the product and why the timing is relevant",
      "Support market and traction claims with sourced figures",
      "Connect the business model, growth plan and funding request",
    ],
    faqs: [
      {
        question: "What should a startup pitch deck explain?",
        answer:
          "A startup pitch deck usually explains the problem, solution, customer, market, product, business model, traction, competition, team and funding plan. The right order depends on the venture and the purpose of the meeting.",
      },
      {
        question: "Can I adapt a pitch deck template for a SaaS company?",
        answer:
          "Yes. The Deckluma pitch collection includes a SaaS fundraising presentation concept. Adapt the story to your actual product, customer metrics, revenue model and growth evidence.",
      },
    ],
  },
  {
    slug: "technology-presentation-templates",
    category: "Technology",
    title: "Technology and AI Presentation Templates",
    metaTitle: "Technology & AI PowerPoint Presentation Templates",
    description:
      "Present software products, AI workflows, platform architecture and digital transformation plans with editable technology PowerPoint templates.",
    intro:
      "Technology presentations often need to explain systems that are difficult to see: product workflows, platform components, integrations, delivery plans and technical trade-offs. A well-structured deck helps technical and non-technical audiences follow the same explanation.",
    audience:
      "Use a technology presentation for product briefings, software architecture discussions, AI automation proposals, digital transformation roadmaps, implementation planning or stakeholder updates. Match the level of detail to the people making the decision.",
    planningTitle: "Make complex systems easier to follow",
    planningCopy:
      "Introduce the business need first, then show the current state, proposed system, important components, dependencies, risks and delivery milestones. Define technical terms and distinguish what is already implemented from what is planned.",
    checklist: [
      "Connect the technical proposal to a business or user need",
      "Label architecture diagrams and explain the important data flows",
      "Separate current capabilities from roadmap items",
      "Show dependencies, risks and measurable delivery milestones",
    ],
    faqs: [
      {
        question: "What belongs in a technology presentation?",
        answer:
          "Depending on the audience, it can include the problem, product overview, system architecture, workflows, integrations, security considerations, roadmap, implementation plan and measurable outcomes.",
      },
      {
        question: "Are there templates for AI product presentations?",
        answer:
          "Yes. Deckluma's technology category includes an AI Product Automation template concept for explaining workflows, capabilities, integrations and product direction.",
      },
    ],
  },
  {
    slug: "finance-presentation-templates",
    category: "Finance",
    title: "Finance and Financial Report Presentation Templates",
    metaTitle: "Finance & Financial Report PowerPoint Templates",
    description:
      "Organize financial performance, investment analysis, forecasts and startup financial models with editable finance PowerPoint presentation templates.",
    intro:
      "Financial presentations are most useful when the audience can see the assumptions behind the numbers. Deckluma's finance collection is intended for reporting performance, explaining forecasts and presenting investment or startup financial analysis in a consistent slide format.",
    audience:
      "Use a finance deck for quarterly or annual reviews, management reporting, investment analysis, budget discussions, startup planning and forecast presentations. Replace sample content with current figures from your own approved financial records.",
    planningTitle: "Make financial information understandable",
    planningCopy:
      "Begin with the headline result, state the period and units, then explain the movements that matter. Separate historical results from forecasts, disclose important assumptions and use charts only when they make comparisons easier to read.",
    checklist: [
      "Show the reporting period, currency and units clearly",
      "Separate actual results from forecasts and scenarios",
      "Explain material changes rather than showing unexplained totals",
      "State assumptions, limitations and the source of key figures",
    ],
    faqs: [
      {
        question: "What is a financial report presentation used for?",
        answer:
          "It can summarize revenue, costs, profit, cash flow, budget performance, forecasts and business risks for leadership, clients, investors or internal teams.",
      },
      {
        question: "Can a financial presentation template be used for forecasts?",
        answer:
          "Yes. The Deckluma finance collection includes investment analysis and startup financial model concepts. Always replace illustrative content with your own documented assumptions and figures.",
      },
    ],
  },
  {
    slug: "marketing-presentation-templates",
    category: "Marketing",
    title: "Marketing Strategy and Campaign Report Templates",
    metaTitle: "Marketing Strategy & Campaign Report PowerPoint Templates",
    description:
      "Present brand strategy, marketing plans, campaign performance and agency capabilities with editable marketing PowerPoint presentation templates.",
    intro:
      "A marketing presentation should connect the audience, positioning and channel plan to measurable outcomes. Deckluma's marketing collection is designed as a starting point for brand strategy, campaign reporting and creative-agency capability presentations.",
    audience:
      "Use these presentation systems for brand planning, campaign reviews, channel strategy, client proposals, agency credentials and marketing performance updates. Keep the intended audience and business objective visible throughout the deck.",
    planningTitle: "Connect the strategy to the results",
    planningCopy:
      "A useful marketing deck explains the audience and market context, the positioning, the channel choices, the campaign plan and the measures used to evaluate performance. Report actual results with a defined timeframe and separate findings from recommendations.",
    checklist: [
      "Define the audience, positioning and campaign objective",
      "Show how each channel supports the wider strategy",
      "Report results with dates, definitions and comparable metrics",
      "Turn findings into prioritized tests and next actions",
    ],
    faqs: [
      {
        question: "What should a marketing strategy presentation include?",
        answer:
          "It commonly covers business objectives, audience insight, positioning, messaging, channels, budget assumptions, campaign roadmap and measurement. Tailor the detail to the decision-makers in the room.",
      },
      {
        question: "Can I use a template for a campaign performance report?",
        answer:
          "Yes. The Deckluma marketing category includes a Campaign Performance Report concept. Insert your actual campaign data, timeframe, channel definitions and recommendations before presenting it.",
      },
    ],
  },
];

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) {
    return {
      title: "Collection Not Found",
      robots: { index: false, follow: true },
    };
  }

  const canonical = `/collections/${collection.slug}`;
  return {
    title: collection.metaTitle,
    description: collection.description,
    alternates: { canonical },
    openGraph: {
      title: `${collection.metaTitle} | Deckluma`,
      description: collection.description,
      url: `${siteUrl}${canonical}`,
      siteName: "Deckluma",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${collection.metaTitle} | Deckluma`,
      description: collection.description,
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) notFound();

  const items = products.filter((product) => product.category === collection.category);
  const pageUrl = `${siteUrl}/collections/${collection.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: collection.title,
        description: collection.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${pageUrl}#items` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Collections", item: `${siteUrl}/templates` },
          { "@type": "ListItem", position: 3, name: collection.title, item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#items`,
        name: collection.title,
        numberOfItems: items.length,
        itemListElement: items.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/templates/${product.slug}`,
          name: product.name,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: collection.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main className="dl-collection-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader active="collections"/>

      <section className="dl-collection-detail-hero">
        <p className="eyebrow">DECKLUMA COLLECTION / {collection.category.toUpperCase()}</p>
        <h1>{collection.title}</h1>
        <p className="hero-description">{collection.intro}</p>
        <p>{collection.audience}</p>
      </section>

      <section className="dl-collection-detail-section">
        <div className="section-heading">
          <div><p className="eyebrow">EDITABLE PRESENTATION SYSTEMS</p><h2>Explore this collection.</h2></div>
          <p>{items.length} presentation templates · 16:9 widescreen · 53 slides each</p>
        </div>
        <div className="dl-collection-products-grid">
          {items.map((product, index) => (
            <article className="dl-collection-card" key={product.slug}>
              <Link href={`/templates/${product.slug}`} className="dl-collection-card-visual" style={{ background: index % 2 ? "#E8E3DA" : "#E4DED2" }}>
                <span className="dl-collection-card-tag">{product.category}</span>
                <div className={index % 3 === 1 ? "dl-collection-slide dark" : "dl-collection-slide"} style={{ ["--accent" as string]: product.accent }}>
                  <small>DECKLUMA / PRESENTATION SYSTEM</small>
                  <h3>{product.name}</h3>
                  <div className="dl-collection-slide-line" /><div className="dl-collection-slide-line short" />
                  <div className="dl-collection-slide-chart"><i /><i /><i /><i /><i /></div>
                </div>
              </Link>
              <div className="dl-collection-card-info">
                <div><h3><Link href={`/templates/${product.slug}`}>{product.name}</Link></h3><p>{product.slides} slides · 16:9</p></div>
                <strong>${product.price}</strong>
              </div>
              <div className="dl-collection-card-foot"><Link href={`/templates/${product.slug}`}>View details ↗</Link></div>
            </article>
          ))}
        </div>
      </section>

      <section className="dl-collection-detail-section">
        <h2>{collection.planningTitle}</h2>
        <p>{collection.planningCopy}</p>
        <ul>
          {collection.checklist.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="dl-collection-detail-section">
        <h2>Frequently asked questions</h2>
        <div className="dl-collection-faq-list">
          {collection.faqs.map((faq) => (
            <article key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
        <p className="fineprint">Storefront preview only. Checkout and template downloads are not yet enabled on this site.</p>
        <Link className="text-link" href="/templates">Browse all presentation templates ↗</Link>
      </section>
      <SiteFooter/>
    </main>
  );
}
