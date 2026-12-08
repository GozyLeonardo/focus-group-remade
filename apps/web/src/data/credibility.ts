// Phase 3 — corporate credibility, evidence and trust.
// Source: FG Profile Presentation.pptx (2026, primary), Company Profile.pdf (older).
// Governance: docs/PHASE-3-CONTENT-INVENTORY.md records status + evidence for every record.
// Only source-supported material is published. Client logos, partner tiers, certificate
// numbers and performance metrics are withheld pending written approval/evidence.

export type Status = "published" | "management_review" | "internal";

export type Leader = {
  slug: string;
  name: string;
  role: string;
  bio: string[];
  credentials: string[];
  focus: string;
  photo?: string;
  photoPending?: boolean;
  status: Status;
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  industry: string; // industry slug
  sectorLabel: string;
  discipline: string;
  challenge: string;
  approach: string;
  solution: string;
  outcome: string;
  capabilities: string[]; // pillar slugs
  businesses: string[]; // business slugs
  evidence: string; // source reference (internal)
  status: Status;
};

export type ClientReference = { name: string; industry: string; sectorLabel: string; status: Status };

export type Partner = {
  name: string;
  category: "Certified technology partner" | "Technology vendor" | "Supported platform" | "Telecommunications partner" | "Strategic partner";
  note?: string;
  status: Status;
};

export type Award = {
  year: string;
  title: string;
  awardingBody: string;
  kind: "Corporate recognition" | "Individual recognition" | "Editorial feature";
  status: Status;
};

export type Credential = {
  slug: string;
  title: string;
  category: string;
  description: string;
  version: string;
  status: Status;
  requestOnly: boolean;
};

export type HistoricalClaim = {
  claim: string;
  source: string;
  status: "management_review" | "internal";
  note?: string;
};

export const brand = {
  statement: "We own the problem.",
  supporting: "Engineering Africa's digital future.",
  motto: "Technology | Innovation | Service",
};

export const presidentMessage = {
  name: "Dr. Oladipo Raji, DBA",
  role: "President / CEO, Focus Group",
  pullQuote: "African ingenuity can deliver world-class outcomes.",
  // Faithful adaptation of the President's welcome in the supplied profiles.
  paragraphs: [
    "At Focus Group, we believe that Africa's future will be shaped by innovation, connectivity and human potential. From our earliest days, our goal has been clear: to bridge the digital divide, to empower private and public organisations through technology, and to create a future where ICT fosters sustainable economic growth.",
    "That vision has developed through our integrated group structure. Our specialist businesses — InfraFocus, ConnectFocus, SoftFocus, SmartFocus and Soft Solution Concept Limited — work as one body, so that a client facing a complex requirement deals with a single accountable partner rather than a collection of vendors.",
    "What began as a small start-up has become a multi-million-dollar capitalised ICT group. We have stayed deliberate about one thing throughout: developing homegrown expertise that competes on a global scale, and proving it in enterprise and public-sector deployments across Nigeria and beyond.",
    "We do not approach technology as an end in itself. We approach it as a means of solving a real organisational problem — and we own that problem from the first workshop to the support that follows go-live.",
    "That is the standard we hold ourselves to, and the reason clients and technology partners return to us. We welcome the opportunity to build what is next with you.",
  ],
  attributionNote:
    "Adapted from the President's welcome in Focus Group's corporate profile. Quotation is taken verbatim from the 2026 company profile; surrounding text is edited for web readability.",
};

export const leaders: Leader[] = [
  {
    slug: "oladipo-raji",
    name: "Dr. Oladipo Raji, DBA",
    role: "President / Chief Executive Officer",
    bio: [
      "Oladipo Raji is the President and Chief Executive Officer of Focus Group, and the founder of its specialist businesses. He leads the group's strategy, its relationships with enterprise and public-sector clients, and its technology partnerships.",
      "His background is in sales leadership and business building — growing technology organisations from early-stage to significant scale, and reengineering sales functions across multiple business lines. He is also the founder of the Oladipo Raji Foundation, a humanitarian organisation focused on access to formal education.",
    ],
    credentials: ["MBA, Federal University of Technology, Akure", "Alumnus, Lagos Business School", "Member, Institute of Directors of Nigeria", "Member, Nigerian Computer Society"],
    focus: "Group strategy · Enterprise relationships · Partnerships",
    photo: "/ceo.jpg",
    status: "published",
  },
  {
    slug: "simon-agi",
    name: "Mr Simon Agi",
    role: "Chief Operating Officer",
    bio: [
      "Simon Agi leads operations across the group, with more than three decades of post-qualification experience spanning banking and the technology industry.",
      "His career covers sales, software development and operations management, including senior regional and operations roles at a major Nigerian ICT company. He is an alumnus of Lagos Business School and the Robinson College of Business at Georgia State University.",
    ],
    credentials: ["Lagos Business School", "Robinson College of Business, Georgia State University"],
    focus: "Operations · Service delivery · Commercial management",
    photoPending: true,
    status: "published",
  },
  {
    slug: "olusanya-alogba",
    name: "Mr Olusanya Michael Alogba",
    role: "Chief Financial Officer",
    bio: [
      "Olusanya Alogba is a chartered accountant with more than two decades of post-qualification experience across finance, audit, taxation and management in the hospitality, technology, banking and services industries.",
      "He is a Fellow of the Institute of Chartered Accountants of Nigeria and an Associate of the Chartered Institute of Taxation of Nigeria, and has held senior finance and compliance roles in banking and ICT.",
    ],
    credentials: ["MBA", "FCA — Fellow, Institute of Chartered Accountants of Nigeria", "ACTI — Chartered Institute of Taxation of Nigeria"],
    focus: "Finance · Governance · Compliance",
    photoPending: true,
    status: "published",
  },
  {
    slug: "towobola-majekodunmi",
    name: "Mr Towobola Majekodunmi",
    role: "Head, Project Management",
    bio: [
      "Towobola Majekodunmi leads project management across the group, with over two decades of experience in IT and technology delivery.",
      "An engineering graduate of Yaba College of Technology, his technical range spans operating systems, server and storage administration, database management and backup and recovery. He has delivered enterprise hardware and managed-service programmes across Lagos, Port Harcourt, Abuja and Accra.",
    ],
    credentials: ["Engineering, Yaba College of Technology", "Enterprise infrastructure and managed services"],
    focus: "Project delivery · Infrastructure · Managed services",
    photoPending: true,
    status: "published",
  },
  {
    slug: "banjo-ayorinde",
    name: "Mr Banjo Ayorinde",
    role: "Head, Technical and Support Services",
    bio: [
      "Banjo Ayorinde leads technical and support services, with over a decade of experience as a consultant, technical lead and project manager on enterprise technology programmes.",
      "His expertise covers system architecture, database administration, data modelling, application design and analytics. He joined Focus Group to establish and run the technology division of its software business.",
    ],
    credentials: ["Economics, Olabisi Onabanjo University", "Microsoft Certified Professional"],
    focus: "Technical architecture · Software engineering · Support",
    photoPending: true,
    status: "published",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "ghana-exim-bank-hrworkplace",
    client: "Ghana Exim Bank",
    title: "HRWorkplace for a development bank",
    industry: "financial-services",
    sectorLabel: "Banking · Software",
    discipline: "Software",
    challenge: "Streamline HR operations and improve workforce data visibility.",
    approach: "We mapped the bank's people processes against HRWorkplace, configured the platform to the organisation's structure, and phased the rollout around live payroll cycles.",
    solution: "Implemented HRWorkplace for employee records, leave, payroll and performance.",
    outcome: "Faster HR workflows and more consistent people data.",
    capabilities: ["software", "bespoke"],
    businesses: ["softsolutions", "softfocus"],
    evidence: "FG Profile Presentation 2026, slide 12 (Case 01).",
    status: "published",
  },
  {
    slug: "wema-bank-end-user-rollout",
    client: "Wema Bank",
    title: "Enterprise end-user device rollout",
    industry: "financial-services",
    sectorLabel: "Banking · End-user devices",
    discipline: "Infrastructure",
    challenge: "Standardise secure devices for users across bank operations.",
    approach: "We planned the estate, procured and configured devices to the bank's security baseline, and coordinated staged deployment to minimise disruption to branch operations.",
    solution: "Delivered an enterprise end-user rollout with configured devices at scale.",
    outcome: "Faster deployment and consistent user readiness across teams.",
    capabilities: ["infrastructure", "security"],
    businesses: ["infrafocus"],
    evidence: "FG Profile Presentation 2026, slide 12 (Case 02).",
    status: "published",
  },
  {
    slug: "standard-chartered-edms",
    client: "Standard Chartered Bank",
    title: "Electronic document management",
    industry: "financial-services",
    sectorLabel: "Banking · Document management",
    discipline: "Software",
    challenge: "Improve document control, retrieval and process visibility.",
    approach: "We designed the record structure and workflows, deployed the EDMS platform, and supported adoption so that document governance became consistent across teams.",
    solution: "Deployed an EDMS platform for structured digital records and workflows.",
    outcome: "Stronger document governance and quicker access to critical records.",
    capabilities: ["software", "automation"],
    businesses: ["softfocus"],
    evidence: "FG Profile Presentation 2026, slide 12 (Case 03).",
    status: "published",
  },
  {
    slug: "nuc-higher-institutions",
    client: "National Universities Commission & 21 higher institutions",
    title: "Multi-site infrastructure programme",
    industry: "government-education",
    sectorLabel: "Education · Infrastructure",
    discipline: "Infrastructure",
    challenge: "Modernise ICT across 21 Nigerian higher-education institutions.",
    approach: "We treated the institutions as one programme: a common infrastructure standard, site-by-site delivery sequencing, and consolidated support across the estate.",
    solution: "Rolled out connectivity, cloud and hardware under a single programme.",
    outcome: "Unified digital infrastructure for teaching, research and administration.",
    capabilities: ["infrastructure", "managed-services"],
    businesses: ["infrafocus", "connectfocus"],
    evidence: "FG Profile Presentation 2026, slide 13 (Case 01). Funding details withheld from public copy pending verification.",
    status: "published",
  },
  {
    slug: "bpp-cloud-migration",
    client: "Bureau of Public Procurement",
    title: "Cloud workload migration",
    industry: "government-education",
    sectorLabel: "Government · Cloud",
    discipline: "Cloud",
    challenge: "Move core workloads from on-premises to cloud with minimal disruption.",
    approach: "We assessed the estate, sequenced the workloads by criticality, and executed a phased migration with rollback points at each stage.",
    solution: "Planned and executed phased migration of workloads and services to cloud.",
    outcome: "Better scalability, resilience and operational agility.",
    capabilities: ["infrastructure", "managed-services"],
    businesses: ["infrafocus"],
    evidence: "FG Profile Presentation 2026, slide 13 (Case 02).",
    status: "published",
  },
  {
    slug: "federal-ministry-women-affairs-portal",
    client: "Federal Ministry of Women Affairs",
    title: "Public certification portal",
    industry: "government-education",
    sectorLabel: "Government · Portals",
    discipline: "Bespoke software",
    challenge: "Digitise a public-facing certification process.",
    approach: "We designed the application journey around the ministry's process, built the portal, and delivered it with the records and reporting the ministry required.",
    solution: "Built a certification portal for the Federal Ministry of Women Affairs.",
    outcome: "Faster processing, clearer records and improved citizen access.",
    capabilities: ["bespoke", "software"],
    businesses: ["softfocus", "softsolutions"],
    evidence: "FG Profile Presentation 2026, slide 13 (Case 03). Kept as a separate record from Environment.",
    status: "published",
  },
  {
    slug: "federal-ministry-environment-portal",
    client: "Federal Ministry of Environment",
    title: "Public certification portal",
    industry: "government-education",
    sectorLabel: "Government · Portals",
    discipline: "Bespoke software",
    challenge: "Digitise a public-facing certification process.",
    approach: "We built a portal around the ministry's certification workflow, with structured records and clear public access.",
    solution: "Built a certification portal for the Federal Ministry of Environment.",
    outcome: "Faster processing, clearer records and improved citizen access.",
    capabilities: ["bespoke", "software"],
    businesses: ["softfocus", "softsolutions"],
    evidence: "FG Profile Presentation 2026, slide 13 (Case 03). Kept as a separate record from Women Affairs.",
    status: "published",
  },
  {
    slug: "nigerian-isps-network-partnerships",
    client: "Nigerian ISPs",
    title: "Provider-agnostic network partnerships",
    industry: "telecommunications",
    sectorLabel: "Telecommunications · Connectivity",
    discipline: "Connectivity",
    challenge: "Build resilient connectivity options across Nigeria for enterprise delivery.",
    approach: "We combined access from multiple providers under a single commercial and support relationship, so that no single carrier failure becomes the client's outage.",
    solution: "Partnered with ISPs nationwide to provision provider-agnostic network services.",
    outcome: "Broader reach, stronger redundancy and better uptime for clients.",
    capabilities: ["infrastructure", "managed-services"],
    businesses: ["connectfocus"],
    evidence: "FG Profile Presentation 2026, slide 14 (Case 01).",
    status: "published",
  },
  {
    slug: "aos-orwell-security",
    client: "AOS Orwell",
    title: "Security solutions across the enterprise",
    industry: "oil-gas-energy",
    sectorLabel: "Oil & Gas · Security",
    discipline: "Security",
    challenge: "Strengthen ICT security across operational and enterprise environments.",
    approach: "We reviewed the security posture, deployed controls at the perimeter and core, and integrated them with the organisation's operational technology.",
    solution: "Delivered security controls and supporting infrastructure for critical systems.",
    outcome: "Improved protection, visibility and operational confidence.",
    capabilities: ["security"],
    businesses: ["infrafocus"],
    evidence: "FG Profile Presentation 2026, slide 15 (Case 01).",
    status: "published",
  },
  {
    slug: "aos-orwell-infrastructure",
    client: "AOS Orwell",
    title: "Enterprise infrastructure refresh",
    industry: "oil-gas-energy",
    sectorLabel: "Oil & Gas · Infrastructure",
    discipline: "Infrastructure",
    challenge: "Refresh enterprise infrastructure for reliable business operations.",
    approach: "We planned the refresh around business continuity, migrating services with minimal downtime and decommissioning legacy systems in sequence.",
    solution: "Implemented infrastructure upgrades supporting performance and continuity.",
    outcome: "More stable platforms for daily operations and growth.",
    capabilities: ["infrastructure"],
    businesses: ["infrafocus"],
    evidence: "FG Profile Presentation 2026, slide 15 (Case 02).",
    status: "published",
  },
  {
    slug: "aveon-offshore-modernisation",
    client: "Aveon Offshore",
    title: "ICT modernisation for offshore operations",
    industry: "oil-gas-energy",
    sectorLabel: "Oil & Gas · Security & infrastructure",
    discipline: "Security & infrastructure",
    challenge: "Support secure, dependable ICT for offshore business needs.",
    approach: "We modernised the security and infrastructure stack together, designed for the resilience offshore operations require.",
    solution: "Delivered security and enterprise infrastructure solutions across environments.",
    outcome: "Stronger resilience and better service continuity.",
    capabilities: ["security", "infrastructure"],
    businesses: ["infrafocus", "connectfocus"],
    evidence: "FG Profile Presentation 2026, slide 15 (Case 03).",
    status: "published",
  },
  {
    slug: "rite-foods-hrworkplace",
    client: "Rite Foods",
    title: "HRWorkplace deployment",
    industry: "fmcg-retail",
    sectorLabel: "FMCG · Software",
    discipline: "Software",
    challenge: "Improve HR administration and workforce process efficiency.",
    approach: "We configured HRWorkplace around the company's employee records and approval routes, and supported the transition from manual processing.",
    solution: "Implemented HRWorkplace to manage employee records and approvals.",
    outcome: "Faster HR processing and improved people-data visibility.",
    capabilities: ["software", "automation"],
    businesses: ["softsolutions"],
    evidence: "FG Profile Presentation 2026, slide 16 (Case 01).",
    status: "published",
  },
  {
    slug: "foodcourt-hrworkplace",
    client: "FoodCourt",
    title: "HRWorkplace for retail operations",
    industry: "fmcg-retail",
    sectorLabel: "Retail · Software",
    discipline: "Software",
    challenge: "Standardise HR workflows across operations.",
    approach: "We rolled out HRWorkplace with structured employee and workflow management tuned to a multi-site retail operation.",
    solution: "Rolled out HRWorkplace for structured employee and workflow management.",
    outcome: "Better process control and a more efficient HR experience.",
    capabilities: ["software", "automation"],
    businesses: ["softsolutions"],
    evidence: "FG Profile Presentation 2026, slide 16 (Case 02).",
    status: "published",
  },
  {
    slug: "uac-foods-ip-telephony",
    client: "UAC Foods",
    title: "IP telephony rollout",
    industry: "fmcg-retail",
    sectorLabel: "FMCG · Telephony",
    discipline: "Connectivity",
    challenge: "Modernise voice communications across the business.",
    approach: "We designed and deployed IP telephony across sites, integrating it with the existing network and supporting cutover.",
    solution: "Deployed IP telephony to improve internal and external communications.",
    outcome: "Clearer collaboration and more scalable communications.",
    capabilities: ["infrastructure", "managed-services"],
    businesses: ["connectfocus"],
    evidence: "FG Profile Presentation 2026, slide 16 (Case 03).",
    status: "published",
  },
];

export const clientReferences: ClientReference[] = [
  { name: "FCMB Pension", industry: "financial-services", sectorLabel: "Pensions", status: "management_review" },
  { name: "Wema Bank", industry: "financial-services", sectorLabel: "Banking", status: "management_review" },
  { name: "Central Bank of Nigeria", industry: "financial-services", sectorLabel: "Regulatory", status: "management_review" },
  { name: "National Universities Commission", industry: "government-education", sectorLabel: "Education", status: "management_review" },
  { name: "ARM", industry: "financial-services", sectorLabel: "Asset management", status: "management_review" },
  { name: "Adron Homes", industry: "corporate-enterprise", sectorLabel: "Real estate", status: "management_review" },
  { name: "AOS Orwell", industry: "oil-gas-energy", sectorLabel: "Oil & Energy", status: "management_review" },
  { name: "News Central", industry: "corporate-enterprise", sectorLabel: "Media", status: "management_review" },
];

export const partners: Partner[] = [
  { name: "Dell EMC", category: "Certified technology partner", status: "management_review" },
  { name: "HP", category: "Certified technology partner", status: "management_review" },
  { name: "Oracle", category: "Certified technology partner", status: "management_review" },
  { name: "IBM", category: "Certified technology partner", status: "management_review" },
  { name: "Cisco", category: "Certified technology partner", status: "management_review" },
  { name: "Check Point", category: "Certified technology partner", status: "management_review" },
  { name: "Major Nigerian telecommunications operators", category: "Telecommunications partner", note: "Relationships with operators for nationwide connectivity and resilience.", status: "published" },
];

export const partnerClaim = {
  count: 11,
  label: "Certified technology vendor partnerships",
  note: "Source: FG Profile Presentation 2026. Named relationships are listed; the full partner register is available on request.",
};

export const supportedPlatforms = ["AWS", "Azure"];

export const awards: Award[] = [
  { year: "2025", title: "Top 100 Impactful Businesses in Nigeria", awardingBody: "BT Business Times", kind: "Corporate recognition", status: "published" },
  { year: "2020", title: "Firms Shaping Nigeria's ICT Sector", awardingBody: "Sun Newspaper — feature recognition", kind: "Editorial feature", status: "published" },
  { year: "2018", title: "Outstanding CEO Award", awardingBody: "The Guardian", kind: "Individual recognition", status: "published" },
  { year: "2019", title: "Outstanding CEO", awardingBody: "Vanguard", kind: "Individual recognition", status: "management_review" },
  { year: "—", title: "CEO listed among top professionals", awardingBody: "BusinessDay", kind: "Individual recognition", status: "management_review" },
];

export const certification = {
  standard: "ISO 9001:2015",
  title: "Quality management system",
  statement:
    "Focus Group delivers quality ICT solutions and services in accordance with ISO 9001:2015 international standards and other applicable laws and regulations, with a view to continuous improvement.",
  scope:
    "Independently audited quality processes covering delivery, documentation and continuous improvement.",
  pending: [
    "Certification body",
    "Certificate number",
    "Issue and expiry dates",
    "Audited scope (entities, services, locations)",
  ],
  status: "management_review" as Status,
};

export const credentials: Credential[] = [
  { slug: "corporate-profile", title: "Corporate profile", category: "Corporate", description: "The group's current company profile, covering structure, capabilities and sectors.", version: "2026", status: "published", requestOnly: true },
  { slug: "capability-statement", title: "Capability statement", category: "Capability", description: "A concise statement of group and subsidiary capabilities for procurement and partner evaluation.", version: "2026", status: "published", requestOnly: true },
  { slug: "quality-management", title: "Quality management summary", category: "Quality", description: "Summary of the group's ISO 9001:2015-aligned quality management approach.", version: "1.0", status: "published", requestOnly: true },
  { slug: "registration-information", title: "Corporate registration information", category: "Corporate", description: "Company registration details for procurement and due-diligence processes.", version: "2026", status: "management_review", requestOnly: true },
  { slug: "iso-certificate", title: "ISO 9001:2015 certificate", category: "Certification", description: "Certificate and current scope, released to clients and partners under NDA where required.", version: "—", status: "management_review", requestOnly: true },
];

// Source inventory of historical/promotional claims. Kept for management review;
// never rendered on public pages.
export const historicalClaims: HistoricalClaim[] = [
  { claim: "Customer attrition below 1%", source: "Older company profile", status: "management_review" },
  { claim: "24/7 customer support", source: "Older company profile", status: "management_review" },
  { claim: "Money-back guarantees", source: "Older company profile", status: "management_review" },
  { claim: "No failed projects", source: "Older company profile", status: "management_review" },
  { claim: "Delivery within budget, scope, quality and time", source: "Older company profile", status: "management_review" },
  { claim: "More than 30 years of cumulative experience", source: "Older company profile", status: "management_review" },
  { claim: "99.9% cloud SLA commitment", source: "Older company profile", status: "management_review" },
  { claim: "In-country hosting", source: "Older company profile", status: "management_review" },
  { claim: "Historical workforce figures", source: "Older company profile", status: "management_review" },
  { claim: "Cost comparisons", source: "Older company profile", status: "management_review" },
  { claim: "Historical growth claims", source: "Older company profile", status: "management_review" },
  { claim: "ICT Provider of the Year 2024", source: "Unsupported — claims register A-06", status: "internal", note: "Must not be published." },
];

export const enquiryIntents = [
  {
    slug: "enterprise",
    title: "Enterprise requirement",
    description: "Discuss an infrastructure, software or managed-services engagement.",
    email: "info@focusgroupng.com",
    subject: "Enterprise enquiry — Focus Group",
  },
  {
    slug: "government",
    title: "Government & public sector",
    description: "Discuss a public-sector programme, procurement or framework engagement.",
    email: "info@focusgroupng.com",
    subject: "Government enquiry — Focus Group",
  },
  {
    slug: "partnership",
    title: "Technology & OEM partnership",
    description: "Explore a partnership as a technology vendor, OEM or strategic partner.",
    email: "info@focusgroupng.com",
    subject: "Partnership enquiry — Focus Group",
  },
  {
    slug: "credentials",
    title: "Corporate credentials",
    description: "Request corporate information, certifications or due-diligence documents.",
    email: "info@focusgroupng.com",
    subject: "Credentials request — Focus Group",
  },
];
