// npm run lh: real Lighthouse runs against the production server that is already running.
// PATHS and BASE can be set. Runs go one after another, because two at once would slow each other down.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { launch } from "chrome-launcher";
import lighthouse, { desktopConfig } from "lighthouse";

const base = process.env.BASE ?? "http://localhost:3000";
const paths = (process.env.PATHS ?? "/,/interior-detailing").split(",");
const forms = (process.env.FORMS ?? "mobile,desktop").split(",");
const chromePath = process.env.CHROME_PATH ?? ["/opt/pw-browsers/chromium"].find(existsSync);

mkdirSync(".reports", { recursive: true });
let failed = false;
for (const path of paths) {
  for (const form of forms) {
    const chrome = await launch({ chromePath, chromeFlags: ["--headless=new", "--no-sandbox"] });
    const { lhr } = await lighthouse(`${base}${path}`, { port: chrome.port, logLevel: "error" }, form === "desktop" ? desktopConfig : undefined);
    await chrome.kill();
    const mode = lhr.audits["is-crawlable"].score === 1 ? "live" : "demo";
    writeFileSync(`.reports/${mode}-${form}-${path === "/" ? "home" : path.slice(1)}.json`, JSON.stringify(lhr));
    const s = Object.values(lhr.categories).map((c) => `${c.title} ${Math.round(c.score * 100)}`).join(" | ");
    const a = lhr.audits;
    console.log(`${mode} ${form} ${path} (Lighthouse ${lhr.lighthouseVersion})\n  ${s}`);
    console.log(`  LCP ${a["largest-contentful-paint"].displayValue}, CLS ${a["cumulative-layout-shift"].displayValue}, TBT ${a["total-blocking-time"].displayValue}, FCP ${a["first-contentful-paint"].displayValue}`);
    for (const c of Object.values(lhr.categories)) {
      if (c.id === "performance") continue;
      const bad = c.auditRefs.filter((r) => r.weight > 0 && a[r.id].score !== null && a[r.id].score < 1).map((r) => a[r.id].title);
      if (bad.length) console.log(`  ${c.title}: ${bad.join("; ")}`);
      if (c.score < 0.9 && !(mode === "demo" && c.id === "seo")) failed = true;
    }
    if (lhr.categories.performance.score < 0.9) failed = true;
  }
}
process.exit(failed ? 1 : 0);
