import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "https://focus-group-remade.vercel.app";
const b = await chromium.launch();

for (const w of [320, 768, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  const footer = p.locator("footer").first();
  await footer.scrollIntoViewIfNeeded();
  await p.waitForTimeout(400);

  const data = await p.evaluate(() => {
    const f = document.querySelector("footer");
    const fr = f.getBoundingClientRect();
    const items = [];
    for (const el of f.querySelectorAll("p, a, span")) {
      const t = el.textContent?.trim();
      if (!t || t.length < 3) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      items.push({ text: t.slice(0, 30), x: r.left - fr.left, y: r.top - fr.top, w: r.width, h: r.height });
    }
    return { width: Math.round(fr.width), height: Math.round(fr.height), items };
  });

  // hide the text so the screenshot captures only the gradient
  await p.evaluate(() => {
    document.querySelectorAll("footer p, footer a, footer span, footer img").forEach((el) => {
      el.style.color = "transparent";
      el.style.visibility = "hidden";
    });
    // the fixed header can overlay the footer during element screenshots
    document.querySelectorAll("header, [role='dialog']").forEach((el) => {
      el.style.visibility = "hidden";
    });
    document.querySelectorAll("body *").forEach((el) => {
      if (el.closest("footer")) return;
      const cs = getComputedStyle(el);
      if (cs.position === "fixed" || cs.position === "sticky") el.style.visibility = "hidden";
    });
  });
  await p.waitForTimeout(200);
  await footer.screenshot({ path: `/tmp/footer-${w}.png` });

  fs.writeFileSync(`/tmp/footer-${w}.json`, JSON.stringify(data));
  console.log(w, "boxes:", data.items.length, `${data.width}x${data.height}`);
  await ctx.close();
}
await b.close();
