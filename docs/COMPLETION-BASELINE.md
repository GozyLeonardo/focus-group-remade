# Completion Baseline — 2026-12-08

Current state vs. the Definitive Completion mandate. Live at https://focus-group-remade.vercel.app.

## What is already implemented (and verified)

| Area | State |
|---|---|
| Design system / tokens | **Done** — navy `#0b2a5b`, teal `#22b5c7`, midnight `#0b1830`, slate, light, divider. "Pale" `#9cc9e6` used once (border only), not a dominant treatment. |
| Homepage | **Partial** — holding page ("We own the problem." + 3 cards + marquee). Not yet a full corporate story. |
| Company / group | Done — `/company`, `/businesses` + 5 subsidiary pages. |
| Commercial | Done — `/solutions` (MISSAB+ 6+AI), `/industries` + 6, `/products` + 5, `/cloud`, `/smart-systems`, `/bespoke`, `/scotia`, `/how-we-deliver`. |
| Leadership | Done — `/leadership` (5 profiles), `/president`. |
| Case studies | Done — `/case-studies` + 14 detail pages. |
| Clients / partners / awards | Done — `/clients`, `/partners`, `/awards`. |
| Credentials / quality | Done — `/credentials`, `/quality` (ISO request-only). |
| Contact | **Partial** — intent-routed `mailto:` only. No real form / backend submission. |
| AI assistant | **Partial** — Groq-powered, guardrailed, live. **Missing mandatory name+email capture** before chat, personalisation, voice. |
| Locations | **Missing** — no interactive map. |
| Careers | **Missing** — no recruitment flow. |
| Airtable | **Missing** — no integration (credentials not supplied). |
| CMS + dashboard + auth | **Missing** — no auth, no database, no admin UI. |
| Newsletter | **Missing**. |
| SEO / a11y / perf | Done to a point — sitemap, robots, JSON-LD, unique metadata, skip link, `next/image`; 47-route Playwright verifier; lab CWV measured. |

## Gap classification

**Autonomous (I can build now, no external deps):**
1. AI name+email capture (mandatory) + personalisation.
2. Interactive locations page (MapLibre GL + OSM — free, already decided).
3. Full corporate homepage (complete the holding page into a real story).
4. Real contact form (server-side, spam-protected) with a durable submission path.

**Blocked on external inputs (cannot complete without credentials/decisions):**
1. **Airtable** — needs base ID + personal access token (or decision to use Postgres instead).
2. **CMS + auth** — needs a database (self-hosted Postgres vs Neon) + auth approach + MFA scope.
3. **Careers file uploads** — needs storage (S3/Vercel Blob/disk) + malware-scanning choice.
4. **Newsletter** — needs a destination (Airtable table / Postgres / ESP).
5. **Voice** — optional; needs a TTS/STT provider decision.

## Required decisions (management)

1. Airtable vs Postgres as the lead/destination backend (earlier decision said "defer Airtable → Postgres"; this mandate re-asks for Airtable).
2. Database provider for CMS (self-hosted Postgres on company servers vs Neon/managed).
3. Auth approach (self-hosted Auth.js/Better Auth + TOTP vs managed) — earlier "placeholder".
4. CV storage + malware scanning.
5. Newsletter destination + consent copy.

## Execution order (dependency-based)

1. AI name/email capture + personalisation (autonomous).
2. Full homepage (autonomous).
3. Locations page (autonomous).
4. Contact form + durable submission + (then) Airtable/Postgres write once backend chosen.
5. Auth + DB → CMS dashboard.
6. Careers (on auth + storage).
7. Newsletter (on destination choice).
8. Full test/visual/accessibility/performance pass.

*Status: Stage 1 baseline established. Awaiting decisions on items 1–5 to unblock the integration workstreams; autonomous items can proceed now.*

## Update — 2026-12-08 (build session)

Built this session:
- **Airtable enquiry integration** — `/api/enquiry` writes to the Airtable "EMPIRE OS" base `LEADS` table (token supplied). Contact page now uses a real validated form (name, email, category, message, consent).
- **AI name/email capture + personalisation** — the assistant now requires name + valid email before the conversation and greets the visitor by name.

**Internal company infrastructure required for the remaining workstreams** (not buildable without it):
- CMS + staff dashboard → needs a database and auth (Postgres + Auth.js/Better Auth, on company servers).
- Careers CV upload → needs file storage + malware scanning.
- Newsletter → needs a destination table/ESP.
- Voice interaction → needs a TTS/STT provider.

Airtable token scope note: the token can write records but cannot create tables or fields. The `LEADS` table (Email/Tool/Source/Captured) is used; name and message are carried in the `Source` field until the owner adds dedicated fields.
