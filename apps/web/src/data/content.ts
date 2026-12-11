// Focus Group Limited — Phase 2 content layer.
// Source: FG Profile Presentation.pptx (2026, primary), Company Profile V2,
// Company Profile (older, for detailed modules). See docs/CONTENT-INVENTORY.md.
// Approved public claims ONLY: 36 states · 50+ engineers · ISO 9001:2015.

export type Pillar = {
  slug: string;
  name: string;
  short: string;
  desc: string;
  icon: string;
};

export type Capability = { title: string; desc: string };

export type Business = {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  desc: string;
  capabilities: Capability[];
  technology?: string[];
  products?: string[]; // product slugs
  note?: string;
};

export type Product = {
  slug: string;
  name: string;
  owner: string; // business slug
  tagline: string;
  desc: string;
  modules: string[];
  deployment?: string;
  note?: string;
};

export type Bespoke = {
  slug: string;
  name: string;
  desc: string;
  modules: string[];
  status: "review" | "confirmed";
};

export type Industry = { slug: string; name: string; desc: string };

export type Step = { n: string; name: string; desc: string };
export type ScotiaItem = { letter: string; name: string; desc: string };
export type CloudService = { title: string; desc: string };

export const company = {
  name: "Focus Group Limited",
  legalName: "Focus Group Technologies",
  tagline: "Engineering Africa's digital future.",
  rc: "RC 1511690",
  founded: "2016",
  vision: "To be the ICT service company of choice, globally.",
  mission:
    "To deliver technology solutions and services of value to corporate organisations — leveraging innovation, quality and service excellence.",
  quality:
    "Focus Group delivers quality ICT solutions and services through its products and services, in accordance with ISO 9001:2015 international standards and other applicable laws and regulations, with a view to continuous improvement.",
  phoneDisplay: "+234 708 257 9935",
  phoneHref: "tel:+2347082579935",
  email: "info@focusgroupng.com",
  recruitmentEmail: "recruitment@focusgroupng.com",
  website: "https://www.focusgroupng.net",
  offices: [
    { city: "Lagos", role: "Head office", lines: ["Block 75 Plot 15, Ichie Mike Ejezie", "Off Fola Osibo, Lekki Phase 1, Lagos"] },
    { city: "Abuja", role: "Northern office", lines: ["Suite 306a, DBM Plaza", "Opposite First Forty, Wuse 2, FCT"] },
    { city: "Port Harcourt", role: "Southern office", lines: ["No. 2 Boniface Close, Jabez Close", "Off St. Johns, Obia/Akpor LGA, Rivers"] },
  ],
  footprint:
    "Lagos · Abuja · Port Harcourt · Accra — supporting clients nationwide across 36 states and the FCT.",
};

// Approved credibility statistics only.
export const proof = [
  { value: 36, suffix: "+", label: "States & the FCT served" },
  { value: 50, suffix: "+", label: "Engineers" },
  { value: 5, label: "Specialist businesses" },
];

export const pillars: Pillar[] = [
  { slug: "managed-services", name: "Managed Services", short: "24/7 proactive monitoring, support and strategic IT management.",
    desc: "We anticipate issues before they cause downtime — proactive monitoring, support and strategic IT management that keeps critical systems running across the group's client base.",
    icon: "Activity" },
  { slug: "infrastructure", name: "Infrastructure", short: "Resilient on-premise and cloud foundations.",
    desc: "Resilient on-premise and cloud foundations — networks, data centres, storage and end-user devices, scalable on demand and built to the operating reality of each organisation.",
    icon: "Server" },
  { slug: "software", name: "Software", short: "End-to-end application services.",
    desc: "End-to-end application services — design, development, deployment and lifecycle support, aligned to business strategy rather than technology for its own sake.",
    icon: "Code" },
  { slug: "security", name: "Security", short: "Threat detection, access management, encryption and recovery.",
    desc: "Threat detection, access management, encryption and disaster recovery — safeguarding data, identity and continuity across the enterprise.",
    icon: "ShieldCheck" },
  { slug: "automation", name: "Automation", short: "Workflow, document and process automation.",
    desc: "Workflow, document and process automation — cutting cycle times, reducing error and freeing teams for strategic work.",
    icon: "Workflow" },
  { slug: "bespoke", name: "Bespoke Solutions", short: "Tailored applications, integrations and AI-led solutions.",
    desc: "Tailored applications, integrations and AI-led solutions — built collaboratively to fit unique business objectives.",
    icon: "Puzzle" },
  { slug: "artificial-intelligence", name: "Artificial Intelligence", short: "The '+' in MISSAB+ — embedded across every service area.",
    desc: "Artificial Intelligence is the '+' in MISSAB+ — a capability embedded across managed services, infrastructure, software, security, automation and bespoke solutions, wherever it can measurably improve an outcome. It is not a separate silo.",
    icon: "Sparkles" },
];

export const scotia: ScotiaItem[] = [
  { letter: "S", name: "Service Excellence", desc: "Quality of delivery is non-negotiable. Every engagement is held to a measurable standard." },
  { letter: "C", name: "Continuous Innovation", desc: "We invest in new approaches, partnerships and platforms so clients stay ahead of the curve." },
  { letter: "O", name: "One-Stop Shop", desc: "Hardware, connectivity, software and managed services delivered from a single, integrated group." },
  { letter: "T", name: "Trust & Confidence", desc: "A decade of consistent execution for banks, government and enterprise has earned our place at the table." },
  { letter: "I", name: "In-depth Industry Knowledge", desc: "Banking, telco, FMCG, Oil & Gas and Government — we understand the operating reality of each." },
  { letter: "A", name: "Agility & Aftersale Support", desc: "Continuous support after go-live — fast response, proactive monitoring, partnership for the long run." },
];

export const approach: Step[] = [
  { n: "01", name: "Discover", desc: "Workshops, stakeholder interviews and current-state assessment — calibrated to business outcomes, not just technical specs." },
  { n: "02", name: "Design", desc: "Vendor-agnostic architecture, commercial modelling and a clear migration plan — agreed before a single contract is signed." },
  { n: "03", name: "Deploy", desc: "Phased delivery with milestone sign-offs, on-site engineering and user training — minimising business disruption." },
  { n: "04", name: "Operate", desc: "24/7 monitoring, SLAs and continuous improvement — keeping systems aligned as the business grows." },
];

export const industries: Industry[] = [
  { slug: "financial-services", name: "Financial Services",
    desc: "End-user device rollouts, infrastructure modernisation and bespoke HR and workflow software for banks across Nigeria and Ghana." },
  { slug: "government-education", name: "Government & Education",
    desc: "Multi-institution programmes, including World Bank-backed projects connecting Nigerian higher institutions with cloud, network and hardware infrastructure." },
  { slug: "telecommunications", name: "Telecommunications",
    desc: "Partnerships with major Nigerian telcos to build a resilient nationwide network and provision corporate connectivity." },
  { slug: "oil-gas-energy", name: "Oil & Gas / Energy",
    desc: "Mission-critical ICT and resilient networking for energy operators across upstream and corporate operations." },
  { slug: "fmcg-retail", name: "FMCG & Retail",
    desc: "Workflow automation, asset tracking and integrated systems for fast-moving consumer goods enterprises." },
  { slug: "corporate-enterprise", name: "Corporate Enterprise",
    desc: "From multinational corporates to mid-market — fit-for-purpose ICT covering infrastructure, software and managed services." },
];

export const businesses: Business[] = [
  {
    slug: "infrafocus",
    name: "InfraFocus",
    tagline: "Hardware & infrastructure",
    role: "Infrastructure arm",
    desc: "Seamless, vendor-agnostic delivery and support of enterprise IT hardware infrastructure — from servers and storage to data centres and end-user devices.",
    capabilities: [
      { title: "Converged infrastructure", desc: "Centralised management and shared compute, storage and networking resources." },
      { title: "Server & storage systems", desc: "Enterprise-grade compute and resilient storage, delivered, installed and supported." },
      { title: "Network & security equipment", desc: "Routers, switches and firewalls drawn from leading OEMs such as Cisco, Check Point and peers." },
      { title: "End-user device programs", desc: "Laptops, desktops and printers — fully configured with OS, productivity and security tooling." },
      { title: "Data centre design", desc: "High-performance, scalable and secure data centres with co-location and power backup." },
      { title: "Cloud solutions", desc: "Scalable cloud infrastructure, platforms and services, on-premises or hosted." },
      { title: "WAN/LAN & structured cabling", desc: "Reliable wide- and local-area networks with structured cabling between sites and control centres." },
      { title: "Multi-ISP connectivity", desc: "Provider-agnostic connectivity combined across partners for resilience." },
      { title: "Firewalls & IDS/IPS", desc: "Advanced firewalls and intrusion detection/prevention to protect against cyber threats." },
      { title: "Device configuration & support", desc: "Every device delivered fully supported and integrated into the client's IT estate." },
      { title: "Device supply & leasing", desc: "Supply or lease of complete end-user device estates on OPEX or CAPEX terms." },
    ],
    technology: ["Dell EMC", "HP", "Oracle", "IBM", "Cisco", "Check Point"],
  },
  {
    slug: "connectfocus",
    name: "ConnectFocus",
    tagline: "Connectivity & networks",
    role: "Network arm",
    desc: "A resilient, provider-agnostic network across Nigeria — ubiquitous corporate connectivity, end to end.",
    capabilities: [
      { title: "Network design & build", desc: "Custom networks designed to scale with the organisation." },
      { title: "Managed network services", desc: "24/7 monitoring and assured uptime under a managed service." },
      { title: "Cloud connectivity", desc: "Secure links to AWS, Azure and SaaS platforms." },
      { title: "System integration", desc: "Unified operations across heterogeneous technologies." },
      { title: "Multi-ISP resilience", desc: "Partnerships across major Nigerian telcos so one carrier's failure is not yours." },
      { title: "Technical support", desc: "Ongoing maintenance and rapid response." },
      { title: "Telco relationships", desc: "Working relationships with major Nigerian telecommunications operators for national reach." },
    ],
  },
  {
    slug: "softfocus",
    name: "SoftFocus",
    tagline: "Software & automation",
    role: "Automation arm",
    desc: "Automation that fixes operational problems — so organisations can focus on strategy and growth.",
    capabilities: [
      { title: "Business process automation", desc: "Documents, workflows and integrations automated end to end." },
      { title: "Custom workflow design", desc: "Tailored, optimised processes fit for purpose." },
      { title: "Customer communications", desc: "Seamless internal and external communication automation." },
      { title: "Cross-platform integration", desc: "ERPs, legacy systems and modern stacks joined into one environment." },
      { title: "Technology consulting", desc: "Strategic roadmaps and advisory." },
      { title: "Workplace Suite", desc: "Procure, HR, Asset and Pay — out-of-the-box platforms for the enterprise." },
    ],
    products: ["hrworkplace", "e-ligal", "workplace-procure", "workplace-asset", "workplacepay"],
  },
  {
    slug: "smartfocus",
    name: "SmartFocus",
    tagline: "Smart buildings & IoT",
    role: "IoT & smart systems arm",
    desc: "Visibility, control, convenience and security — IoT-driven smart environments at home and at work.",
    capabilities: [
      { title: "Smart building solutions", desc: "Automation hardware, IoT and connectivity combine to make a building responsive and remotely managed." },
      { title: "Smart utility metering", desc: "Single- and dual-source metering for power (grid or generator), water and gas, with a vending platform for remote token loading and budget control." },
      { title: "Smart power management", desc: "Real-time electricity, grid and generator monitoring with historical data, abnormal-usage alerts and remote shutdown or restart." },
      { title: "Smart asset management", desc: "Fleet and field-personnel monitoring — track the location and movement of vehicles and field officers over time." },
      { title: "Smart parking", desc: "Automated parking management with real-time space availability, digital payments and traffic control." },
      { title: "Remote grid monitoring", desc: "Real-time monitoring and control of remote power grids from a central dashboard." },
      { title: "Security & surveillance", desc: "Real-time monitoring and threat detection for facilities." },
      { title: "Energy management", desc: "Live tracking and automated efficiency across utilities." },
      { title: "Integrated communications", desc: "Voice, messaging and video unified across the facility." },
      { title: "Access control", desc: "Customisable, real-time entry policy." },
      { title: "Remote management & flexible models", desc: "Manage every device from anywhere, by subscription (OPEX) or on-premises (CAPEX)." },
    ],
    note: "Smart building, utility metering, power and asset management are documented in both company profiles; smart parking and remote grid monitoring appear in the older profile — see content inventory.",
  },
  {
    slug: "softsolutions",
    name: "Soft Solution Concept Limited",
    tagline: "Software products & bespoke applications",
    role: "Software products arm",
    desc: "The software arm of Focus Group Technologies — proprietary platforms that streamline operations, boost productivity and deliver operational excellence, alongside bespoke application development.",
    capabilities: [
      { title: "Proprietary software products", desc: "Commercialised platforms — HRWorkplace, e-Ligal, Workplace Procure and Workplace Asset — with the Workplace suite expanding." },
      { title: "Bespoke software development", desc: "Solutions conceived, designed, built, tested and deployed around a defined business problem." },
      { title: "Enterprise application services", desc: "Hosting and enterprise application delivery, including SaaS on a pay-per-use model." },
    ],
    products: ["hrworkplace", "e-ligal", "workplace-procure", "workplace-asset", "workplacepay"],
  },
];

export const products: Product[] = [
  {
    slug: "hrworkplace",
    name: "HRWorkplace",
    owner: "softsolutions",
    tagline: "End-to-end people management",
    desc: "Employee records, leave, performance and payroll in one workplace platform — automating the full human-resource function for private and public organisations.",
    modules: ["Employee", "Career", "Performance", "Loan", "Payroll", "Disciplinary", "Leave", "Travel request", "Succession plan", "Health & safety", "Reporting", "Self-service", "Administration", "Exit management"],
    deployment: "On-premises or platform-as-a-service.",
    note: "WorkplacePay payroll is also available as a standalone product and integrated within HRWorkplace.",
  },
  {
    slug: "e-ligal",
    name: "e-Ligal",
    owner: "softsolutions",
    tagline: "A digital workspace for legal teams",
    desc: "A seamless web and mobile legal management information system for law firms and corporate legal departments — matter management, case tracking and document workflows, secured end to end.",
    modules: ["Employee", "Meeting", "Litigation", "Registry", "Chamber", "Expense", "Performance appraisal", "Time sheet", "Central admin", "Reporting"],
    deployment: "On-premises or cloud.",
  },
  {
    slug: "workplace-procure",
    name: "Workplace Procure",
    owner: "softsolutions",
    tagline: "Source-to-pay procurement",
    desc: "A digital procurement and vendor-management platform that automates the source-to-pay cycle and gives visibility over spend.",
    modules: ["Requisitions", "Approvals", "Vendor management", "Vendor registration", "Tender management", "Contract monitoring", "Payment processing", "Spend visibility"],
  },
  {
    slug: "workplace-asset",
    name: "Workplace Asset",
    owner: "softsolutions",
    tagline: "Enterprise asset lifecycle",
    desc: "Tracking and management of organisational assets across their lifecycle — with live, auditable records.",
    modules: ["Asset tagging", "Asset assignment", "Maintenance", "Depreciation", "Live auditable records"],
  },
  {
    slug: "workplacepay",
    name: "WorkplacePay",
    owner: "softsolutions",
    tagline: "Payroll processing & secure payments",
    desc: "Automated payroll processing with accurate, secure and compliant payments and approval workflows — ideal for large staff or field teams.",
    modules: ["Payroll processing", "Secure payments", "Approval workflows"],
    note: "WorkplacePay is a standalone product and is also integrated within HRWorkplace.",
  },
];

export const bespoke: Bespoke[] = [
  { slug: "kpi-management-dashboard", name: "KPI Management Dashboard",
    desc: "A 360-degree view of organisational performance, with drill-down to what drives each result and comparison against approved targets.",
    modules: ["Strategic plan warehouse", "KPI warehouse", "Online KPI report submission", "Documents management", "Alerts & notifications", "Knowledge management", "Dashboard & analytics", "KPI statistical reporting"],
    status: "review" },
  { slug: "cooperative-management-system", name: "Cooperative Management System",
    desc: "A platform for local, state and federal government to register, onboard and manage cooperative societies, and to publish their activity to members and the public.",
    modules: ["Cooperative registration", "Onboarding", "Lifecycle management", "Member information management", "Public information"],
    status: "review" },
  { slug: "hmo-information-system", name: "HMO Information System",
    desc: "A scalable, modular, web-based system for managing HMO enrollees and healthcare providers, with self-service and ERP integration.",
    modules: ["Company information management", "Healthcare provider management", "Enrollee management", "Claims processing & management", "Reports & dashboards", "Self-service", "ERP integration"],
    status: "review" },
];

export const cloudServices: CloudService[] = [
  { title: "Cloud infrastructure provisioning", desc: "Cloud infrastructure on AWS and Azure, tailored to client needs — servers and storage provisioned to spec." },
  { title: "Migration & support", desc: "Migration of on-premises systems to cloud, with ongoing cloud support and optimisation." },
  { title: "Backup & disaster recovery", desc: "Cloud-based backup and disaster recovery with automated backups and quick recovery options to minimise downtime." },
  { title: "Enterprise application hosting", desc: "Hosting for services that require public access, with SaaS delivery on a pay-per-use model." },
];

export const cloudClaims = [
  { claim: "24/7 service availability", status: "review" },
  { claim: "99.9% service-level agreement commitment", status: "review" },
  { claim: "In-country hosting (data kept within the country)", status: "review" },
];
