import { chromium } from "playwright";
const BASE = "https://focus-group-remade.vercel.app";
const b = await chromium.launch();
const out = {};
for (const w of [1024, 1180, 1280, 1440, 1920]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  out[w] = await p.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Primary"]');
    const links = Array.from(nav.querySelectorAll("a"));
    const header = nav.closest("header");
    const hr = header.getBoundingClientRect();
    const last = links[links.length - 1].getBoundingClientRect();
    const cta = header.querySelector("a.btn, a[href='/contact']");
    const ctaRect = cta ? cta.getBoundingClientRect() : null;
    return {
      links: links.map((a) => a.textContent.trim()),
      count: links.length,
      navRight: Math.round(last.right),
      ctaLeft: ctaRect ? Math.round(ctaRect.left) : null,
      overlap: ctaRect ? last.right > ctaRect.left : null,
      headerOverflow: Math.round(hr.right) > document.documentElement.clientWidth + 1,
      docScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      careersVisible: links.some((a) => a.textContent.trim() === "Careers"),
    };
  });
  await ctx.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close();
