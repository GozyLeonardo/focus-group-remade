import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const BASE = "http://localhost:3000";
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, "../../../documentation/phase-3-screenshots");
fs.mkdirSync(OUT, { recursive: true });

const shots = [
  ["home", "/"],
  ["company", "/company"],
  ["leadership", "/leadership"],
  ["president", "/president"],
  ["case-studies", "/case-studies"],
  ["case-study-detail", "/case-studies/ghana-exim-bank-hrworkplace"],
  ["clients", "/clients"],
  ["partners", "/partners"],
  ["quality", "/quality"],
  ["awards", "/awards"],
  ["credentials", "/credentials"],
  ["contact", "/contact"],
];

const browser = await chromium.launch();
for (const [name, route] of shots) {
  for (const [label, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT, `${name}-${label}.png`), fullPage: true });
    await ctx.close();
  }
}
await browser.close();
console.log("screenshots ->", OUT, fs.readdirSync(OUT).length, "files");
