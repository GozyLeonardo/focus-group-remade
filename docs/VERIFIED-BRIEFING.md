# Focus Group Limited — Verified Project Briefing (ground truth)

> Written 2026-12-11 during a session lockdown, after inspecting the repository
> directly. **This document supersedes any earlier briefing produced in chat.**
> Those earlier briefings described a build that no longer exists and contained
> the errors listed in §9. Everything below was read off the filesystem, git, and
> the project's own status documents.

---

## 1. The company

**Focus Group Limited** — Nigerian ICT group, RC 1511690. One company, five
specialist businesses, presented as named arms of one body (never "they"):

| Business | What it does |
|---|---|
| InfraFocus | Hardware and infrastructure — servers, storage, converged infrastructure, networking. OEMs: Dell EMC, HP, Oracle, IBM. |
| ConnectFocus | Connectivity and networks — VPN, internet, system integration, managed networks. |
| SoftFocus | Software and automation — workflow, document, customer-communication, robotic process automation. |
| SmartFocus | Smart buildings and IoT — smart metering, power management, asset management. |
| SoftSolutions Concept | Software products — HRWorkplace (HR platform), e-Ligal (legal platform), bespoke applications. |

One ISO 9001:2015 quality system across all five.
Offices: Head office, Lekki Phase 1, Lagos · Northern office, Wuse 2, FCT ·
Southern office, Rivers State.

---

## 2. Where the build actually lives

| Item | Truth |
|---|---|
| Repository root | `Focus Group Professional Website/` — a git repo, branch `main`, clean working tree, pushed to `origin/main` |
| App | `Focus Group Professional Website/apps/web/` — **not** a `web/` folder at the repo root |
| Old live site | `app/` — Next.js 16.4.5, deployed at `focus-group-gamma.vercel.app`; kept untouched until cutover |
| New deployment | Vercel project `focus-group-remade` (team `gozy-leonardos-projects`), Git-connected for auto-deploy on push |
| Last commit | `2da3ae3` — "Footer links: 40px tap targets", 2026-12-10 |

There is **no** `studio/` (Sanity) and **no** `db/` migrations folder in this
repository. An earlier scaffold containing them was erased on 2026-12-07 and the
build restarted. Do not assume a CMS or database layer exists.

---

## 3. Stack (verified from package.json)

- **Next.js 16.5.1**, App Router, React 19.3.1, TypeScript 5, Tailwind CSS v4.
- Additional runtime deps: `leaflet` + `@types/leaflet` (location map),
  `lucide-react` (icons).
- No ORM, no database client, no CMS client, no auth library, no payment library,
  no analytics package installed.
- Fonts wired through `next/font`.
- No `framer-motion` in this build — motion is CSS + a small motion component.

### Scripts present

`dev`, `build`, `start`, `lint`. All verification is done with standalone
Playwright scripts under `apps/web/scripts/` (see §6), not with a test runner.

---

## 4. Real design system (from `tokens/brand.json` + `globals.css`)

The palette is **light-first with deliberate dark sections**, sampled from the
client's corporate presentation and corrected so the logo green is AA-safe.
It is **not** a dark-only site, and it is **not** the void/indigo palette that
an earlier chat briefing described.

| Token | Hex | Role |
|---|---|---|
| Navy | `#0B2A5B` | Primary corporate identity, authority |
| Teal (logo green, AA-safe) | `#3F7D22` | Actions, links, interactive elements |
| Brand green | `#5BB531` | Pure logo green — **decoration only, never behind text** |
| Pale blue | `#9CC9E6` | Secondary emphasis |
| Slate | `#5A6B8C` | Secondary information / muted text |
| Deep navy | `#0B1830` | Cinematic dark sections |
| Light | `#F4F6FA` | Light background sections |
| Divider | `#E3E7F0` | Borders, separators |
| White | `#FFFFFF` | Clean surfaces |

Rules already encoded: no gradients as a substitute for hierarchy; not all-dark
and not all-white — dark and light sections are used deliberately.

**Typography:** Instrument Sans (display), Inter Tight (body), IBM Plex
(secondary/figures). Deliberately chosen to avoid the default Inter + Plus
Jakarta pairing. Instrument Sans and Inter Tight were selected after a retune
pass on tracking and headline balance.

**Spacing scale:** 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 112, 120, 144 px.
Content max width 1280px, desktop page padding 80px.

**Motion tokens:** primary ease `cubic-bezier(0.22,1,0.36,1)`; durations 120 /
180 / 220 / 320 / 650 ms.

---

## 5. Routes and API (verified on disk)

**33 page routes**, including: `/` · `/company` · `/president` · `/leadership` ·
`/how-we-deliver` · `/quality` · `/credentials` · `/awards` · `/partners` ·
`/clients` · `/businesses` (+ `[slug]`) · `/solutions` (+ `[pillar]`) ·
`/industries` (+ `[slug]`) · `/products` (+ `[slug]`) · `/case-studies`
(+ `[slug]`) · `/cloud` · `/smart-systems` · `/bespoke` · `/scotia` ·
`/locations` · `/careers` · `/client-support` · `/contact` · `/faq` ·
`/roadmap` · `/design-system` · `/staff`.

A production build prerenders **68 routes** (the extra count comes from generated
params and metadata routes).

**Two API routes:**
- `/api/enquiry` — enquiry form submission. Airtable + Resend integration is
  **deferred to Phase 6**; the route currently has a fallback path.
- `/api/assistant` — the AI website assistant. Live, Groq-powered
  (`qwen/qwen3.8-27b`), guardrailed to approved content only, with
  prompt-injection and client-confidentiality defences tested live.

---

## 6. Verification tooling (the real one)

There is **no** `verify.mjs`. The actual scripts in `apps/web/scripts/` are:

| Script | Purpose |
|---|---|
| `verify-phase3.mjs` | 47 routes × 4 viewports (1440/768/390/360): HTTP status, horizontal overflow, console errors, internal link resolution, unique titles, canonical + description + single h1 + alt text + skip link, mobile menu behaviour, JS-disabled rendering |
| `audit-axe.mjs` | axe-core accessibility audit |
| `measure-cwv.mjs` | lab Core Web Vitals (LCP, CLS) |
| `interaction.mjs` · `check-nav.mjs` · `verify-interactive.mjs` | interaction and navigation checks |
| `screenshot*.mjs` | screenshot capture per phase |
| `diag-map.mjs` · `diag-assistant.mjs` | targeted diagnostics |

**Last recorded results:** build clean with 68 routes prerendered;
`verify-phase3.mjs` 47 routes × 4 viewports with 0 HTTP errors, 0 overflow,
0 console errors, 57/57 internal links resolving, 47/47 unique titles, all
metadata assertions passing; `measure-cwv.mjs` lab LCP 148–184 ms and CLS ≤0.001
on sampled pages.

Caveat to state honestly: these are **lab** measurements on a warm local build,
not field data, and not a substitute for a real-device Lighthouse run.

---

## 7. Phase status (from `PROJECT_STATUS.md`)

| Phase | Scope | Status |
|---|---|---|
| 0 | Repository audit, foundation, asset extraction, brand tokens | Complete |
| 1 | Next.js scaffold + typed content/claims data layer | Complete |
| 1a | Design system — tokens, type, components, demo page | Complete |
| 2 | Sharpened claims-gated copy | Complete |
| 3 | Credibility and evidence surfaces, locations | Complete |
| 4 | Engagement and digital operations | **In progress** |
| 5 | Full homepage composition | Pending (homepage is still a restrained holding page) |
| 6 | Enquiry pipeline, Airtable/Resend, spam protection | Deferred |

Phase 4 detail: the AI assistant is live. The location experience is pending.
Auth, CMS, careers screening and the full enquiry pipeline are deferred with a
written implementation plan at `docs/PHASE-4-IMPLEMENTATION-PLAN.md`.

---

## 8. Claims gate — the hard rule

A claim renders **only** when it is verified, CEO-approved and in date.

**Approved today:** 36 states served · 50+ engineers · ISO 9001:2015.

**Excluded / withheld:**
- "ICT Provider of the Year 2024" and "Nigeria's Best Visionary ICT Solutions
  Service Provider of the Year 2024" — removed, must never appear.
- Client references — written permission required before cutover.
- ISO certificate body, number and scope — not on file, so no invented detail is
  published.
- Partner certification tiers — unevidenced; five unnamed partners withheld.
- Vanguard 2019 and BusinessDay recognition — held from publication.
- Four leadership portraits missing (monograms used instead); photo consent
  outstanding.

---

## 9. Corrections to the earlier chat briefing

An earlier briefing and technical analysis were produced from a stale summary
rather than the repository. The following claims in them were **wrong**:

| Earlier claim | Actual |
|---|---|
| Site lives at `web/` | It lives at `apps/web/` |
| Dark-only, void `#070A14` / indigo `#231F5E` / mist `#E9E8F2` tokens | Light-first, navy `#0B2A5B` / logo green `#3F7D22` / light `#F4F6FA` |
| Sora display + IBM Plex body | Instrument Sans display + Inter Tight body + IBM Plex secondary |
| 13 routes | 33 page routes, 68 prerendered |
| Nigeria-map hero with office nodes | No Nigeria map component exists. A Leaflet `LocationMap` exists; "Nigeria" appears only in footer text |
| Interactive SVG company map | No such component. There is `LocationMap.tsx` (Leaflet) |
| Verifier at `web/scripts/verify.mjs` | `apps/web/scripts/verify-phase3.mjs` plus audit/CWV/interaction scripts |
| Sanity Studio + Postgres migrations scaffolded | Neither exists; the scaffold was erased 2026-12-07 |
| `framer-motion` installed but unused | Not a dependency at all |
| Claims gate = `Gated` component + `claims.ts` | `src/data/credibility.ts` + `site/CredibilityParts.tsx` |
| Chat/voice/booking endpoints | Only two API routes: `/api/enquiry`, `/api/assistant` |

Any summary written from the stale state should be disregarded and replaced with
this document.

---

## 10. Honest failures to carry forward

1. **Documented from memory, not from the disk.** The briefing and technical
   analysis were reconstructed from a session summary. Several structural facts
   were wrong. The rule from now on: read the repository before describing it.
2. **Built blind for long stretches.** Visual claims were made without running
   the verification scripts. The scripts now exist and must be the gate.
3. **Overclaimed completeness.** Deferred work (enquiry pipeline, auth, CMS,
   careers screening) was described as built in earlier summaries.
4. **A fabricated geography episode.** An earlier attempt drew a Nigeria outline
   from guessed coordinates. It was replaced with real GeoJSON, then the whole
   direction was superseded — no map component survives today.
5. **Stale memory fed the error.** A global memory file pointed at
   `web/scripts/verify.mjs`, which has not existed for some time. Corrected
   during this lockdown.

---

## 11. What to do next

1. **Phase 5** — compose the real homepage. Everything currently rests on a
   restrained holding page; this is the largest visible gap.
2. **Phase 6** — enquiry pipeline: Airtable (five tables) + Resend, spam
   protection, consent capture, lead-source tagging, and an explicit `mailto:`
   fallback if the API fails.
3. **Phase 4 remainder** — location experience, then careers screening once HR
   supplies objective must-have criteria.
4. **Content blockers to raise with the client now:** client-reference
   permission, ISO certificate details, partner certification evidence, the four
   missing leadership portraits and their photo consent.
5. **Re-run `verify-phase3.mjs` and `measure-cwv.mjs` after every change**, and
   report only what the scripts actually print.
