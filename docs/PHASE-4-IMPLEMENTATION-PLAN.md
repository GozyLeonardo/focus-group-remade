# Phase 4 — Implementation Plan (for approval)

**Status:** PENDING APPROVAL — no major implementation has begun.
**Date:** 2026-12-08
**Controlling plan:** this document, once approved.

---

## Scope revision (2026-12-08)

Management has narrowed the build to the following near-term scope:

- **Build now:** Module A (interactive location, free Mapbox-style map) and Module C (AI assistant — provider pending, see decision #1).
- **Auth:** placeholder only — note that authentication must be added, do not implement.
- **All other integrations** (Airtable leads, Resend email, CMS/dashboard, careers portal, newsletter, booking): held in the **Deferred integrations** section below.
- **Hosting:** company servers (self-hosted), not Vercel/Neon. See "Self-hosting answer" below.

---

## A. Current-state assessment (Phases 1–3)

**Stack:** Next.js 16.5.1 (App Router, Turbopack) · React 19.3.1 · TypeScript · Tailwind v4 · `lucide-react`. Package manager: npm.

**What exists and works (verified):**
- 26 static page routes: `/`, `/company`, `/leadership`, `/president`, `/case-studies` (+14 detail), `/clients`, `/partners`, `/quality`, `/awards`, `/credentials`, `/contact`, `/solutions` (+7 pillars), `/businesses` (+5), `/products` (+5), `/industries` (+6), `/how-we-deliver`, `/scotia`, `/cloud`, `/smart-systems`, `/bespoke`.
- Typed content models in `src/data/content.ts` and `src/data/credibility.ts`, each with a governance status field (`published` / `management_review` / `internal`).
- `sitemap.xml` (57 URLs), `robots.txt`, Organization JSON-LD, per-page SEO metadata + canonicals, skip link, `next/image` portraits.
- Design system: tokens + typography in `globals.css`; component library in `src/components/ui/*` and `src/components/site/*`.
- Verification scripts: `verify-phase3.mjs` (47 routes × 4 viewports), `measure-cwv.mjs`, `screenshot-phase3.mjs`.
- Build clean at 68 routes; lab CWV measured.

**What is absent (no existing implementation to reuse):**
- No backend, no Route Handlers, no API layer.
- No authentication or sessions.
- No database or persistence of any kind — all content is build-time static.
- No forms with server-side handling (contact is `mailto:`).
- No file upload, no storage, no malware scanning.
- No third-party integrations wired (Airtable, Resend, AI, map).
- No deployment target configured (Phase 3 was reviewed via screenshots).

**Risks to existing functionality:**
- The static build must keep working; introducing a runtime must not break prerendering of Phases 1–3 pages.
- `new Date()` in prerendered components already broke a build once; dynamic content must not leak into static pages.

---

## B. Requirements mapping

| Module | Requirement | Reuse | New build | Dependency | Decision needed |
|---|---|---|---|---|---|
| A — Location | Interactive map, markers, accessible list, fallback | contact page office data (`company.offices`) | Map component + client island | map provider | **Map provider** |
| B — Careers | Landing, vacancies, screening, application, upload, admin | design-system cards/forms | Full module + storage + auth | E (auth), D (form patterns) | **CV storage + scanning**, screening rules |
| C — AI assistant | Floating chat, text/voice, intent routing | design system, `/contact` intents | Chat UI + API + guardrails + rate limit | AI provider | **AI provider + budget**, voice provider |
| D — Enquiry | 6 categories, Airtable, validation, spam, durable submit | `/contact` intents, `credibility.ts` | Route Handlers + durable queue + Airtable sync | none | **Airtable creds + 5-table schema**, email |
| E — CMS | Staff dashboard, edit/draft/review/approve/publish/version/log, news/careers/partners/media | governance status model | Auth + database + admin UI | database, auth | **Database**, **auth + MFA** |
| F — Integration | Whole-site interaction pass | all of the above | Loading/error states, a11y, reduced-motion | A–E | — |

**Key scope clarification applied:** the CMS manages *dynamic* content — News, Careers/vacancies, Partners, Media. The core corporate pages from Phases 1–3 remain code-managed (they are approved and stable). This is the smallest scope that satisfies "news/careers/partner/media management" without rebuilding approved content.

---

## C. Technical architecture (proposed)

### Runtime model
Keep Phases 1–3 static; add server functionality only where required, using **Next.js Route Handlers** (`app/api/*/route.ts`). No new framework. This is the native, minimal extension.

### Data
- **Postgres** (Neon or Vercel Postgres) as the single persistence layer for: CMS content + versions + activity log, recruitment records + screening, sessions, and the durable enquiry queue.
- Rationale: version history, audit trails and relational recruitment records need a real DB; a single DB avoids two sources of truth. *(Alternative to confirm: headless CMS like Sanity — rejected as it adds a paid second source of truth and does not solve auth.)*

### Auth (staff dashboard only)
- **Self-hosted Auth.js v5 or Better Auth** backed by Postgres, with **TOTP MFA for privileged roles**, role-based permissions, session management, password reset, account deactivation, audit logging.
- Public site and candidate experience remain **anonymous** (no candidate accounts, per scope).

### Integrations
- **Airtable** — lead capture only (5 tables: general leads, newsletter, partnerships, projects, support). Writes go through a **durable local queue first** (Postgres), then a background/retry sync, so an Airtable outage never loses an enquiry.
- **Email** — Resend (transactional notifications).
- **Map** — client-side; see decision below.
- **AI** — provider-agnostic thin adapter; see decision below.

### Storage & security
- CV/document uploads → object storage (Vercel Blob or S3), private, with server-side type/size validation and **malware scanning** before acceptance.
- Secrets via environment variables only; never in frontend or repo.
- Rate limiting and honeypot/CSRF on all public POSTs.

### File upload / documents
- Restrict to PDF/DOC/DOCX, size cap, MIME + extension + magic-byte checks, scan, store privately, retention + deletion policy.

---

## D. Workstream plan (dependency-ordered)

| # | Workstream | Depends on | Deliverables | Acceptance |
|---|---|---|---|---|
| W0 | Foundations: env config, validation utils, rate-limit, audit-log helpers, secrets guidance | — | shared libs, `.env.example` update | lint + unit coverage |
| W1 | Enquiry & lead infra (Module D) | W0 | 6-category forms, Route Handlers, durable queue, Airtable sync + retry, newsletter consent split | form submits survive Airtable outage; spam blocked; consent correct |
| W2 | Auth + database (Module E foundation) | W0 | Postgres schema, auth, roles, MFA, session, audit | login/logout/MFA/roles verified; secure |
| W3 | CMS dashboard (Module E) | W2 | news/careers/partners/media CRUD, draft→review→approve→publish, versioning, activity log | unapproved content never public; history intact |
| W4 | Careers portal (Module B) | W2, W1 | landing, vacancy CRUD (admin), per-vacancy screening, application + upload, admin review | screening correct; uploads scanned; privacy met |
| W5 | Location experience (Module A) | W0 | map component, markers, accessible list, fallback | keyboard + list work without map; no perf regression |
| W6 | AI assistant (Module C) | W1 | chat UI, intent routing, guardrails, rate limit, voice alt, cost monitor | no invented claims; safe fallback; rate-limited |
| W7 | Site-wide integration (Module F) | W3–W6 | loading/error/reduced-motion/a11y pass, nav, forms, assistant, journeys | WCAG 2.2 AA target; no regression |
| W8 | QA + deployment prep | all | full test matrix, deployment + rollback docs | definition-of-done evidence |

**Parallelisable:** W5 (location) and W1 (enquiry) can start immediately and run alongside W0/W2. W4 and W6 depend on W2/W1 respectively.

---

## E. Decision register

**Routine engineering decisions (proceed without further approval):** Route Handler structure, validation approach, rate-limit mechanism, component/file naming, queue implementation, retry cadence, index/schema details.

**Decisions REQUIRING management approval (blocking their module):**

| # | Decision | Recommendation | Impact |
|---|---|---|---|
| 1 | **AI provider** (text + voice) | **Google Gemini 2.5 Flash** — see "AI provider answer" below | cost + data residency |
| 2 | **Map provider** | **MapLibre GL JS** (open-source, free Mapbox engine) + free OSM tiles — no key, no card, no usage cap | cost + look |
| 3 | **Database** | Postgres — self-hosted on company servers (replaces Neon/Airtable) | foundational |
| 4 | **Auth** | **Placeholder — to be added.** Self-hosted Auth.js v5 / Better Auth + TOTP MFA when implemented | ops + cost |
| 5 | **Deployment target** | **Company servers** (self-hosted `next start` / Docker), not Vercel | everything |
| 6 | **CV storage + malware scanning** | deferred — company disk/object storage + ClamAV | security |
| 7 | **Airtable** | deferred — self-hosted Postgres tables can replace Airtable entirely | Module D |
| 8 | **Email** (Resend) + notification addresses | deferred — Resend or company SMTP | notifications |
| 9 | **Recruitment screening rules** (per vacancy) | deferred — content owned by management | Module B |
| 10 | **Newsletter consent copy + provider** | deferred — management copy | consent correctness |

---

## F. Delivery roadmap

1. W0 → W5 (location) and W1 (enquiry) in parallel.
2. W2 (auth+DB) → W3 (CMS) → W4 (careers).
3. W6 (AI) once provider is chosen.
4. W7 integration, W8 QA/deploy.
5. Handover package at the end.

---

## G. Operating-cost note

Phase 4 introduces recurring costs not present in Phases 1–3: database, AI usage, map (if Mapbox), email (Resend), object storage, and (optionally) managed auth. These must be accepted before the relevant modules are live. Exact figures depend on the decisions above.

---

## H. Deferred integrations (holding area)

Held out of the near-term build. Each is documented as a placeholder for a future workstream; nothing is implemented yet.

| Integration | Purpose | Status |
|---|---|---|
| Airtable (5 lead tables) | lead capture / routing | Deferred — can be replaced by self-hosted Postgres |
| Resend / email | transactional + notifications | Deferred |
| Corporate CMS + staff dashboard | news/careers/partners/media editing, approval, versioning | Deferred — requires auth + database |
| Careers portal | vacancies, screening, application, CV upload | Deferred — requires auth + storage + malware scan |
| Newsletter | consent-separated subscription | Deferred |
| Booking / calendar | consultation scheduling | Deferred |
| Authentication | staff dashboard sign-in, roles, MFA, sessions | **Placeholder — must be added when CMS/dashboard is built** |

---

## I. Self-hosting answer

Yes — the entire platform can run on the company's own servers as dedicated projects.

- **Website** → `next start` on Node, or Dockerised. No Vercel required.
- **Database** → self-hosted Postgres. Leads, CMS content, recruitment and audit logs can all live here — this also **removes the Airtable dependency entirely** if preferred.
- **AI assistant** → calls an external model API (e.g. Gemini) over the internet; the model itself stays hosted by the provider. Optionally self-host an open-weight model (e.g. Llama/Qwen) on company hardware for zero external AI dependency, at the cost of infrastructure + lower quality-per-watt.
- **Map** → MapLibre GL JS + free OpenStreetMap tiles; no server or key needed.
- **Email** → company SMTP, or Resend.
- **File uploads (CVs)** → company disk / object storage.

**Trade-off:** self-hosting removes Vercel/Neon/Airtable fees and keeps data in-house, but the company owns operations — uptime, backups, SSL, patching, monitoring and recovery. For a corporate production site this is a manageable but real responsibility, and the handover package must cover it.

---

## J. AI provider answer (cost + quality)

**Recommendation: Google Gemini 2.5 Flash** (text), with Gemini's native audio model for voice — one provider for both.

**Why:** the assistant's job is intent recognition, answering from approved content, and routing to a page/form — not deep reasoning. A Flash-tier model is more than sufficient, and Gemini Flash is the best quality-per-dollar in that tier.

| Model | Input /1M | Output /1M | Notes |
|---|---|---|---|
| **Gemini 2.5 Flash** (recommended) | $0.30 | $2.50 | 1M context; native audio variant for voice |
| Gemini Flash-Lite | $0.10 | $0.40 | cheaper fallback if volume grows |
| GPT-4.1 mini | $0.40 | $1.60 | OpenAI equivalent, slightly pricier |
| GPT-4.1 nano | $0.10 | $0.40 | OpenAI budget tier |
| Claude Haiku 4.5 | $1.00 | $5.00 | Anthropic, higher quality, pricier |

**Key advantage:** Gemini's 1M-token context holds the entire approved knowledge base in the system prompt; with prompt caching ($0.03/M cached input) repeated questions cost almost nothing.

**Realistic monthly cost:** at ~5,000 conversations/month the bill is roughly **$4–6/month** (single-digit dollars). AI cost is not the constraint here — guardrails and rate-limiting are.
