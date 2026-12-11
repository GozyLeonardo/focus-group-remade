import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { edgeLaunchArgs } from "./edge.mjs";

const BASE = process.env.BASE_URL ?? "https://focus-group-remade.vercel.app";
const args = await edgeLaunchArgs(new URL(BASE).hostname);

const routes = [
  "/", "/company", "/leadership", "/case-studies", "/contact",
  "/solutions", "/products/hrworkplace", "/industries", "/locations",
  "/careers", "/quality", "/partners",
  "/careers/network-engineer", "/careers/quality-manager",
  "/faq", "/client-support",
];

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
];

const browser = await chromium.launch({ args });
const summary = new Map();

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  for (const route of routes) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 45000 });
        break;
      } catch {
        if (attempt === 1) throw new Error(`could not load ${route}`);
        await page.waitForTimeout(1500);
      }
    }
    await page.waitForTimeout(900);
    const res = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    for (const v of res.violations) {
      const key = `${v.id} | ${v.impact} | ${v.help}`;
      const entry = summary.get(key) ?? { count: 0, routes: new Set(), nodes: 0, sample: "" };
      entry.count += 1;
      entry.routes.add(`${vp.name}${route}`);
      entry.nodes += v.nodes.length;
      if (!entry.sample) entry.sample = (v.nodes[0]?.target?.join(" ") ?? "") + " :: " + (v.nodes[0]?.failureSummary ?? "").split("\n")[1];
      summary.set(key, entry);
    }
  }
  await ctx.close();
}

await browser.close();

const rows = [...summary.entries()].sort((a, b) => b[1].nodes - a[1].nodes);
console.log(`\nVIOLATION TYPES: ${rows.length}`);
for (const [key, v] of rows) {
  console.log(`\n- ${key}`);
  console.log(`  nodes: ${v.nodes} | pages: ${[...v.routes].slice(0, 6).join(", ")}${v.routes.size > 6 ? ` (+${v.routes.size - 6})` : ""}`);
  if (v.sample) console.log(`  eg: ${v.sample.slice(0, 160)}`);
}
if (!rows.length) console.log("None. 0 violations across all audited pages.");
