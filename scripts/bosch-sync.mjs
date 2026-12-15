import { chromium } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const BASE = "https://www.bosch-home.in";
const categories = [
  { name: "Washing machines", label: "Laundry", url: "/en/category/washer-dryer/washing-machines" },
  { name: "Dishwashers", label: "Kitchen", url: "/en/category/dishwashers" },
  { name: "Refrigerators", label: "Cooling", url: "/en/category/fridges-freezers" },
  { name: "Ovens & cooking", label: "Cooking", url: "/en/category/cooking-baking" },
  { name: "Mixer grinders", label: "Kitchen", url: "/en/category/mixer-grinders" },
  { name: "Coffee machines", label: "Kitchen", url: "/en/category/filter-coffee-makers" },
  { name: "Vacuum cleaners", label: "Floor care", url: "/en/category/vacuumcleaners" },
];
const outputPath = "data/auto-catalogue.ts";
const date = new Date().toISOString().slice(0, 10);
const existingText = existsSync(outputPath) ? readFileSync(outputPath, "utf8") : "";
const match = existingText.match(/export const autoCatalogueProducts: CatalogueProduct\[\] = ([\s\S]*);\s*$/);
const existing = match ? JSON.parse(match[1]) : [];
const known = new Set(existing.map((p) => String(p.model).toUpperCase()));
const curatedPath = "data/catalogue.ts";
let curatedText = readFileSync(curatedPath, "utf8");
const originalCuratedText = curatedText;
for (const modelMatch of curatedText.matchAll(/model\\s*:\\s*"([A-Z0-9]{7,12})"/g)) known.add(modelMatch[1].toUpperCase());

function modelFromUrl(raw) {
  try {
    const url = new URL(raw, BASE);
    if (!url.pathname.includes("/en/product/")) return null;
    const segment = url.pathname.split("/").filter(Boolean).at(-1) || "";
    return /^[A-Z0-9]{7,12}$/i.test(segment) ? segment.toUpperCase() : null;
  } catch { return null; }
}

function priceFromText(text) {
  const m = text.match(/MRP\s*[:：]?\s*₹\s*([\d,]+)(?:\.\d{2})?/i);
  if (!m) return null;
  const value = Number(m[1].replace(/,/g, ""));
  return Number.isFinite(value) && value > 0 ? value : null;
}

async function collectSpecs(page) {
  return page.evaluate(() => {
    const rows = [];
    const add = (label, value) => {
      label = (label || "").replace(/\s+/g, " ").trim();
      value = (value || "").replace(/\s+/g, " ").trim();
      if (label && value && label.length < 90 && value.length < 240 && label.toLowerCase() !== value.toLowerCase()) rows.push({ label, value });
    };
    document.querySelectorAll("dl").forEach((dl) => {
      dl.querySelectorAll("dt").forEach((dt) => add(dt.textContent, dt.nextElementSibling?.textContent));
    });
    document.querySelectorAll("table tr").forEach((tr) => {
      const cells = [...tr.querySelectorAll("th,td")];
      if (cells.length >= 2) add(cells[0].textContent, cells.slice(1).map((c) => c.textContent).join(" "));
    });
    const lines = (document.body.innerText || "").split(String.fromCharCode(10)).map((s) => s.trim()).filter(Boolean);
    const labels = /^(capacity|dimensions?|maximum spin speed|spin speed|drum volume|place settings|programmes?|water consumption|energy efficiency rating|energy consumption|noise level|main colour of product|colour|finish|home connect|heating modes|usable volume.*|cavity capacity|microwave power|connection rating|net weight|width|height|depth|installation|type|product series|series|temperature range.*|cooking method|number of automatic programmes)$/i;
    for (let i = 0; i < lines.length - 1; i++) if (labels.test(lines[i])) add(lines[i], lines[i + 1]);
    const seen = new Set();
    return rows.filter((r) => {
      const k = r.label.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return !/^(general|technical overview|technical specifications|comfort|connectivity|size and weight|highlights|specifications)$/i.test(k);
    }).slice(0, 40);
  });
}

function cleanProductName(model, rawName) {
  let name = String(rawName || "").replace(new RegExp(model + "(?:\\d+(?:\\.\\d+)?\\s*\\(\\d+\\))?$", "i"), "").trim();
  name = name.replace(/^(Series\s*\d+)\s+Bosch\s+/i, "$1 ");
  name = name.replace(/\s+/g, " ").replace(/\s+,/g, ",").replace(/[,;:\s-]+$/, "").trim();
  return name || rawName;
}

function normaliseProduct(product) {
  const name = cleanProductName(product.model, product.name);
  const summary = \`Bosch \${product.model} \${name}. Explore model features and verified specifications. Enquire with Rajlaxmi Enterprises for current price, stock and delivery in Bhubaneswar and Cuttack.\`;
  const imageAlt = \`Bosch \${product.model} \${name}\`;
  const changed = product.name !== name || product.summary !== summary || product.imageAlt !== imageAlt;
  product.name = name;
  product.summary = summary;
  product.imageAlt = imageAlt;
  return changed;
}

async function readProduct(page, item, category) {
  await page.goto(item.url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.locator("h1").first().waitFor({ state: "visible", timeout: 20000 });
  const details = await page.evaluate(() => {
    const text = document.body.innerText || "";
    const meta = (selector) => document.querySelector(selector)?.getAttribute("content") || "";
    const h1 = document.querySelector("h1")?.textContent?.trim() || "";
    const model = (location.pathname.split("/").filter(Boolean).at(-1) || "").toUpperCase();
    const imageCandidates = [
      ...[...document.querySelectorAll('a[href*="media3.bsh-group.com/Product_Shots/"]')].map((el) => el.getAttribute("href")),
      ...[...document.querySelectorAll('img[src*="media3.bsh-group.com/Product_Shots/"], img[data-src*="media3.bsh-group.com/Product_Shots/"]')].flatMap((el) => [el.getAttribute("src"), el.getAttribute("data-src")]),
    ].filter(Boolean).map((url) => new URL(url, location.href).href);
    const exactModelImages = [...new Set(imageCandidates)].filter((url) => url.toUpperCase().includes(model));
    const image =
      exactModelImages.find((url) => new RegExp(model + "_STP_D_def\\.(?:webp|jpg|png)$", "i").test(url)) ||
      exactModelImages.find((url) => new RegExp(model + "_STP_def\\.(?:webp|jpg|png)$", "i").test(url)) ||
      exactModelImages.find((url) => new RegExp(model + "_PGA1_def\\.(?:webp|jpg|png)$", "i").test(url)) ||
      exactModelImages.find((url) => /_STP_D_def\.(?:webp|jpg|png)$/i.test(url)) ||
      exactModelImages.find((url) => /_STP_def\.(?:webp|jpg|png)$/i.test(url)) ||
      exactModelImages[0] ||
      "";
    const description = meta('meta[name="description"]') || meta('meta[property="og:description"]') || "";
    return { h1, image, description, text };
  });
  const model = item.model;
  if (!details.h1 || !details.image || !details.text.toUpperCase().includes(model)) return null;
  if (!/^https:\/\//i.test(details.image)) return null;

  const specs = await collectSpecs(page);
  const cleanName = cleanProductName(model, details.h1);
  const series = details.h1.match(/Series\s*\d+/i)?.[0] || details.text.slice(0, 1200).match(/Series\s*\d+/i)?.[0] || "Bosch";
  const highlights = specs.slice(0, 5).map((s) => `${s.label}: ${s.value}`);
  const summary = `Bosch ${model} ${cleanName}. Explore model features and verified specifications. Enquire with Rajlaxmi Enterprises for current price, stock and delivery in Bhubaneswar and Cuttack.`;
  const officialUrl = new URL(item.url).href;
  return {
    id: model.toLowerCase(),
    name: cleanName,
    model,
    category: category.name,
    categoryLabel: category.label,
    series,
    summary,
    image: details.image,
    imageAlt: `Bosch ${model} ${cleanName}`,
    officialUrl,
    highlights,
    specs,
    source: "Bosch Home Appliances India product page",
    sourceChecked: date,
    manufacturerMrp: item.mrp,
    manufacturerMrpSourceUrl: item.mrp == null ? null : officialUrl,
    manufacturerMrpCheckedAt: item.mrp == null ? null : date,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" },
  };
}

async function main() {
  // Rotate categories so Bosch is not hit with a full-catalogue crawl every five minutes.
  const slot = Math.floor(new Date().getUTCMinutes() / 5);
  const category = categories[slot % categories.length];
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ userAgent: "Mozilla/5.0 (compatible; RajlaxmiBoschCatalogueBot/1.0; +https://rajlaxmibosch.com)" });
  const discovered = new Map();
  try {
    await page.goto(BASE + category.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1200);
    for (let i = 0; i < 100; i++) {
      const countBefore = await page.locator('a[href*="/en/product/"]').count();
      const more = page.getByText(/^Load more$/i).last();
      if (!(await more.count()) || !(await more.isVisible().catch(() => false))) break;
      await more.click({ timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(1000);
      const countAfter = await page.locator('a[href*="/en/product/"]').count();
      if (countAfter <= countBefore) break;
    }
    const cards = await page.locator('a[href*="/en/product/"]').evaluateAll((anchors) =>
      anchors.map((a) => ({ url: a.href, text: a.innerText || "" }))
    );
    const priceUpdates = new Map();
    for (const card of cards) {
      const model = modelFromUrl(card.url);
      if (!model) continue;
      const mrp = priceFromText(card.text);
      if (mrp != null) priceUpdates.set(model, { mrp, url: card.url });
      if (!known.has(model) && !discovered.has(model)) {
        discovered.set(model, { model, url: card.url, mrp });
      }
    }

    let pricesUpdated = 0;
    for (const [model, update] of priceUpdates) {
      const autoProduct = existing.find((p) => String(p.model).toUpperCase() === model);
      if (autoProduct) {
        if (autoProduct.manufacturerMrp !== update.mrp) {
          autoProduct.manufacturerMrp = update.mrp;
          autoProduct.manufacturerMrpSourceUrl = update.url;
          autoProduct.manufacturerMrpCheckedAt = date;
          pricesUpdated++;
        } else {
          autoProduct.manufacturerMrpCheckedAt = date;
        }
      }
      const recordPattern = new RegExp('(\\{[\\s\\S]*?model\\s*:\\s*"' + model + '"[\\s\\S]*?manufacturerMrp\\s*:\\s*)(?:\\d+|null)', "m");
      const match = curatedText.match(recordPattern);
      if (match) {
        const replacement = match[1] + update.mrp;
        if (match[0] !== replacement) pricesUpdated++;
        curatedText = curatedText.replace(recordPattern, replacement);
        const sourcePattern = new RegExp('(model\\s*:\\s*"' + model + '"[\\s\\S]*?manufacturerMrpSourceUrl\\s*:\\s*)"[^"]*"');
        const checkedPattern = new RegExp('(model\\s*:\\s*"' + model + '"[\\s\\S]*?manufacturerMrpCheckedAt\\s*:\\s*)"[^"]*"');
        curatedText = curatedText.replace(sourcePattern, '$1"' + update.url + '"').replace(checkedPattern, '$1"' + date + '"');
      }
    }

    let normalised = 0;
    for (const product of existing) if (normaliseProduct(product)) normalised++;

    let added = 0;
    for (const item of discovered.values()) {
      if (added >= 8) break;
      try {
        const product = await readProduct(page, item, category);
        if (!product) {
          console.log(`Skipped ${item.model}: Bosch product page did not pass validation`);
          continue;
        }
        existing.push(product);
        known.add(product.model.toUpperCase());
        added++;
        console.log(`Validated new Bosch model ${product.model}`);
      } catch (error) {
        console.log(`Skipped ${item.model}: ${String(error).slice(0, 180)}`);
      }
    }
    if (added > 0 || pricesUpdated > 0 || normalised > 0) {
      const output = `import type { CatalogueProduct } from "./catalogue";\n\n// Generated by the scheduled Bosch India catalogue sync. Do not edit manually.\nexport const autoCatalogueProducts: CatalogueProduct[] = ${JSON.stringify(existing, null, 2)};\n`;
      writeFileSync(outputPath, output);
    }
    if (curatedText !== originalCuratedText) writeFileSync(curatedPath, curatedText);
    console.log(JSON.stringify({ category: category.name, discovered: discovered.size, added, pricesUpdated, totalAutoProducts: existing.length, normalised }));
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
