import { chromium } from "playwright";
import { edgeLaunchArgs } from "./edge.mjs";

const BASE = "https://focus-group-remade.vercel.app";
const args = await edgeLaunchArgs(new URL(BASE).hostname);
const b = await chromium.launch({ args });
const out = {};

// --- assistant: consent gate + full screen ---
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "load" });
  await p.waitForTimeout(1500);
  const openAssistant = async () => {
    for (let i = 0; i < 3; i++) {
      await p.locator('button[aria-label*="assistant" i]').first().click({ force: true }).catch(() => {});
      await p.waitForTimeout(900);
      if (await p.locator("#as-name").isVisible().catch(() => false)) return true;
    }
    return false;
  };
  const opened = await openAssistant();

  await p.fill("#as-name", "Ada");
  await p.fill("#as-email", "ada@example.com");
  await p.getByRole("button", { name: /start conversation/i }).click();
  await p.waitForTimeout(300);
  const blocked = await p.locator('[role="alert"]').first().isVisible().catch(() => false);
  const stillCapture = await p.locator("#as-consent-note").isVisible().catch(() => false);

  await p.locator('input[type="checkbox"]').first().check();
  await p.getByRole("button", { name: /start conversation/i }).click();
  await p.waitForTimeout(400);
  const greeted = await p.getByText(/Hello, Ada/).isVisible().catch(() => false);

  const boxBefore = await p.locator('[role="dialog"][aria-label*="assistant" i]').first().boundingBox();
  await p.locator('button[aria-label*="full screen" i]').first().click();
  await p.waitForTimeout(400);
  const boxAfter = await p.locator('[role="dialog"][aria-label*="assistant" i]').first().boundingBox();

  out.assistant = {
    opened,
    consentBlocked: blocked && stillCapture,
    greetedAfterConsent: greeted,
    before: boxBefore && { w: Math.round(boxBefore.width), h: Math.round(boxBefore.height) },
    after: boxAfter && { w: Math.round(boxAfter.width), h: Math.round(boxAfter.height) },
    fillsViewport: boxAfter ? Math.round(boxAfter.width) >= 388 && Math.round(boxAfter.height) >= 840 : false,
  };
  await ctx.close();
}

// --- locations: satellite layer ---
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const tiles = [];
  p.on("response", (r) => {
    if (/World_Imagery|tile\.openstreetmap/.test(r.url())) tiles.push({ u: r.url().slice(0, 60), s: r.status() });
  });
  await p.goto(BASE + "/locations", { waitUntil: "domcontentloaded" });
  await p.waitForTimeout(3500);
  const control = await p.locator(".leaflet-control-layers").first().isVisible().catch(() => false);
  const labels = await p.locator(".leaflet-control-layers-base").innerText().catch(() => "");
  const radios = p.locator(".leaflet-control-layers-base input");
  const radioCount = await radios.count();
  if (radioCount > 1) await radios.nth(1).click({ force: true }).catch(() => {});
  await p.waitForTimeout(3500);
  const satImageryInDom = await p
    .locator('.leaflet-tile-pane img[src*="World_Imagery"]')
    .count();
  const satChecked = radioCount > 1 ? await radios.nth(1).isChecked() : false;
  const satTiles = tiles.filter((t) => t.u.includes("World_Imagery"));
  out.locations = {
    layerControl: control,
    labels: labels.replace(/\s+/g, " ").trim(),
    radios: radioCount,
    satelliteSelected: satChecked,
    satelliteTilesInDom: satImageryInDom,
    satelliteTilesRequested: satTiles.length,
    satelliteTilesOk: satTiles.filter((t) => t.s === 200).length,
    markers: await p.locator("path.leaflet-interactive").count(),
  };
  await ctx.close();
}

// --- enquiry validation path (no Airtable write) ---
{
  const res = await fetch(BASE + "/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Test", email: "not-an-email", category: "General", message: "x", consent: true }),
  });
  out.enquiryInvalidEmail = { status: res.status, body: await res.json() };
}

await b.close();
console.log(JSON.stringify(out, null, 1));
