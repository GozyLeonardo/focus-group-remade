# Phase 3 — Content Inventory & Requirements Traceability

Sources: `Foundational Documents/FG Profile Presentation.pptx` (2026, primary),
`Foundational Documents/Company Profile.pdf` (older, detailed), `Company Profile V 2.pdf`,
and the existing `../docs/claims-register.md` (claims governance).

**Publication rule applied:** only source-supported material is rendered. Items marked
`management_review` are implemented in the data model but either held back from public
copy or shown without certifying claims (no tier, no certificate number, no metrics).
The public site never displays internal review badges.

Status model used in code (`src/data/credibility.ts`): `published` · `management_review` · `internal`.

---

## 1. Leadership

| Person | Role as published | Source | Status | Notes |
|---|---|---|---|---|
| Dr. Oladipo Raji, DBA | President / CEO | Presentation 2026; Profile p26 | published | Portrait available (`ceo.jpg`) |
| Mr Simon Agi | Chief Operating Officer | Profile p27 | published | Bio paraphrased to web length; no portrait asset |
| Mr Olusanya Michael Alogba | Chief Financial Officer | Profile p27 | published | Credentials (FCA, ACTI) from source |
| Mr Towobola Majekodunmi | Head, Project Management | Profile p27 | published | — |
| Mr Banjo Ayorinde | Head, Technical and Support Services | Profile p28 | published | — |
| Miss Chinemerem Obichi | Head, Corporate Services & HR | Profile p29 | **not published** | Documented in older profile only; not in claims register — confirm current role first |

**Open:** claims register marks leadership bios `needs-approval` and photo consents `needs-evidence` (L-06).
Four of five portraits are not in the asset library; monogram placeholders are used. Obtain portraits + consent.

## 2. President's message

| Item | Source | Status |
|---|---|---|
| Verbatim quotation "African ingenuity can deliver world-class outcomes." | Presentation 2026, slide 2 | published |
| Welcome message body | Company Profile, President's welcome | published — edited for readability, meaning preserved |
| Attribution note | — | published (states it is adapted) |

No new quotations were invented; no statement is presented as direct speech except the sourced quotation.

## 3. Case studies (14 records)

All narrative fields are faithful summaries of the 2026 presentation (slides 12–16).
No budget, date, user count, percentage or performance metric was added.

| Client | Discipline | Source | Status |
|---|---|---|---|
| Ghana Exim Bank | HRWorkplace | Slide 12 | published |
| Wema Bank | End-user devices | Slide 12 | published |
| Standard Chartered Bank | EDMS | Slide 12 | published |
| NUC & 21 higher institutions | Infrastructure | Slide 13 | published — **World Bank funding deliberately omitted** |
| Bureau of Public Procurement | Cloud migration | Slide 13 | published |
| Federal Ministry of Women Affairs | Certification portal | Slide 13 | published — kept separate |
| Federal Ministry of Environment | Certification portal | Slide 13 | published — kept separate |
| Nigerian ISPs | Network partnerships | Slide 14 | published |
| AOS Orwell | Security | Slide 15 | published |
| AOS Orwell | Infrastructure | Slide 15 | published |
| Aveon Offshore | Security & infrastructure | Slide 15 | published |
| Rite Foods | HRWorkplace | Slide 16 | published |
| FoodCourt | HRWorkplace | Slide 16 | published |
| UAC Foods | IP telephony | Slide 16 | published |

**Missing evidence:** durations, dates, contract values, user volumes and quantified outcomes
for every record. Do not add without documentary support.

## 4. Client references

| Client | Sector | Source | Status |
|---|---|---|---|
| FCMB Pension | Pensions | Presentation slide 17 | **management_review — written permission required** |
| Wema Bank | Banking | Slide 17 | management_review |
| Central Bank of Nigeria | Regulatory | Slide 17 | management_review |
| National Universities Commission | Education | Slide 17 | management_review |
| ARM | Asset management | Slide 17 | management_review |
| Adron Homes | Real estate | Slide 17 | management_review |
| AOS Orwell | Oil & Energy | Slide 17 | management_review |
| News Central | Media | Slide 17 | management_review |

Rendered as text references only. No client logos used, no testimonial or endorsement implied.

**Conflict:** `../docs/claims-register.md` K-01..K-04 says client identities stay internal and
logos require written permission. The Phase 3 brief instructs a client-reference section naming
these organisations. Resolution adopted: names published as references per the Phase 3 brief;
logos and endorsements withheld. **Cutover blocker — written permission must be on file.**

## 5. Partners

| Relationship | Names | Source | Status |
|---|---|---|---|
| Certified technology partner | Dell EMC, HP, Oracle, IBM, Cisco, Check Point | Presentation slide 7; older profile | published (names) — tier evidence `management_review` |
| Telecommunications partner | Major Nigerian operators (unnamed) | Presentation slide 14/18 | published |
| Supported platform | AWS, Azure | Presentation context | published — explicitly **not** certified partner |
| Count | 11 certified technology vendor partnerships | Presentation slide 17 | published as source claim |

**Withheld:** partner logos (assets unmapped/unapproved), remaining 5 partner names
(claims register P-01..P-17 unevidenced at named tier), certification levels.

## 6. Quality & ISO 9001:2015

Published: the quality statement, the audited scope areas (delivery, documentation,
continuous improvement), and a request route for the certificate.

**Withheld (not invented, not published):** certification body, certificate number, issue/expiry
dates, audit date, accreditation and precise scope. Certificate release requires verification.

## 7. Awards

| Year | Recognition | Body | Kind | Status |
|---|---|---|---|---|
| 2025 | Top 100 Impactful Businesses in Nigeria | BT Business Times | Corporate | published |
| 2020 | Firms Shaping Nigeria's ICT Sector | Sun Newspaper | Editorial feature | published |
| 2018 | Outstanding CEO Award | The Guardian | Individual | published |
| 2019 | Outstanding CEO | Vanguard | Individual | management_review — not rendered |
| — | CEO among top professionals | BusinessDay | Individual | management_review — not rendered |

**Removed:** "ICT Provider of the Year 2024" (claims register A-06, status `remove`) — not in the codebase.

## 8. Credentials library

| Document | Category | Status | Delivery |
|---|---|---|---|
| Corporate profile | Corporate | published | Request only |
| Capability statement | Capability | published | Request only |
| Quality management summary | Quality | published | Request only |
| Corporate registration information | Corporate | management_review | Request only |
| ISO 9001:2015 certificate | Certification | management_review | Request only |

No downloadable files are exposed; requests route through the contact page. No internal paths
or administrative data are present in the client bundle.

## 9. Historical claims — retained, not published

Stored in `historicalClaims` in code and never rendered: customer attrition <1%, 24/7 support,
money-back guarantees, no failed projects, on-budget/on-time claim, 30+ years cumulative
experience, 99.9% SLA, in-country hosting, historical workforce figures, cost comparisons,
historical growth claims. Each requires management verification.

## 10. Requirements traceability

| Requirement | Objective | Route / artefact | Status |
|---|---|---|---|
| Leadership profiles | Trust, credibility | `/leadership`, `/company` | Complete (portraits pending) |
| President's message | International credibility | `/president` | Complete |
| Case-study system | Win business | `/case-studies`, `/case-studies/[slug]` | Complete (14 records) |
| Client references | Win business | `/clients` | Complete (permission pending) |
| Partner ecosystem | Attract partnerships | `/partners` | Complete (tier evidence pending) |
| ISO quality section | International credibility | `/quality` | Complete (certificate evidence pending) |
| Awards & recognition | Credibility | `/awards` | Complete (2 held) |
| Credentials library | Due diligence | `/credentials` | Complete (request-only) |
| Group overview | All three | `/company` | Complete |
| Enquiry pathways | Win business, partnerships | `/contact?intent=` | Complete (email routing) |
| Cross-linking / journeys | All three | All pages | Complete |
| Content status model | Governance | `credibility.ts` status fields | Complete |
| SEO metadata | All three | `lib/seo.ts`, per-page metadata | Complete |
| Sitemap / robots | All three | `/sitemap.xml`, `/robots.txt` | Complete |
| Structured data | Credibility | Organization JSON-LD | Complete |
| Accessibility | All | Skip link, semantics, alt text | Complete (WCAG 2.2 AA target) |
| Performance | All | next/image, static rendering | Complete |
| Full enquiry form + spam protection | Win business | — | **Deferred to Phase 6** (documented) |

## 11. Known conflicts requiring management decision

1. **Client identities** — claims register says internal; Phase 3 brief says publish references. Implemented per brief, logos withheld.
2. **AI as a pillar** — Phase 2 modelled seven numbered pillars; Phase 3 §8.1 says AI is the "+", not a numbered pillar. Corrected: `/solutions` shows six pillars plus a distinct "+" band.
3. **Partner tiers** — 11 certified partnerships stated in the 2026 profile, but no certificate/tier evidence on file.
4. **Leadership photos** — only the CEO portrait is available; other four are monograms.
