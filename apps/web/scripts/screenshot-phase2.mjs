import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const BASE = "http://localhost:3000";
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, "../../../documentation/phase-2-screenshots");
fs.mkdirSync(OUT, { recursive: true });

const shots = [
  ["solutions", "/solutions"],
  ["businesses", "/businesses"],
  ["products", "/products"],
  ["product-hrworkplace", "/products/hrworkplace"],
  ["business-infrafocus", "/businesses/infrafocus"],
  ["industries", "/industries"],
  ["industry-telecommunications", "/industries/telecommunications"],
  ["cloud", "/cloud"],
  ["smart-systems", "/smart-systems"],
  ["how-we-deliver", "/how-we-deliver"],
  ["scotia", "/scotia"],
  ["bespoke", "/bespoke"],
  ["contact", "/contact"],
];

const browser = await chromium.launch();
for (const [name, route] of shots) {
  for (const [label, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(OUT, `${name}-${label}.png`), fullPage: true });
    await ctx.close();
  }
}
await browser.close();
console.log("screenshots ->", OUT, fs.readdirSync(OUT).length, "files");
