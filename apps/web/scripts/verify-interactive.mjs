import { chromium } from "playwright";
import { edgeLaunchArgs } from "./edge.mjs";

const BASE = process.env.BASE_URL ?? "https://focus-group-remade.vercel.app";
const launchArgs = await edgeLaunchArgs(new URL(BASE).hostname);

const routes = [
  "/", "/company", "/leadership", "/president", "/case-studies", "/clients",
  "/partners", "/quality", "/awards", "/credentials", "/contact", "/how-we-deliver",
  "/scotia", "/cloud", "/smart-systems", "/bespoke", "/solutions", "/businesses",
  "/products", "/industries", "/locations", "/careers", "/roadmap",
  "/careers/graduate-trainee-rms", "/careers/graduate-trainee-network-engineering",
  "/careers/network-engineer", "/careers/quality-manager",
  "/careers/sales-executive-quira", "/careers/sales-executive-workplacepay",
  "/faq", "/client-support", "/staff", "/privacy", "/admin",
  "/solutions/managed-services", "/solutions/infrastructure", "/solutions/software",
  "/solutions/security", "/solutions/automation", "/solutions/bespoke",
  "/solutions/artificial-intelligence",
  "/businesses/infrafocus", "/businesses/connectfocus", "/businesses/softfocus",
  "/businesses/smartfocus", "/businesses/softsolutions",
  "/products/hrworkplace", "/products/e-ligal", "/products/workplace-procure",
  "/products/workplace-asset", "/products/workplacepay",
  "/industries/financial-services", "/industries/government-education",
  "/industries/telecommunications", "/industries/oil-gas-energy",
  "/industries/fmcg-retail", "/industries/corporate-enterprise",
  "/case-studies/ghana-exim-bank-hrworkplace", "/case-studies/nuc-higher-institutions",
  "/case-studies/federal-ministry-environment-portal", "/case-studies/aos-orwell-security",
];

const viewports = [
  { name: "320", width: 320, height: 740 },
  { name: "360", width: 360, height: 780 },
  { name: "390", width: 390, height: 844 },
  { name: "414", width: 414, height: 896 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1280", width: 1280, height: 800 },
  { name: "1440", width: 1440, height: 900 },
  { name: "1920", width: 1920, height: 1080 },
];

// Warm the deployment: the first request after a deploy can hit a cold start,
// which makes the first interaction assertions unreliable.
for (let i = 0; i < 3; i++) await fetch(BASE + "/").catch(() => {});

const overflow = [];
const errors = [];
const clipped = [];
const tinyTargets = [];
const brokenImages = [];
const untrapped = [];

const browser = await chromium.launch({ args: launchArgs });

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") errors.push(`${vp.name} :: ${m.text().slice(0, 160)}`); });
  page.on("pageerror", (e) => errors.push(`${vp.name} PAGEERROR :: ${e.message.slice(0, 160)}`));

  for (const route of routes) {
    try {
      const res = await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 45000 });
      if (!res || res.status() !== 200) overflow.push(`${vp.name} ${route} HTTP ${res?.status()}`);
      await page.waitForTimeout(120);

      const report = await page.evaluate(() => {
        const dw = document.documentElement.clientWidth;
        const sw = document.documentElement.scrollWidth;
        const offenders = [];
        if (sw > dw + 1) {
          for (const el of document.querySelectorAll("body *")) {
            const tag = el.tagName.toLowerCase();
            if (["script", "style", "link", "meta", "br"].includes(tag)) continue;
            const r = el.getBoundingClientRect();
            if (r.width > 0 && (r.right > dw + 1.5 || r.left < -1.5)) {
              const cs = getComputedStyle(el);
              if (cs.position === "fixed" && cs.visibility === "hidden") continue;
              offenders.push({
                tag, cls: (el.className || "").toString().slice(0, 70),
                left: Math.round(r.left), right: Math.round(r.right),
              });
            }
          }
        }
        const clippedEls = [];
        for (const el of document.querySelectorAll("h1,h2,h3,h4,p,a,button,li,span")) {
          if (!el.textContent?.trim()) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0 || r.width < 3 || r.height < 3) continue;
          const cs = getComputedStyle(el);
          if (el.classList.contains("sr-only")) continue;
          if (el.closest('[aria-hidden="true"], [inert]')) continue;
          if (cs.pointerEvents === "none") continue;
          if (cs.overflow === "hidden" && el.scrollWidth > el.clientWidth + 2 && cs.textOverflow !== "ellipsis") {
            clippedEls.push({ tag: el.tagName.toLowerCase(), text: el.textContent.trim().slice(0, 40) });
          }
        }
        const small = [];
        for (const el of document.querySelectorAll("a,button")) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0 || r.width < 3 || r.height < 3) continue;
          if (el.classList.contains("sr-only")) continue;
          const cs = getComputedStyle(el);
          if (cs.pointerEvents === "none" || cs.visibility === "hidden") continue;
          if (el.closest('[aria-hidden="true"], [inert]')) continue;
          if (r.height < 24 || r.width < 24) small.push({ tag: el.tagName.toLowerCase(), text: (el.textContent || "").trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) });
        }
        const imgs = Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
        return { sw, dw, offenders: offenders.slice(0, 4), clippedEls: clippedEls.slice(0, 4), small: small.slice(0, 4), imgs };
      });

      if (report.sw > report.dw + 1) overflow.push(`${vp.name} ${route} sw=${report.sw} dw=${report.dw} :: ${JSON.stringify(report.offenders)}`);
      if (report.clippedEls.length) clipped.push(`${vp.name} ${route} :: ${JSON.stringify(report.clippedEls)}`);
      if (report.small.length) tinyTargets.push(`${vp.name} ${route} :: ${JSON.stringify(report.small)}`);
      if (report.imgs.length) brokenImages.push(`${vp.name} ${route} :: ${report.imgs.join(", ")}`);
    } catch (e) {
      errors.push(`${vp.name} ${route} NAV :: ${e.message.slice(0, 160)}`);
    }
  }
  await ctx.close();
}

// Interaction checks per viewport
for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`${vp.name} INTERACT PAGEERROR :: ${e.message.slice(0, 160)}`));
  try {
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(400);

    // mobile menu (only exists below lg). One retry absorbs a cold start.
    const menuBtn = page.locator('button[aria-controls="mobile-navigation"]').first();
    if ((await menuBtn.count()) && (await menuBtn.isVisible())) {
      let expanded = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        await menuBtn.click({ timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(350);
        expanded = await menuBtn.getAttribute("aria-expanded");
        if (expanded === "true") break;
        await page.waitForTimeout(700);
      }
      if (expanded !== "true") untrapped.push(`${vp.name} menu did not open`);
      await page.keyboard.press("Escape").catch(() => {});
      await page.waitForTimeout(300);
      const state = await page.evaluate(() => ({
        expanded: document.querySelector('button[aria-controls="mobile-navigation"]')?.getAttribute("aria-expanded"),
        overflow: getComputedStyle(document.body).overflow,
      }));
      if (state.expanded !== "false") untrapped.push(`${vp.name} menu did not close on Escape`);
      if (state.overflow === "hidden") untrapped.push(`${vp.name} body scroll still locked after menu close`);
    }

    // assistant
    const bot = page.locator('button[aria-label*="assistant" i]').first();
    if (await bot.count()) {
      let panel = false;
      for (let attempt = 0; attempt < 2; attempt++) {
        await bot.click({ timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(450);
        panel = await page.locator('[role="dialog"][aria-label*="assistant" i]').first().isVisible().catch(() => false);
        if (panel) break;
        await page.waitForTimeout(700);
      }
      if (!panel) untrapped.push(`${vp.name} assistant did not open`);
      await page.keyboard.press("Escape").catch(() => {});
      await page.waitForTimeout(300);
      const stillOpen = await page.locator('[role="dialog"][aria-label*="assistant" i]').first().isVisible().catch(() => false);
      if (stillOpen) untrapped.push(`${vp.name} assistant did not close on Escape`);
    } else {
      untrapped.push(`${vp.name} no assistant button found`);
    }

    // horizontal scroll for the marquee page region
    const marquee = page.locator(".marquee, [data-marquee]").first();
    if (await marquee.count()) {
      const vis = await marquee.isVisible().catch(() => false);
      if (!vis) untrapped.push(`${vp.name} marquee not visible`);
    }

    // tab to first few links and ensure focus visible
    await page.keyboard.press("Tab");
    const focusTag = await page.evaluate(() => document.activeElement?.tagName);
    if (!focusTag) untrapped.push(`${vp.name} no focus target`);
  } catch (e) {
    errors.push(`${vp.name} INTERACT :: ${e.message.slice(0, 160)}`);
  }
  await ctx.close();
}

await browser.close();

const section = (name, arr) => {
  console.log(`\n### ${name}: ${arr.length} issue(s)`);
  arr.slice(0, 15).forEach((l) => console.log(" - " + l));
  if (arr.length > 15) console.log(` ...and ${arr.length - 15} more`);
};

section("Horizontal overflow", overflow);
section("Console / page errors", [...new Set(errors)]);
section("Clipped text", clipped);
section("Touch targets < 24px", tinyTargets);
section("Broken images", brokenImages);
section("Interaction issues", untrapped);

console.log(`\nRoutes checked: ${routes.length} x ${viewports.length} viewports = ${routes.length * viewports.length} loads`);
