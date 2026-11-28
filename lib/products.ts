export type Product = {slug:string;name:string;category:"Business"|"Pitch Deck"|"Technology"|"Finance"|"Marketing";description:string;slides:number;price:number;accent:string};
export const products:Product[]=[
{slug:"corporate-profile-annual-review",name:"Corporate Profile & Annual Review",category:"Business",description:"A polished company story, annual highlights, leadership and performance report.",slides:53,price:18,accent:"#B89B70"},
{slug:"executive-strategy-blueprint",name:"Executive Strategy Blueprint",category:"Business",description:"A structured framework for vision, strategic priorities, SWOT and execution.",slides:53,price:18,accent:"#A58A64"},
{slug:"operations-playbook",name:"Operations Playbook",category:"Business",description:"Present operating models, team workflows, process maps and KPIs.",slides:53,price:18,accent:"#A99D83"},
{slug:"venture-launch-pitch",name:"Venture Launch Pitch",category:"Pitch Deck",description:"A clear investor narrative for a new venture and its market opportunity.",slides:53,price:22,accent:"#BF9E70"},
{slug:"investor-growth-narrative",name:"Investor Growth Narrative",category:"Pitch Deck",description:"Communicate traction, growth strategy, unit economics and milestones.",slides:53,price:22,accent:"#B49A73"},
{slug:"saas-fundraising-deck",name:"SaaS Fundraising Deck",category:"Pitch Deck",description:"A complete SaaS story covering product, market, metrics and funding.",slides:53,price:22,accent:"#96A5A0"},
{slug:"ai-product-automation",name:"AI Product Automation",category:"Technology",description:"Explain AI workflows, product capabilities, integrations and roadmaps.",slides:53,price:20,accent:"#BEA47C"},
{slug:"digital-transformation-roadmap",name:"Digital Transformation Roadmap",category:"Technology",description:"A visual system for digital maturity, initiatives and delivery.",slides:53,price:20,accent:"#B39A75"},
{slug:"saas-product-architecture",name:"SaaS Product Architecture",category:"Technology",description:"Map platform components, user journeys, systems and product decisions.",slides:53,price:20,accent:"#92A49C"},
{slug:"financial-performance-report",name:"Financial Performance Report",category:"Finance",description:"Present financial results, revenue trends, margins and business health.",slides:53,price:20,accent:"#B6A07B"},
{slug:"investment-analysis-forecast",name:"Investment Analysis & Forecast",category:"Finance",description:"Structure investment thesis, assumptions, projections and scenarios.",slides:53,price:20,accent:"#9B9F8B"},
{slug:"startup-financial-model",name:"Startup Financial Model",category:"Finance",description:"Explain revenue assumptions, burn, runway and forecast scenarios.",slides:53,price:20,accent:"#B59A70"},
{slug:"brand-marketing-strategy",name:"Brand Marketing Strategy",category:"Marketing",description:"A comprehensive brand, audience, positioning and channel strategy.",slides:53,price:18,accent:"#C4A77F"},
{slug:"campaign-performance-report",name:"Campaign Performance Report",category:"Marketing",description:"Turn campaign results into a clear performance and optimization story.",slides:53,price:18,accent:"#B39B78"},
{slug:"creative-agency-capabilities",name:"Creative Agency Capabilities",category:"Marketing",description:"Showcase agency services, process, case studies and team expertise.",slides:53,price:18,accent:"#B79A73"}
];
export const categories=["All","Business","Pitch Deck","Technology","Finance","Marketing"] as const;
