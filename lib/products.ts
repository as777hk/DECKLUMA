export type ProductCategory =
  | "Motion HUD"
  | "Pitch & Startup"
  | "Corporate & Finance"
  | "Strategy & Consulting"
  | "Creative & Brand"
  | "Tech & SaaS";

export type Product = {
  slug: string;
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  slides: number;
  price: number;
  formats: ("PPTX" | "KEY" | "SLIDES")[];
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  accent2: string;
  font: string;
  coverType: string;
};

export const products: Product[] = [
  { id:"aether", slug:"aether", name:"Aether HUD", category:"Motion HUD", slides:36, price:49, formats:["PPTX","KEY","SLIDES"], background:"radial-gradient(circle at 75% 25%,#0B234A,#020612)", foreground:"#F8FAFC", muted:"#94A3B8", accent:"#22D3EE", accent2:"#38BDF8", font:"Plus Jakarta Sans", coverType:"hud", description:"Flagship midnight-navy and neon-cyan HUD deck with concentric rotating rings, morphing agendas and executive telemetry." },
  { id:"chronos", slug:"chronos", name:"Chronos Kinetic", category:"Motion HUD", slides:32, price:45, formats:["PPTX","KEY"], background:"linear-gradient(135deg,#040B1A,#0D1E3A)", foreground:"#F8FAFC", muted:"#94A3B8", accent:"#38BDF8", accent2:"#22D3EE", font:"Space Grotesk", coverType:"gears", description:"Glowing cyan clock-dial timelines, interlocking counter-rotating gears and dark glassmorphic process milestones." },
  { id:"prism", slug:"prism", name:"Prism SWOT Pro", category:"Strategy & Consulting", slides:30, price:42, formats:["PPTX","KEY","SLIDES"], background:"radial-gradient(circle at 50% 50%,#151A42,#060818)", foreground:"#F8FAFC", muted:"#A5B4FC", accent:"#60A5FA", accent2:"#34D399", font:"Plus Jakarta Sans", coverType:"swot", description:"Deep-indigo strategy deck centered on four luminous neon SWOT petals and clear strategic matrices." },
  { id:"pulse360", slug:"pulse360", name:"Pulse Revenue 360", category:"Corporate & Finance", slides:42, price:54, formats:["PPTX","SLIDES"], background:"linear-gradient(150deg,#030B1C,#091F40)", foreground:"#F8FAFC", muted:"#94A3B8", accent:"#22D3EE", accent2:"#3B82F6", font:"Plus Jakarta Sans", coverType:"spline", description:"Electric-blue spline charts, rising dashboard bars and quarterly year-over-year revenue variance layouts." },
  { id:"nexus", slug:"nexus", name:"Nexus Org Flow", category:"Motion HUD", slides:28, price:39, formats:["PPTX","KEY","SLIDES"], background:"radial-gradient(circle at 20% 20%,#0A2244,#030712)", foreground:"#F8FAFC", muted:"#94A3B8", accent:"#22D3EE", accent2:"#818CF8", font:"Space Grotesk", coverType:"network", description:"Glowing hollow cyan network nodes, cascading organization charts and radial hub-and-spoke ecosystem diagrams." },
  { id:"telemetry", slug:"telemetry", name:"Telemetry HUD X", category:"Tech & SaaS", slides:40, price:52, formats:["PPTX","KEY"], background:"linear-gradient(145deg,#050B14,#0C1C2E)", foreground:"#F8FAFC", muted:"#94A3B8", accent:"#22D3EE", accent2:"#C084FC", font:"JetBrains Mono", coverType:"gauges", description:"A 2×2 grid of neon KPI sparkline frames paired with sweeping radial gauges for SaaS and operations reviews." },
  { id:"mckinley", slug:"mckinley", name:"McKinley Waterfall", category:"Strategy & Consulting", slides:48, price:59, formats:["PPTX","SLIDES"], background:"#FFFFFF", foreground:"#0F294A", muted:"#475569", accent:"#0D9488", accent2:"#0F294A", font:"Plus Jakarta Sans", coverType:"waterfall", description:"Executive board deck with navy and teal EBITDA waterfall bridges, action titles and crisp consulting layouts." },
  { id:"vanguard", slug:"vanguard", name:"Vanguard Series A", category:"Pitch & Startup", slides:34, price:49, formats:["PPTX","KEY","SLIDES"], background:"radial-gradient(circle at 80% 15%,#1E1438,#09090B)", foreground:"#FAFAFA", muted:"#A1A1AA", accent:"#A78BFA", accent2:"#F59E0B", font:"Plus Jakarta Sans", coverType:"rings", description:"Obsidian fundraising deck featuring violet and amber TAM-SAM-SOM rings and ARR traction storytelling." },
  { id:"titanium", slug:"titanium", name:"Keynote Titanium", category:"Tech & SaaS", slides:38, price:55, formats:["KEY","PPTX"], background:"linear-gradient(160deg,#18181B,#000000)", foreground:"#FAFAFA", muted:"#A1A1AA", accent:"#38BDF8", accent2:"#E4E4E7", font:"Plus Jakarta Sans", coverType:"bento", description:"Apple-inspired dark titanium bento grid with hardware-chip silhouettes and bold specification tiles." },
  { id:"maison", slug:"maison", name:"Maison Editorial", category:"Creative & Brand", slides:32, price:46, formats:["KEY","PPTX","SLIDES"], background:"#F7F4EF", foreground:"#1C1917", muted:"#78716C", accent:"#A65D43", accent2:"#1C1917", font:"Playfair Display", coverType:"editorial", description:"Warm-ivory luxury magazine layouts with expressive serif headlines, Pantone swatches and editorial arch framing." },
  { id:"kinetix", slug:"kinetix", name:"Kinetix Brutalist", category:"Creative & Brand", slides:26, price:38, formats:["KEY","PPTX"], background:"#09090B", foreground:"#FFFFFF", muted:"#A1A1AA", accent:"#D9FF00", accent2:"#FFFFFF", font:"Space Grotesk", coverType:"brutal", description:"Acid-lime and pitch-black neo-brutalist system with oversized Swiss numerals and sharp diagonal movement." },
  { id:"emerald", slug:"emerald", name:"Emerald FinTech", category:"Corporate & Finance", slides:44, price:54, formats:["PPTX","SLIDES"], background:"radial-gradient(circle at 75% 20%,#0B3328,#061814)", foreground:"#ECFDF5", muted:"#6EE7B7", accent:"#10B981", accent2:"#34D399", font:"Plus Jakarta Sans", coverType:"donut", description:"Institutional forest-green FinTech deck with emerald segmented charts and cohort-retention heatmaps." },
  { id:"draftsman", slug:"draftsman", name:"Draftsman CAD", category:"Tech & SaaS", slides:30, price:44, formats:["PPTX","SLIDES"], background:"#0A2463", foreground:"#FFFFFF", muted:"#93C5FD", accent:"#38BDF8", accent2:"#FACC15", font:"JetBrains Mono", coverType:"cad", description:"Architectural cyanotype blueprint with technical grid lines, dimension callouts and isometric blocks." },
  { id:"veridian", slug:"veridian", name:"Veridian ESG", category:"Corporate & Finance", slides:34, price:42, formats:["PPTX","KEY","SLIDES"], background:"#F2F5F0", foreground:"#143628", muted:"#4B6358", accent:"#15803D", accent2:"#D97706", font:"Plus Jakarta Sans", coverType:"esg", description:"Sage-and-cream sustainability report with leaf-arc progress rings and Scope 1–3 carbon impact visuals." },
  { id:"cyberzero", slug:"cyberzero", name:"CyberZero Matrix", category:"Motion HUD", slides:36, price:48, formats:["PPTX","KEY"], background:"#050A0E", foreground:"#ECFEFF", muted:"#67E8F9", accent:"#10B981", accent2:"#22D3EE", font:"JetBrains Mono", coverType:"radar", description:"Terminal-black cybersecurity deck with an emerald and cyan radar sweep, threat-shield HUD and node-grid visuals." },
  { id:"aurora", slug:"aurora", name:"Aurora Product Launch", category:"Pitch & Startup", slides:35, price:50, formats:["KEY","PPTX","SLIDES"], background:"linear-gradient(135deg,#1E1145,#0C2747,#071326)", foreground:"#F8FAFC", muted:"#CBD5E1", accent:"#C084FC", accent2:"#22D3EE", font:"Plus Jakarta Sans", coverType:"aurora", description:"Violet-to-cyan aurora gradients, glassmorphic hero cards and floating product-interface frames for SaaS launches." },
  { id:"broadsheet", slug:"broadsheet", name:"Broadsheet Annual", category:"Corporate & Finance", slides:46, price:52, formats:["PPTX","SLIDES"], background:"#FFF7F0", foreground:"#18181B", muted:"#52525B", accent:"#DC2626", accent2:"#18181B", font:"Playfair Display", coverType:"news", description:"Warm newsprint editorial grid with classic serif headlines, column layouts and ink-style financial charts." },
  { id:"bauhaus", slug:"bauhaus", name:"Bauhaus 99", category:"Creative & Brand", slides:28, price:39, formats:["KEY","PPTX","SLIDES"], background:"#F8F7F2", foreground:"#111111", muted:"#525252", accent:"#E11D48", accent2:"#2563EB", font:"Space Grotesk", coverType:"bauhaus", description:"Modernist modular grid with primary crimson, cobalt and ochre geometry and bold Space Grotesk typography." },
  { id:"biopulse", slug:"biopulse", name:"BioPulse MedTech", category:"Tech & SaaS", slides:36, price:47, formats:["PPTX","SLIDES"], background:"#F8FAFC", foreground:"#0F172A", muted:"#475569", accent:"#0284C7", accent2:"#0D9488", font:"Plus Jakarta Sans", coverType:"ecg", description:"Clinical glacier-white and electric-blue system with ECG heartbeat splines and molecular node diagrams." },
  { id:"stratos", slug:"stratos", name:"Stratos Roadmap", category:"Strategy & Consulting", slides:32, price:44, formats:["PPTX","KEY","SLIDES"], background:"#0F172A", foreground:"#F8FAFC", muted:"#94A3B8", accent:"#38BDF8", accent2:"#F59E0B", font:"Plus Jakarta Sans", coverType:"gantt", description:"Slate-and-obsidian roadmap with horizontal Gantt timelines, milestone pipelines and status indicators." },
  { id:"monolith", slug:"monolith", name:"Monolith Real Estate", category:"Creative & Brand", slides:34, price:48, formats:["KEY","PPTX"], background:"#1A1816", foreground:"#F5EFE6", muted:"#A8A29E", accent:"#D4AF37", accent2:"#F5EFE6", font:"Playfair Display", coverType:"arch", description:"Warm-charcoal architectural framing with champagne-gold details, property KPI strips and capital-stack layouts." },
  { id:"funnelcraft", slug:"funnelcraft", name:"FunnelCraft Growth", category:"Pitch & Startup", slides:30, price:41, formats:["PPTX","SLIDES","KEY"], background:"linear-gradient(145deg,#1F0B2E,#0E071A)", foreground:"#FAF5FF", muted:"#C4B5FD", accent:"#FB7185", accent2:"#FB923C", font:"Space Grotesk", coverType:"funnel", description:"Deep-plum growth deck with coral-orange conversion funnels and CAC-to-LTV payback comparisons." },
  { id:"quantum", slug:"quantum", name:"Quantum AI Research", category:"Tech & SaaS", slides:42, price:56, formats:["PPTX","KEY","SLIDES"], background:"radial-gradient(circle at 75% 25%,#221254,#0B071C)", foreground:"#F8FAFC", muted:"#A5B4FC", accent:"#A855F7", accent2:"#22D3EE", font:"Space Grotesk", coverType:"neural", description:"Frontier AI research deck with layered neural-network connections, violet light and benchmark radar charts." },
  { id:"atlas", slug:"atlas", name:"Atlas Global Ops", category:"Strategy & Consulting", slides:38, price:46, formats:["PPTX","SLIDES"], background:"radial-gradient(circle at 50% 45%,#0D274D,#040C1B)", foreground:"#F8FAFC", muted:"#93C5FD", accent:"#22D3EE", accent2:"#38BDF8", font:"Plus Jakarta Sans", coverType:"map", description:"Deep-ocean operations deck with vector world-map visuals, glowing logistics arcs and regional hub metrics." },
  { id:"studiobook", slug:"studiobook", name:"Studio Brand Book", category:"Creative & Brand", slides:40, price:49, formats:["KEY","PPTX","SLIDES"], background:"#FFFFFF", foreground:"#09090B", muted:"#52525B", accent:"#2563EB", accent2:"#09090B", font:"Plus Jakarta Sans", coverType:"type", description:"Swiss-grid brand book with cobalt typography specimens, color chips and modular grid anatomy." }
];

export const categories = [
  "All",
  "Motion HUD",
  "Pitch & Startup",
  "Corporate & Finance",
  "Strategy & Consulting",
  "Creative & Brand",
  "Tech & SaaS",
] as const;

export const collections = [
  { slug:"motion-hud-templates", category:"Motion HUD" as const, title:"Motion HUD Templates", note:"Immersive interfaces, motion systems and executive telemetry.", intro:"Present complex systems with visual rhythm. These decks use luminous rings, radar sweeps, dynamic timelines and connected diagrams to give high-energy ideas a clear structure." },
  { slug:"pitch-startup-templates", category:"Pitch & Startup" as const, title:"Pitch & Startup Templates", note:"Investor stories, launches and growth narratives.", intro:"Build a sharper venture story, from customer problem and market context to traction, product, business model and the ask." },
  { slug:"corporate-finance-templates", category:"Corporate & Finance" as const, title:"Corporate & Finance Templates", note:"Board reporting, revenue performance and financial clarity.", intro:"Turn operating and financial information into a clear executive narrative, with strong hierarchy for metrics, comparisons and reporting." },
  { slug:"strategy-consulting-templates", category:"Strategy & Consulting" as const, title:"Strategy & Consulting Templates", note:"Frameworks, roadmaps and decisions that move work forward.", intro:"Organize the current state, strategic options, priorities, risks and execution plans into a coherent, decision-ready presentation." },
  { slug:"creative-brand-templates", category:"Creative & Brand" as const, title:"Creative & Brand Templates", note:"Identity systems, editorial layouts and visual storytelling.", intro:"Create a distinctive brand narrative through typography, composition, color systems and carefully paced visual storytelling." },
  { slug:"tech-saas-templates", category:"Tech & SaaS" as const, title:"Tech & SaaS Templates", note:"Products, technology, AI and platform explanations.", intro:"Make complex products and technical ideas easier to understand through architecture, workflow, interface and data-led layouts." },
];

export function getCollectionSlug(category: ProductCategory) {
  return collections.find((item) => item.category === category)?.slug ?? "motion-hud-templates";
}
