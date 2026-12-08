// Phase 1 verification — screenshots + basic assertions.
// Run: node scripts/screenshot.mjs [baseURL]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = process.argv[2] || "http://localhost:3000";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "shots");
mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-360", width: 360, height: 800 },
];

const browser = await chromium.launch();
let failures = 0;

for (const vp of viewports) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  const consoleErrors = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
  page.on("pageerror", (e) => consoleErrors.push(String(e)));

  const res = await page.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  // Horizontal overflow check
  const overflow = await page.evaluate(() => {
    const w = document.documentElement.scrollWidth;
    const vw = document.documentElement.clientWidth;
    return w - vw;
  });

  await page.screenshot({ path: `${OUT}/${vp.name}-design-system.png`, fullPage: true });

  console.log(`\n[${vp.name}] status=${res?.status()} overflow=${overflow}px consoleErrors=${consoleErrors.length}`);
  if (overflow > 0) {
    console.log(`  FAIL: horizontal overflow ${overflow}px`);
    failures++;
  }
  if (consoleErrors.length) {
    console.log(`  console errors: ${consoleErrors.join(" | ")}`);
    failures++;
  }
  if (res && res.status() >= 400) {
    console.log(`  FAIL: HTTP ${res.status()}`);
    failures++;
  }
  await page.close();
}

// Reduced-motion check (desktop)
const rmPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await rmPage.emulateMedia({ reducedMotion: "reduce" });
await rmPage.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
const revealHidden = await rmPage.evaluate(() => {
  const el = document.querySelector(".reveal");
  return el ? getComputedStyle(el).opacity : "none-found";
});
console.log(`\n[reduced-motion] .reveal opacity=${revealHidden} (expect '1')`);
if (revealHidden !== "1") failures++;

await browser.close();
console.log(`\n${failures === 0 ? "PASS" : `FAIL (${failures} issues)`}`);
process.exit(failures === 0 ? 0 : 1);
