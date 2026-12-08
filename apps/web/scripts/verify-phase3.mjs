import { chromium } from "playwright";

const BASE = "http://localhost:3000";

const routes = [
  "/", "/company", "/leadership", "/president", "/case-studies", "/clients",
  "/partners", "/quality", "/awards", "/credentials", "/contact", "/how-we-deliver",
  "/scotia", "/cloud", "/smart-systems", "/bespoke", "/solutions", "/businesses",
  "/products", "/industries",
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
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small", width: 360, height: 780 },
];

const failures = [];
const allLinks = new Set();
const consoleErrors = [];
const titles = new Map();
const seoIssues = [];

const browser = await chromium.launch();

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`${vp.name} ${page.url()} :: ${m.text()}`); });
  page.on("pageerror", (e) => consoleErrors.push(`${vp.name} PAGEERROR :: ${e.message}`));

  for (const route of routes) {
    try {
      const res = await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 30000 });
      const status = res?.status() ?? 0;
      if (status !== 200) failures.push(`${vp.name} ${route} -> HTTP ${status}`);
      await page.waitForTimeout(100);

      const overflow = await page.evaluate(() => {
        const docW = document.documentElement.clientWidth;
        const scrollW = document.documentElement.scrollWidth;
        let worst = null;
        if (scrollW > docW + 1) {
          for (const el of Array.from(document.querySelectorAll("body *"))) {
            const r = el.getBoundingClientRect();
            if ((r.right > docW + 1 || r.left < -1) && !["script","style","link","meta"].includes(el.tagName.toLowerCase())) {
              if (!worst || r.right > worst.right) worst = { right: Math.round(r.right), tag: el.tagName.toLowerCase(), cls: (el.className||"").toString().slice(0,60) };
            }
          }
        }
        return { docW, scrollW, worst };
      });
      if (overflow.scrollW > overflow.docW + 1) failures.push(`${vp.name} OVERFLOW ${route} doc=${overflow.docW} scroll=${overflow.scrollW} el=${JSON.stringify(overflow.worst)}`);

      const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
      for (const h of hrefs) if (h && h.startsWith("/")) allLinks.add(h.split("?")[0].split("#")[0]);

      if (vp.name === "desktop") {
        const info = await page.evaluate(() => ({
          title: document.title,
          desc: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
          h1: document.querySelectorAll("h1").length,
          imgsNoAlt: Array.from(document.querySelectorAll("img")).filter((i) => !i.hasAttribute("alt")).length,
          ld: !!document.querySelector('script[type="application/ld+json"]'),
          skip: !!document.querySelector('a[href="#main"]'),
        }));
        if (!info.title || info.title.length < 8) seoIssues.push(`${route} title weak: ${info.title}`);
        if (!info.desc || info.desc.length < 40) seoIssues.push(`${route} meta description weak (${info.desc.length})`);
        if (!info.canonical) seoIssues.push(`${route} missing canonical`);
        if (info.h1 !== 1) seoIssues.push(`${route} h1 count = ${info.h1}`);
        if (info.imgsNoAlt > 0) seoIssues.push(`${route} ${info.imgsNoAlt} img without alt`);
        if (!info.skip) seoIssues.push(`${route} missing skip link`);
        if (titles.has(info.title)) seoIssues.push(`duplicate title "${info.title}" on ${route} and ${titles.get(info.title)}`);
        else titles.set(info.title, route);
      }
    } catch (e) {
      failures.push(`${vp.name} ${route} -> ERROR ${e.message}`);
    }
  }
  await ctx.close();
}

// Internal links
const linkFailures = [];
for (const link of allLinks) {
  try {
    const res = await fetch(BASE + link, { redirect: "manual" });
    if (res.status >= 400) linkFailures.push(`${link} -> ${res.status}`);
  } catch (e) { linkFailures.push(`${link} -> ${e.message}`); }
}

// Sitemap + robots
const sitemapRes = await fetch(BASE + "/sitemap.xml");
const sitemapXml = await sitemapRes.text();
const sitemapUrls = (sitemapXml.match(/<loc>/g) || []).length;
const robotsRes = await fetch(BASE + "/robots.txt");
const robotsTxt = await robotsRes.text();
if (sitemapRes.status !== 200) failures.push("sitemap.xml not 200");
if (robotsRes.status !== 200 || !robotsTxt.includes("sitemap")) failures.push("robots.txt missing sitemap");

// JS-disabled rendering check
const nojsCtx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
const nojsPage = await nojsCtx.newPage();
for (const r of ["/company", "/leadership", "/case-studies", "/quality"]) {
  await nojsPage.goto(BASE + r, { waitUntil: "domcontentloaded" });
  const visible = await nojsPage.evaluate(() => {
    const main = document.querySelector("main");
    return !!main && (main.textContent || "").trim().length > 400;
  });
  if (!visible) failures.push(`JS disabled: ${r} renders little/no content`);
}
await nojsCtx.close();

// Nav + mobile menu
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mpage = await ctx.newPage();
await mpage.goto(BASE + "/company", { waitUntil: "networkidle" });
const navOk = await mpage.evaluate(() => {
  const primary = document.querySelector('nav[aria-label="Primary"]');
  return { header: !!document.querySelector("header"), links: primary ? primary.querySelectorAll("a").length : 0 };
});
let mobileMenuOk = false;
try {
  await mpage.click('button[aria-label="Open menu"]');
  await mpage.waitForTimeout(250);
  mobileMenuOk = await mpage.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Mobile"]');
    if (!nav) return false;
    const overlay = nav.parentElement;
    return nav.textContent.includes("Quality") && parseFloat(getComputedStyle(overlay).opacity) > 0.9;
  });
} catch (e) { failures.push(`mobile menu: ${e.message}`); }
if (!navOk.header || navOk.links < 5) failures.push("primary nav missing/incomplete");
if (!mobileMenuOk) failures.push("mobile menu failed");
await ctx.close();

await browser.close();

const uniqConsole = [...new Set(consoleErrors)].filter((e) => !e.includes("favicon") && !e.includes("404"));

console.log("\n===== PHASE 3 VERIFICATION =====");
console.log(`Routes: ${routes.length} x ${viewports.length} viewports`);
console.log(`Internal links resolved: ${allLinks.size}`);
console.log(`Sitemap URLs: ${sitemapUrls} | robots sitemap: ${robotsTxt.includes("sitemap")}`);
console.log(`Nav: ${JSON.stringify(navOk)} mobile menu: ${mobileMenuOk}`);
console.log(`Unique titles: ${titles.size}/${routes.length}`);

console.log(`\n-- Layout/status failures (${failures.length}) --`);
failures.slice(0, 50).forEach((f) => console.log("  ✗ " + f));
console.log(`\n-- SEO/a11y issues (${seoIssues.length}) --`);
seoIssues.slice(0, 50).forEach((f) => console.log("  ✗ " + f));
console.log(`\n-- Broken links (${linkFailures.length}) --`);
linkFailures.slice(0, 50).forEach((f) => console.log("  ✗ " + f));
console.log(`\n-- Console errors (${uniqConsole.length}) --`);
uniqConsole.slice(0, 30).forEach((f) => console.log("  ✗ " + f));

const ok = failures.length === 0 && linkFailures.length === 0 && seoIssues.length === 0 && uniqConsole.length === 0;
console.log(`\nRESULT: ${ok ? "PASS" : "FAIL"}`);
process.exit(ok ? 0 : 1);
