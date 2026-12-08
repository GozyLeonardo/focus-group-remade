import { chromium } from "playwright";
const BASE = "https://focus-group-remade.vercel.app";
const routes = ["/", "/company", "/case-studies", "/industries/telecommunications", "/careers", "/contact", "/locations"];
const b = await chromium.launch();
const over = [];
for (const w of [320, 360, 390, 768, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 850 } });
  const p = await ctx.newPage();
  for (const r of routes) {
    await p.goto(BASE + r, { waitUntil: "domcontentloaded", timeout: 45000 });
    await p.waitForTimeout(120);
    const o = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, dw: document.documentElement.clientWidth }));
    if (o.sw > o.dw + 1) over.push(`${w}${r} ${o.sw}/${o.dw}`);
  }
  await ctx.close();
}
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
const fonts = await p.evaluate(() => {
  const h1 = document.querySelector("h1");
  const body = document.querySelector("p");
  return {
    h1: h1 ? getComputedStyle(h1).fontFamily : null,
    body: body ? getComputedStyle(body).fontFamily : null,
    loaded: Array.from(document.fonts).filter(f => f.status === "loaded").map(f => f.family).slice(0, 6),
    h1size: h1 ? getComputedStyle(h1).fontSize : null,
  };
});
console.log("overflow:", over.length ? over : "none");
console.log("fonts:", JSON.stringify(fonts));
await b.close();
