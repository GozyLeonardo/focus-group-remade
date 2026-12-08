# Focus Group Limited — Corporate Website (rebuild)

Premium, enterprise-grade corporate website for Focus Group Limited, an integrated
ICT group in Nigeria with five specialist businesses.

- **Build home:** this directory
- **Live (current site, until cutover):** https://focus-group-gamma.vercel.app
- **Source material:** `Documents/` (Build Guide, Claims) + `../Foundational Documents/`
- **Brand assets (originals):** `../design/`
- **Copy rules:** `../docs/brand-voice.md`
- **Claims register:** `../docs/claims-register.md`

## Status

See `PROJECT_STATUS.md` — updated after every phase.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · framer-motion.
Content lives in a versioned, typed single source of truth; a custom CMS dashboard
arrives in a later phase.

## Structure (planned)

```
apps/web/        the Next.js application
packages/content copy + claims, single source of truth
```

## Getting started

```bash
npm install
npm run dev
```

Secrets: copy `.env.example` to `apps/web/.env.local` and fill names with values.
Never commit real secrets.
