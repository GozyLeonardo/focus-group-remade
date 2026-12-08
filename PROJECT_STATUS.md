# Focus Group Limited — Project Status

Corporate website rebuild. Premium, enterprise-grade, Nigerian roots, global credibility.

## Phase 0 — Repository Audit & Project Foundation — COMPLETE

### 1. Audit findings

The project root (`client work/Focus Group Limited/`) holds four things:

| Path | What it is | Disposition |
|---|---|---|
| `app/` | **Live site** — Next.js 16.4.5, React 19.3, TS, Tailwind v4, framer-motion. 13 routes, `force-dynamic`. Deployed to `focus-group-gamma.vercel.app`. | Keep untouched until cutover. Source of working code + copy. |
| `design/` | Original brand assets (logos, CEO portrait, brand furniture). | Source of truth for assets — reuse, never edit served copies. |
| `docs/` | `brand-voice.md`, `claims-register.md` (30 approval / 45 evidence / 1 remove), `rebuild-plan.md`. | Authoritative copy + claims rules. |
| `Foundational Documents/` | Company Profile PDFs + PPTX. | Source material for copy. |
| `Focus Group Professional Website/` | **This build.** Was scaffold (db/studio/web), erased 2026-12-07. Now holds only `Documents/` (Build Guide + Claims PDF) + this file. | Fresh start. |

**Existing backend (live site, for reference):** 3 API routes — `api/contact` (Resend, else `mailto:` fallback), `api/chat` (Groq, hard-coded prompt), `api/status`. No database, no CMS, no claims enforcement.

**Existing assets (reusable):**
- Logos: group (`focusgroup-logo-web.png`) + 5 business logos (white-tile artwork).
- CEO portrait: `ceo-oladipo-raji.jpg` (Oladipo Raji, DBA).
- Intro film `focus-group-intro.mp4` (960×540, silent) + poster.
- 11 partner/OEM logos (`partner-01..11.png`).

### 2. Foundation decisions

- **Home of this build:** `Focus Group Professional Website/`. The live `app/` stays until production cutover.
- **Stack (fixed):** Next.js 16.x App Router + React 19 + TypeScript + Tailwind CSS v4 + framer-motion. Server Components by default; Client Components only where interaction requires.
- **Package manager:** npm.
- **Content model:** versioned, typed single source of truth (content package) now; proprietary CMS dashboard in Phase 2 (§15) — architecture prepared for, not built now.
- **Claims gate:** every stat/award/partner/client is a typed `claim` (ID, value, evidence, owner, status). Unverified does not render. **Approved public claims only:** 36 states served · 50+ engineers · ISO 9001:2015. No unverified turnover, customer counts, project counts, or awards.
- **Secrets:** `.env.example` holds names only (§11).
- **British English**, first-person "we/our/us", never name competitors, never invent testimonials/awards/partnerships.
- **Navigation (fixed):** premium desktop **mega-menu** (not hamburger-only, not plain dropdowns); accessible mobile nav. IA per §9.
- **Lead capture (fixed):** Airtable, five separate tables — general leads, newsletter, partnership enquiries, project enquiries, client support. Preserve consent + lead source.

### 2a. Fixed brand palette (from corporate presentation)

| Token | Hex |
|---|---|
| Primary corporate navy | `#0B2A5B` |
| Technology teal | `#22B5C7` |
| Supporting pale blue | `#9CC9E6` |
| Slate blue | `#5A6B8C` |
| Deep navy | `#0B1830` |
| Light background | `#F4F6FA` |
| White | `#FFFFFF` |

Centralised CSS variables / design tokens. Navy = authority; teal = actions/connections; pale blue = secondary emphasis; slate = secondary info; deep navy = cinematic dark sections; light grey + white = clean info sections. No unrelated colours. Supplied logos used as-is, never redrawn/recoloured.

### 3. Phased roadmap

| Phase | Scope | Status |
|---|---|---|
| 0 | Repository audit + foundation + asset extraction + brand tokens | ✅ done |
| 1 | Scaffold Next.js app + content/claims data layer | ✅ done |
| 1a | Design system — tokens, typography, components, demo page | ✅ done |
| 2 | Sharpened copy — all pages, claims-gated | — |
| 3 | Design system — type, colour tokens, spacing, radius, elevation, animation | — |
| 4 | Shell & layout — mega-menu, header/footer, light+dark, theme | — |
| 5 | Pages — home → ecosystem map → businesses → products → corporate pages → solution discovery → contact | — |
| 6 | Forms & integrations — contact, careers, newsletter, Airtable (5 tables), AI assistant | — |
| 7 | Verify & ship — Playwright verifier, a11y, perf, SEO, cutover | — |

### 4. Outstanding issues

- Brand colours now fixed by spec §3 — no extraction needed. Resolved.
- **Higher-res logos in `assets/raw/logos-pptx/` (image1–13) are unnamed — need human eyes to map each to its subsidiary/group wordmark.** Blind model cannot tell them apart.
- Client names / case studies (World Bank 21-institutions, Ghana Exim Bank) are publishable only on written approval. Never in default copy.
- Two claims registers exist (`docs/claims-register.md` + `Documents/Focus Group Website Claims updated.pdf`) — treat the PDF as authoritative; the `.md` is the machine copy.
- Tagline must not be finalised without approval (§5).
- Local `node` is v18.19.1; Next 16 needs ≥ 20.9. Use nvm node 22 for local dev (Phase 1).

### Phase 0 deliverables (complete)

- `AUDIT.md` — technical audit, functionality report, proposed App Router structure.
- `assets/INVENTORY.md` — source-of-truth asset inventory.
- `assets/` — central asset directory (logos, subsidiaries, photography, partners, brand, raw PPTX).
- `tokens/brand.json` — brand tokens (7 fixed colours + semantic roles).
- `PROJECT_STATUS.md` — this file.
- `.env.example`, `README.md` — foundation.

### 5. Decisions required

None blocking Phase 1. Next blocking decision lands in Phase 2 (whether to reposition copy or keep current positioning) and Phase 3 (font pairing).

### 6. Start next phase

`npm create next-app@latest apps/web` from this directory, or run the Phase 1 script once written.

## Phase 1a — Design system (COMPLETE)

Stack: Next.js 16.5.1 · React 19.3.1 · Tailwind 4.3.3 · TypeScript 5 · lucide-react · Playwright.

### Implemented

- **Tokens (`app/globals.css`)** — 8 fixed colours, motion durations + 3 easings, 8px spacing scale, radius (6/10/14), shadows, content widths, full responsive type scale, keyframes, reduced-motion override.
- **Fonts (`app/layout.tsx`)** — Manrope (primary), IBM Plex Sans (secondary/eyebrow), Plus Jakarta Sans (tertiary) via `next/font` with `display: swap`.
- **Components (`components/ui/`)** — 21 total:
  Buttons: PrimaryButton, SecondaryButton, LightButton, TextLink.
  Cards: StandardCard, DarkFeatureCard, CapabilityCard.
  Typography: Eyebrow, DisplayHeading, SectionHeader.
  Layout: SiteContainer, Section, Divider, IconWrapper.
  Motion: RevealOnScroll, StaggerContainer, StaggerItem, ImageReveal.
  Data: StatBlock (animated counter, reduced-motion safe).
  Nav/Foot: SiteHeader + MobileNavigation, SiteFooter.
  Plus `lib/useInView.ts` (IntersectionObserver, run-once).
- **Demo route:** `/design-system` (internal, not in public nav) — colours, type scale, buttons, cards, spacing, radius, icons, motion previews, stat counters, dark section.
- **Scripts:** `scripts/screenshot.mjs`, `scripts/interaction.mjs`.
- **Screenshots:** `documentation/phase-1-screenshots/` — 1440, 768, 390, 360.

### Tests performed

| Test | Result |
|---|---|
| TypeScript compile | ✅ pass |
| Production build | ✅ pass (3 static routes) |
| `/design-system` renders | ✅ 200 |
| Desktop 1440 / Tablet 768 / Mobile 390 / 360 | ✅ no overflow, 0 console errors |
| Reduced-motion | ✅ reveal opacity = 1 |
| Mobile nav open/close | ✅ aria-expanded true, panel visible |
| Keyboard focus ring | ✅ 2px solid outline |
| Heading hierarchy | ✅ exactly one h1 |

### Outstanding issues

- `eslint` peer conflict (eslint 10 vs eslint-plugin-react wants ≤9.7) — build unaffected; lint script may warn.
- Base npm install flaked once (network); succeeded on retry with `fetch-retries`.
- Screenshot script path fixed (URL-encoded %20 bug).
- Higher-res PPTX logos still need human mapping (from Phase 0).

### Next phase

Phase 2 — sharpened copy, claims-gated, in the typed content layer.

---

## Phase 2 — Commercial architecture (COMPLETE)

Commercial content built from the supplied documents, not invention. Primary source:
`FG Profile Presentation.pptx` (2026); older detail from `Company Profile.pdf` and
`Company Profile V 2.pdf`. Full source/status register: `docs/CONTENT-INVENTORY.md`.

### Implemented

- **Content layer** — `apps/web/src/data/content.ts`: 7 MISSAB+ pillars, SCOTIA (6), the
  four-stage delivery model, 6 industries, 5 businesses with full capability lists,
  5 product identities, 3 bespoke systems, cloud services + 3 hosting claims (flag `review`).
- **Routes (new)** — `/solutions`, `/solutions/[pillar]` (7 static), `/businesses`,
  `/businesses/[slug]` (5), `/products`, `/products/[slug]` (5), `/industries`,
  `/industries/[slug]` (6), `/cloud`, `/smart-systems`, `/how-we-deliver`, `/scotia`,
  `/bespoke`, `/contact` (minimal; full form is Phase 6).
- **Reused Phase 1 components** — Layout (`Section`, `SiteContainer`), Typography
  (`Eyebrow`, `DisplayHeading`, `SectionHeader`), Buttons, Cards (`StandardCard`,
  `DarkFeatureCard`), Motion (`RevealOnScroll`, `StaggerContainer/Item`),
  `SiteHeader`, `SiteFooter` — plus new `site/PageParts.tsx` (`PageHero`, `CrossLinks`,
  `PillarIcon`) and `site/Shell.tsx`.
- **Navigation** — header nav now Solutions · Products · Businesses · Industries ·
  How We Deliver; mobile menu adds SCOTIA; footer links all Phase 2 areas.
- **Cross-linking** — pillar→business, business→products, product→owner/bespoke,
  industry→group capabilities, SmartFocus→smart-systems, WorkplacePay↔HRWorkplace.

### Source content preserved

All seven pillars; all five subsidiaries (InfraFocus incl. Dell EMC/HP/Oracle/IBM/Cisco/
Check Point; ConnectFocus telco relationships; SoftFocus automation + Workplace Suite;
SmartFocus both source generations incl. smart parking & remote grid monitoring;
Soft Solution Concept Ltd proprietary products); five products with full module lists
(HRWorkplace 14 modules, e-Ligal 10, Procure 8, Asset 5, WorkplacePay 3); KPI / Cooperative /
HMO systems; cloud + hosting claims. Client names, awards and unverified hosting claims are
recorded but **not published as fact** (see inventory).

### Requires management review

- Cloud hosting claims: 24/7 availability · 99.9% SLA · in-country hosting — not published as fact.
- AWS/Azure described as capability only — **not** "certified partners" (no evidence).
- KPI Management Dashboard · Cooperative Management System · HMO Information System — `review` tag on page.
- OEM tier/certification for Dell EMC/HP/Oracle/IBM/Cisco/Check Point — capability wording only.
- Client names / case studies / awards — internal only, need written permission.
- Higher-res PPTX logos (image1–13) still need human mapping.

### Tests run (and passed)

- `npm run build` — production build clean, 42 routes prerendered (0 errors).
- `apps/web/scripts/verify-phase2.mjs` — 35 routes × 4 viewports (1440/768/390/360):
  0 HTTP errors, 0 horizontal overflow, 0 console/page errors; 33 internal links all resolve;
  header + 5-item primary nav present; mobile menu opens and exposes SCOTIA.
- Screenshots: `documentation/phase-2-screenshots/` (13 pages × desktop/mobile).

### Fixes made during verification

- Added `note?: string` to the `Business` type (type error).
- Long single words (`Telecommunications`) no longer force horizontal scroll —
  `overflow-wrap: break-word; hyphens: auto` on display/heading classes.
- Mobile menu now includes SCOTIA (previously footer-only).

### Outstanding / next

- Home page is still the Phase 1 placeholder — real homepage is a later phase.
- `/contact` is a minimal placeholder; full validated form is Phase 6.
- Nothing in Phase 3+ started. Phase 2 complete and ready for review.

---

## Phase 3 — Corporate credibility, evidence & trust (COMPLETE — with review items)

Purpose: prove the organisation behind the capabilities. Sources and status for every record:
`docs/PHASE-3-CONTENT-INVENTORY.md`.

### Implemented

- **Data layer** — `src/data/credibility.ts`: 5 leadership profiles, President's message,
  14 case studies, 8 client references, partner ecosystem by relationship category,
  awards, ISO certification record, 5 credentials, enquiry intents, and an internal
  register of 12 historical claims (never rendered).
- **Group overview** — `/company`: structure, facts, leadership preview, footprint, evidence links.
- **Leadership** — `/leadership`: full profiles, credentials, areas of responsibility, governance.
- **President's message** — `/president`: sourced quotation, edited welcome, attribution note.
- **Case studies** — `/case-studies` grouped by sector + `/case-studies/[slug]` using
  requirement → understanding → engineering response → outcome. 14 records.
- **Client references** — `/clients`: text references grouped by sector, no logos, no endorsement implied.
- **Partners** — `/partners`: relationship categories, 11-partnership claim, named OEMs,
  AWS/Azure explicitly as supported platforms (not certified).
- **Quality** — `/quality`: ISO 9001:2015 statement, governed areas, certificate request route.
- **Awards** — `/awards`: corporate vs individual recognition, 2 historical items held back.
- **Credentials** — `/credentials`: request-only document library with categories/versions.
- **Contact** — intent routing (enterprise, government, partnership, credentials) with prefilled
  mailto; document requests carry the document reference.
- **SEO** — per-page metadata + canonicals, title template, OG/Twitter, `sitemap.xml` (57 URLs),
  `robots.txt`, Organization JSON-LD with sub-organisations.
- **MISSAB+ correction** — `/solutions` now shows six pillars plus AI as the distinct "+".
- **A11y** — skip link, single h1 per page, alt text on all images, keyboard-operable mobile menu.
- **Performance** — CEO portrait switched to `next/image`; representative page weight fell
  1.25 MB → ~0.38 MB.

### Reused

All Phase 1 primitives (Layout, Typography, Buttons, Cards, Motion, Header, Footer),
Phase 2 `PageParts`, plus new `site/CredibilityParts.tsx` and `site/EnquiryIntents.tsx`.

### Tests run (all passing)

- `npm run build` — clean, **68 routes** prerendered.
- `verify-phase3.mjs` — 47 routes × 4 viewports (1440/768/390/360): 0 HTTP errors,
  0 overflow, 0 console errors, 57/57 internal links resolve, 47/47 unique titles,
  canonical + description + one h1 + alt text + skip link on every route,
  mobile menu opens, JS-disabled pages still render.
- `measure-cwv.mjs` — local lab LCP 148–184 ms, CLS ≤0.001 across sampled pages.

### Review / approval required (see inventory)

- Client references: written permission required before cutover (claims register conflict).
- ISO certificate body/number/scope not on file — no invented details published.
- Partner certification tiers unevidenced; 5 unnamed partners withheld.
- Four leadership portraits missing (monograms used); photo consent outstanding.
- Vanguard 2019 and BusinessDay recognition held from publication.
- "ICT Provider of the Year 2024" remains excluded.

### Deferred

- Full validated enquiry form, spam protection, Airtable/Resend integration → Phase 6.
- Homepage remains a restrained Phase 3 holding page; full composition is Phase 5.



## Phase 4 — Engagement & digital operations (in progress)

- **AI website assistant** — live. Groq-powered (`qwen/qwen3.8-27b`), guardrailed to approved content; prompt-injection and client-confidentiality defences verified live.
- **Location experience** — pending.
- **Auth / CMS / careers / enquiries** — deferred (see `docs/PHASE-4-IMPLEMENTATION-PLAN.md`).
- **Deployment** — Vercel project `focus-group-remade` (team `gozy-leonardos-projects`), Git-connected for auto-deploy on push.
