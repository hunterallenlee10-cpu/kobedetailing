// Screenshots at 1440 and 375. Usage: node scripts/shots.mjs [out-dir] [path ...]
// Set SECTION="#id" to capture one element, FULL=1 for the whole page.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const [out = ".reports/shots", ...paths] = process.argv.slice(2);
const base = process.env.BASE ?? "http://localhost:3000";
const list = paths.length ? paths : ["/", "/interior-detailing", "/exterior-detailing", "/contact"];
const sizes = (process.env.SIZES ?? "1440x900,375x812").split(",").map((s) => s.split("x").map(Number));
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
await Promise.all(
  sizes.map(async ([width, height]) => {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: Number(process.env.DPR ?? 1),
      hasTouch: width < 1024,
      isMobile: width < 1024,
      reducedMotion: process.env.FULL ? "reduce" : "no-preference",
    });
    page.setDefaultTimeout(8000);
    for (const p of list) {
      await page.goto(base + p, { waitUntil: "load" });
      const name = `${p === "/" ? "home" : p.slice(1).replace(/\W+/g, "-")}-${width}`;
      if (process.env.FULL) {
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
          window.scrollTo(0, 0);
        });
      }
      await page.waitForTimeout(2200);
      const target = process.env.SECTION ? page.locator(process.env.SECTION).first() : page;
      if (process.env.SECTION) await target.scrollIntoViewIfNeeded();
      await target.screenshot({ path: `${out}/${name}.png`, ...(process.env.FULL ? { fullPage: true } : {}) });
    }
    await page.close();
  }),
);
await browser.close();
console.log(`saved to ${out}`);
