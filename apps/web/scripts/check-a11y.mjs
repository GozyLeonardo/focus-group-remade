import { chromium } from "playwright";
const BASE = "https://focus-group-remade.vercel.app";
const b = await chromium.launch();
const out = {};

for (const w of [320, 390, 768]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 850 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });

  const toggle = p.locator('button[aria-label*="menu" i]').first();
  const visible = (await toggle.count()) ? await toggle.isVisible() : false;
  if (!visible) { out[`menu-${w}`] = "no visible toggle (desktop nav)"; await ctx.close(); continue; }

  const state = async () => p.evaluate(() => {
    const t = document.querySelector('button[aria-controls="mobile-navigation"]');
    const panel = document.getElementById("mobile-navigation");
    return {
      expanded: t?.getAttribute("aria-expanded"),
      bodyOverflow: getComputedStyle(document.body).overflow,
      inert: panel?.hasAttribute("inert") ?? null,
      focus: document.activeElement?.textContent?.trim().slice(0, 20) || document.activeElement?.tagName,
    };
  });

  const before = await state();
  await toggle.click();
  await p.waitForTimeout(400);
  const openState = await state();
  await p.keyboard.press("Escape");
  await p.waitForTimeout(400);
  const afterEsc = await state();

  const reopen = () => toggle.click();
  await reopen();
  await p.waitForTimeout(300);
  const openState2 = await state();
  await toggle.click();
  await p.waitForTimeout(300);
  const afterToggle = await state();

  out[`menu-${w}`] = { before, openState, afterEsc, openState2, afterToggle };
  await ctx.close();
}

const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
const bot = p.locator('button[aria-label*="assistant" i]').first();
await bot.click();
await p.waitForTimeout(500);
const opened = await p.evaluate(() => !!document.querySelector('[role="dialog"][aria-label*="assistant" i]'));
await p.keyboard.press("Escape");
await p.waitForTimeout(400);
const closed = await p.evaluate(() => !document.querySelector('[role="dialog"][aria-label*="assistant" i]'));
const focusBack = await p.evaluate(() => document.activeElement?.getAttribute("aria-label"));
out.assistant = { opened, closedOnEscape: closed, focusReturnedTo: focusBack };
await b.close();
console.log(JSON.stringify(out, null, 1));
