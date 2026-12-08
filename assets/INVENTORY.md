# Asset Inventory — Focus Group Limited

Source of truth for every asset this build may serve. Originals live in
`../design/`; this `assets/` directory is the working copy for the new build.

Rule: **never redraw, recolor or trace a logo.** Use these files as-is.

## Logos — group

| File | Dimensions | Source | Status |
|---|---|---|---|
| `logos/focusgroup-logo-web.png` | 347×80 | website (mail.infrafocus.ng, 2023) | ✅ use |
| `logos/logo-transparent.png` | 512×512 | website (2024) | backup / OG |

## Logos — subsidiaries (white-tile artwork; assume white background)

| File | Business | Dimensions | Source |
|---|---|---|---|
| `subsidiaries/logo-infrafocus.png` | InfraFocus | 304×72 | focusgroupng.net |
| `subsidiaries/logo-connectfocus.png` | ConnectFocus | 304×72 | focusgroupng.net |
| `subsidiaries/logo-softfocus.png` | SoftFocus | 304×72 | focusgroupng.net |
| `subsidiaries/logo-smartfocus.png` | SmartFocus | 767×230 | focusgroupng.net |
| `subsidiaries/logo-softsolutions.png` | SoftSolutions Concept | 304×72 | focusgroupng.net |

## Photography

| File | Dimensions | Subject |
|---|---|---|
| `photography/ceo-oladipo-raji.jpg` | 2048×2560 | Dr. Oladipo Raji, DBA — President/CEO portrait |

## Brand furniture

| File | Dimensions | Notes |
|---|---|---|
| `brand/fg-assets.png` | 3085×26 | group brand stripe |
| `brand/mapbg.png` | 1241×485 | Nigeria coverage map (low visibility at UI scale) |

## Partners / OEM logos

| File | Dimensions |
|---|---|
| `partners/partner-01..11.png` | 520×190 each (11 files) |

> Mapping to partner names is unverified. Treat these as placeholders until the
> claims register confirms which OEM/partner each corresponds to.

## Raw — higher-resolution logo candidates (REQUIRES HUMAN REVIEW)

Extracted from `Foundational Documents/Group & Subsidiary Logos.pptx`. These are
**higher resolution** than the website logos (~824×175 vs 304×72) but **unnamed**
(image1–13). A blind model cannot tell which file is which business.

| File | Dimensions | Bytes |
|---|---|---|
| `raw/logos-pptx/image1.png` | 845×195 | 70 KB |
| `raw/logos-pptx/image2.png` | 847×185 | 62 KB |
| `raw/logos-pptx/image3.png` | 824×175 | 52 KB |
| `raw/logos-pptx/image4.png` | 824×176 | 47 KB |
| `raw/logos-pptx/image5.png` | 828×176 | 47 KB |
| `raw/logos-pptx/image6.png` | 825×175 | 41 KB |
| `raw/logos-pptx/image7.png` | 826×175 | 67 KB |
| `raw/logos-pptx/image8.png` | 826×175 | 61 KB |
| `raw/logos-pptx/image9.png` | 403×560 | 26 KB (vertical) |
| `raw/logos-pptx/image10.png` | 677×169 | 261 KB |
| `raw/logos-pptx/image11.png` | 677×169 | 259 KB |
| `raw/logos-pptx/image12.png` | 767×230 | 97 KB (matches smartfocus size) |
| `raw/logos-pptx/image13.png` | 803×225 | 95 KB |

**Action for human:** confirm which `image*.png` maps to which subsidiary / group
wordmark. If higher-res versions are confirmed, they replace the 304×72 website
copies. `image9` (403×560) may be the stacked/vertical group logo.

## Not yet extracted

- `FG Profile Presentation.pptx` — 65 media items, including large photos
  (image1 13.8 MB, image63 11.6 MB) likely to be office/leadership photography.
  Not extracted in Phase 0 (names unknown; would be `raw/profile-pptx/`). Extract
  on demand once a specific image is needed.
- Leadership portraits for the four non-CEO executives: **not present** in
  `design/photography/`. The Company Profile PDFs may contain them; pending
  photo-consent (claims register L-06).
