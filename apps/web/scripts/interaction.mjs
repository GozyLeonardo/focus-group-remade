import { chromium } from "playwright";

const BASE = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch();
let fail = 0;

// Mobile nav open/close
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
  const toggle = page.locator('button[aria-label="Open menu"]');
  await toggle.click();
  const expanded = await page.locator('button[aria-label="Close menu"]').getAttribute("aria-expanded");
  const panelVisible = await page.locator('nav[aria-label="Mobile"]').isVisible();
  console.log(`[mobile-nav] expanded=${expanded} panelVisible=${panelVisible}`);
  if (expanded !== "true" || !panelVisible) fail++;
  await page.close();
}

// Keyboard focus ring on primary button
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
  const btn = page.locator("a.btn-primary").first();
  await btn.focus();
  const outline = await btn.evaluate((el) => {
    const s = getComputedStyle(el);
    return { style: s.outlineStyle, width: s.outlineWidth };
  });
  console.log(`[focus-ring] outline=${outline.style} ${outline.width}`);
  if (outline.style === "none") fail++;
  await page.close();
}

// Count h1 on design-system (heading hierarchy sanity)
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/design-system`, { waitUntil: "networkidle" });
  const h1 = await page.locator("h1").count();
  console.log(`[headings] h1 count=${h1} (expect 1)`);
  if (h1 !== 1) fail++;
  await page.close();
}

await browser.close();
console.log(fail === 0 ? "INTERACTION PASS" : `INTERACTION FAIL (${fail})`);
process.exit(fail === 0 ? 0 : 1);
