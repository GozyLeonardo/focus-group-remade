import { chromium } from "playwright";
const BASE = "http://localhost:3000";
const pages = ["/", "/company", "/leadership", "/case-studies", "/clients", "/quality"];
const browser = await chromium.launch();
const rows = [];
for (const route of pages) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + route, { waitUntil: "load" });
  const metrics = await page.evaluate(
    () =>
      new Promise((resolve) => {
        let lcp = 0;
        let cls = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) lcp = e.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) if (!e.hadRecentInput) cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
        setTimeout(() => {
          const nav = performance.getEntriesByType("navigation")[0];
          const fcp = performance.getEntriesByName("first-contentful-paint")[0];
          resolve({
            lcp: Math.round(lcp),
            cls: Number(cls.toFixed(3)),
            ttfb: Math.round(nav?.responseStart ?? 0),
            fcp: Math.round(fcp?.startTime ?? 0),
          });
        }, 2500);
      })
  );
  const bytes = await page.evaluate(() =>
    performance.getEntriesByType("resource").reduce((n, r) => n + (r.transferSize || 0), 0)
  );
  rows.push({ route, ...metrics, kb: Math.round(bytes / 1024) });
  await ctx.close();
}
await browser.close();
console.log("route\tLCP(ms)\tCLS\tTTFB(ms)\tFCP(ms)\tTransfer(KB)");
for (const r of rows) console.log(`${r.route}\t${r.lcp}\t${r.cls}\t${r.ttfb}\t${r.fcp}\t${r.kb}`);
