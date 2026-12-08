import { chromium } from "playwright";
const BASE = "https://focus-group-remade.vercel.app";
const b = await chromium.launch();
const out = {};

for (const w of [320, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 850 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });

  out[`footer-${w}`] = await p.evaluate(() => {
    const links = Array.from(document.querySelectorAll("footer a"));
    const small = links
      .map((a) => { const r = a.getBoundingClientRect(); return { t: a.textContent.trim().slice(0, 22), h: Math.round(r.height), w: Math.round(r.width) }; })
      .filter((x) => x.h > 0 && x.h < 40);
    return { total: links.length, under40: small };
  });

  // skip link: first Tab should reveal it
  await p.keyboard.press("Tab");
  out[`skip-${w}`] = await p.evaluate(() => {
    const el = document.activeElement;
    const r = el.getBoundingClientRect();
    return { text: el.textContent.trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height), visible: r.width > 4 && r.height > 4 };
  });

  // mobile menu round trip
  const btn = p.locator('button[aria-label*="menu" i]').first();
  if (await btn.count() && await btn.isVisible()) {
    await btn.click();
    await p.waitForTimeout(350);
    const open = await p.evaluate(() => {
      const nav = document.querySelector('nav[aria-label*="mobile" i]') || document.querySelector('[role="dialog"]');
      return nav ? nav.getBoundingClientRect().height > 40 : false;
    });
    await p.keyboard.press("Escape");
    await p.waitForTimeout(350);
    const closed = await p.evaluate(() => {
      const nav = document.querySelector('nav[aria-label*="mobile" i]') || document.querySelector('[role="dialog"]');
      return nav ? nav.getBoundingClientRect().height < 10 : true;
    });
    const scrollOk = await p.evaluate(() => getComputedStyle(document.body).overflow !== "hidden");
    out[`menu-${w}`] = { open, closed, scrollOk };
  }
  await ctx.close();
}

const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
out.assistant = await (async () => {
  const bot = p.locator('button[aria-label*="assistant" i], button[aria-label*="chat" i]').first();
  if (!(await bot.count())) return "no button";
  await bot.click();
  await p.waitForTimeout(500);
  const vis = await p.evaluate(() => {
    const d = document.querySelector('[role="dialog"]');
    return d ? d.getBoundingClientRect().height > 100 : false;
  });
  return { opened: vis };
})();
await b.close();
console.log(JSON.stringify(out, null, 1));
