import { chromium } from "playwright";
import { edgeLaunchArgs } from "./edge.mjs";

const BASE = "https://focus-group-remade.vercel.app";
const args = await edgeLaunchArgs(new URL(BASE).hostname);
const b = await chromium.launch({ args });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const reqs = [];
p.on("request", (r) => { if (/arcgisonline|openstreetmap/.test(r.url())) reqs.push(r.url().slice(0, 80)); });

await p.goto(BASE + "/locations", { waitUntil: "domcontentloaded" });
await p.waitForTimeout(3000);
console.log("before layers:", await p.locator(".leaflet-tile-pane .leaflet-layer").count());
console.log("before imgs:", await p.locator(".leaflet-tile-pane img").count());

const radios = p.locator(".leaflet-control-layers-base input");
console.log("radios:", await radios.count());
await radios.nth(1).click({ force: true });
await p.waitForTimeout(4000);

console.log("after layers:", await p.locator(".leaflet-tile-pane .leaflet-layer").count());
const srcs = await p.locator(".leaflet-tile-pane img").evaluateAll((els) => els.slice(0, 3).map((e) => e.getAttribute("src")));
console.log("after imgs sample:", JSON.stringify(srcs));
console.log("controlled:", await p.locator(".leaflet-control-layers-base input").nth(1).isChecked());
console.log("requests:", reqs.length, JSON.stringify(reqs.slice(0, 3)));
await b.close();
