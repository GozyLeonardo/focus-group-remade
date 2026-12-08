# Technical Audit — Focus Group Limited

Phase 0 deliverable. Audited against the live build (`../app/`) and the new build home.

## 1. Versions (live `app/`)

| Package | Version |
|---|---|
| next | 16.4.5 |
| react / react-dom | 19.3.0 |
| typescript | ^5 |
| tailwindcss | ^4 (via `@tailwindcss/postcss` + `@tailwindcss/turbopack`) |
| framer-motion | ^14.10.1 |
| eslint / eslint-config-next | ^9 / 16.4.5 |

**Note:** local WSL `node` is v18.19.1, but Next 16 requires **Node ≥ 20.9**.
The build runs on Vercel (node 20+) — local dev needs a newer node (nvm has 22.22.3).
Flag for Phase 1.

## 2. App Router structure (live `app/src/app/`)

Routes present (13 + 3 API):

```
app/
├─ page.tsx                 home
├─ layout.tsx               root layout
├─ template.tsx             page-enter animation
├─ globals.css              tokens + .dark layer
├─ about/                   about
├─ president/               group president
├─ businesses/              index
├─ businesses/[slug]/       InfraFocus · SoftFocus · SmartFocus · ConnectFocus · SoftSolutions
├─ services/                index (6 services)
├─ services/[slug]/
├─ solutions/               combined businesses + services
├─ clients/                 award + partner positioning
├─ careers/                 roles shell
├─ client-support/          support + ticket form
├─ contact/                 offices + enquiry form
├─ faq/                     accordion
└─ api/
   ├─ contact/route.ts      Resend → mailto fallback
   ├─ chat/route.ts         Groq assistant
   └─ status/route.ts       health JSON
```

`force-dynamic` on all routes (server-rendered every request).

## 3. Components (live `app/src/components/`)

`Header`, `Footer`, `HeroVideo`, `Sections`, `PageParts`, `Ui`, `FaqList`,
`BusinessFilter`, `ChatWidget`, `ThemeToggle`, `Preloader`, `Motion`.

## 4. Backend infrastructure (live)

- `api/contact` — sends via Resend when `RESEND_API_KEY` set; else prefilled `mailto:`.
- `api/chat` — Groq, knowledge is a **hard-coded prompt**, not a verified index.
- `api/status` — health check.
- **No database, no CMS, no rate limiting, no Turnstile, no claims enforcement.**

## 5. Environment (live `app/.env.local`)

Present: `VERCEL_OIDC_TOKEN`, `GROQ_API_KEY`. (Values not inspected.)

## 6. Tests & deployment

- **No tests** (`*.test.*` / `*.spec.*` → none found).
- **No `vercel.json`** — deploy is via Vercel git integration / `vercel deploy` CLI.
- ESLint configured (`eslint.config.mjs`); `npm run lint`.
- `next.config.ts` allows remote images from `mail.infrafocus.ng`, `infrafocus.ng`, `images.unsplash.com`.

## 7. Reusable vs. broken

**Reusable (carry into new build):**
- Brand assets (logos, CEO portrait, film, partner logos) — already copied to `assets/`.
- Copy in `../app/src/data/site.ts` (businesses, services, offices, president speech) — on-voice, but claims-gating is absent.
- Playwright verifier `../app/web/scripts/verify.mjs` (the older `Focus Group Professional Website` copy was erased; the reference lives at `../app/`? — re-confirm in Phase 7).
- `force-dynamic` + CSS-safe reveal pattern (content never stuck invisible without JS).

**Broken / incomplete (live):**
- Chat knowledge is hard-coded, not verified → rebuild in later phase.
- Careers page is a shell (email only, no screening).
- Claims are untracked — no register ID/owner/status in copy.
- Partner logos (11) unnamed → map to verified OEMs before publishing.

## 8. Proposed App Router structure (new build)

Follow the master spec §9 IA. Proposed route tree (Phase 5 builds these):

```
apps/web/src/app/
├─ page.tsx                          home
├─ about/page.tsx                    about focus group
├─ approach/page.tsx                 our approach
├─ industries/page.tsx               industries
├─ leadership/page.tsx               leadership
├─ president/page.tsx                group president
├─ locations/page.tsx                locations + map
├─ partners/page.tsx                 partners / OEM
├─ news/page.tsx                     news & insights (list)
├─ news/[slug]/page.tsx              article
├─ contact/page.tsx                  contact
├─ businesses/[slug]/page.tsx        InfraFocus · ConnectFocus · SoftFocus · SmartFocus · SoftSolutions
├─ products/hhrworkplace/page.tsx    HRWorkplace
├─ products/e-ligal/page.tsx         e-Ligal
├─ solutions/page.tsx                solution discovery (by problem)
├─ ecosystem/page.tsx                interactive ecosystem map
├─ careers/page.tsx                  careers portal
└─ api/
   ├─ contact/route.ts
   ├─ newsletter/route.ts
   ├─ assistant/route.ts
   └─ status/route.ts
```

Data layer (Phase 1): `packages/content/` — typed businesses, services, solutions,
claims, offices, leadership; plus `packages/tokens/` generated CSS variables.

## 9. Verdict

Live build is a strong visual + copy foundation but lacks the spec's core systems
(claims gate, mega-menu, ecosystem map, solution discovery, Airtable lead capture,
AI assistant with lead capture, careers screening, locations map). These are new work,
not fixes to the old site.
