import { chromium } from "playwright";

const b = await chromium.launch();
const p = await (await b.newContext()).newPage();
await p.goto("https://focus-group-gamma.vercel.app/", { waitUntil: "networkidle", timeout: 60000 }).catch(() => p.waitForTimeout(3000));
await p.waitForTimeout(1500);

// gather nav + any "menu" buttons and their items
const out = { nav: [], footer: [], bodyLinks: [] };

out.nav = await p.locator("header a, nav a").evaluateAll((els) =>
  [...new Set(els.map((e) => (e.textContent || "").trim()).filter(Boolean))]
);

// open mobile/desktop menu if there is a menu button
const menuBtn = p.locator('button[aria-label*="menu" i], button[aria-haspopup], button:has(svg)').first();
for (const sel of ['button[aria-label*="menu" i]', 'button[aria-haspopup]']) {
  const b2 = p.locator(sel).first();
  if (await b2.count()) { await b2.click().catch(() => {}); await p.waitForTimeout(500); }
}

out.menuItems = await p.locator('nav a, [role="menu"] a, [role="menuitem"], header a').evaluateAll((els) =>
  [...new Set(els.map((e) => ({ t: (e.textContent || "").trim(), h: e.getAttribute("href") })).filter((x) => x.t))]
);

out.footer = await p.locator("footer a").evaluateAll((els) =>
  [...new Set(els.map((e) => (e.textContent || "").trim()).filter(Boolean))]
);

console.log(JSON.stringify(out, null, 1));
await b.close();
