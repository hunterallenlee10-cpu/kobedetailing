// npm run check: reads the last production build and tests the rules that never bend.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import * as cheerio from "cheerio";
import { findUnconfirmed } from "./launch-guard.mjs";

const APP = ".next/server/app";
if (!existsSync(APP)) {
  console.error("No build found. Run npm run build first.");
  process.exit(1);
}

const results = [];
const test = (name, problems) => results.push({ name, problems });
const read = (f) => readFileSync(f, "utf8");

const ROUTES = [...read("lib/site.ts").matchAll(/path: "([^"]+)"/g)].map((m) => m[1]);
const built = ROUTES.filter((r) => existsSync(join(APP, r === "/" ? "index.html" : `${r}.html`)));
const pages = built.map((route) => {
  const html = read(join(APP, route === "/" ? "index.html" : `${route}.html`));
  const $ = cheerio.load(html);
  const visible = cheerio.load(html);
  visible("script, style, noscript, template").remove();
  visible("br, p, li, div, h1, h2, h3, a, button, span, dt, dd").append(" ");
  const attrs = $("[alt], [aria-label], [title]")
    .map((_, el) => [$(el).attr("alt"), $(el).attr("aria-label"), $(el).attr("title")].filter(Boolean).join(" "))
    .get();
  const meta = $("meta[content]").map((_, el) => $(el).attr("content")).get();
  return { route, $, copy: [visible("body").text(), $("title").text(), ...attrs, ...meta].join("\n").replace(/[ \t]+/g, " ") };
});
const each = (fn) => pages.flatMap((p) => fn(p).map((msg) => `${p.route}: ${msg}`));

const live = pages[0]?.$('meta[name="robots"]').attr("content")?.startsWith("index");
const complete = built.length === ROUTES.length;

test("every page is built", ROUTES.filter((r) => !built.includes(r)).map((r) => `${r} is missing`));

test("one h1 per page", each(({ $ }) => ($("h1").length === 1 ? [] : [`${$("h1").length} h1 elements`])));

test("headings step down in order", each(({ $ }) => {
  let last = 0;
  return $("h1, h2, h3, h4")
    .get()
    .flatMap((el) => {
      const level = Number(el.tagName[1]);
      const bad = level > last + 1 ? [`h${last} then h${level}: ${$(el).text().slice(0, 40)}`] : [];
      last = level;
      return bad;
    });
}));

const ids = Object.fromEntries(pages.map((p) => [p.route, new Set(p.$("[id]").map((_, el) => p.$(el).attr("id")).get())]));
test("no broken internal links", each(({ $, route }) =>
  $("a[href]")
    .get()
    .flatMap((el) => {
      const href = $(el).attr("href");
      if (/^(https?:|tel:|sms:)/.test(href)) return [];
      if (href === "#") return ["empty link"];
      const [path, hash] = href.split("#");
      const target = path || route;
      if (!ROUTES.includes(target)) return existsSync(join("public", target)) ? [] : [`${href} goes nowhere`];
      if (hash && ids[target] && !ids[target].has(hash)) return [`${href} has no matching section`];
      return [];
    })));

test("links and buttons say where they go", each(({ $ }) =>
  $("a, button")
    .get()
    .flatMap((el) => {
      const name = ($(el).attr("aria-label") || $(el).text() || $(el).find("img").attr("alt") || "").trim();
      if (!name) return ["a control with no name"];
      return /^(learn more|click here|read more|here|more)$/i.test(name) ? [`"${name}"`] : [];
    })));

test("no leftover blanks", each(({ copy }) =>
  [...copy.matchAll(/lorem ipsum|\bTODO\b|\bDRAFT\b|\bTBD\b|undefined|\bNaN\b|\[object|\[[A-Z ]{3,}\]|\$\{/g)].map((m) => m[0])));

test("no em dashes or double hyphens", each(({ copy }) =>
  [...copy.matchAll(/.{0,20}(?:—|–|--).{0,20}/g)].map((m) => m[0].trim())));

test("alt text and dimensions on every image", each(({ $ }) =>
  $("img")
    .get()
    .flatMap((el) => {
      const { alt, width, height, src = "" } = el.attribs;
      return [
        ...(alt?.trim() ? [] : [`no alt: ${src.slice(0, 80)}`]),
        ...(width && height ? [] : [`no dimensions: ${src.slice(0, 80)}`]),
      ];
    })));

const approved = [...readdirSync("public/images/photos"), ...readdirSync("public/images/ui")].map((f) => f.replace(/\.\w+$/, ""));
test("only Kobe's own photos and logo", each(({ $ }) =>
  $("img, image")
    .get()
    .map((el) => decodeURIComponent(el.attribs.src ?? el.attribs.href ?? ""))
    .filter((src) => !approved.some((name) => src.includes(name)))));

const phone = { e164: read("lib/business.ts").match(/e164: "([^"]+)"/)[1], display: read("lib/business.ts").match(/display: "([^"]+)"/)[1] };
test("every phone number matches lib/business.ts", each(({ $, copy }) => [
  ...$('a[href^="tel:"], a[href^="sms:"]')
    .map((_, el) => $(el).attr("href"))
    .get()
    .filter((h) => !new RegExp(`^(tel|sms):\\${phone.e164}([?&].*)?$`).test(h)),
  ...[...copy.matchAll(/\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}/g)].map((m) => m[0]).filter((n) => n !== phone.display),
]));

const forbidden = [
  [/\b[\w-]+[ -]years?[ -]old\b|\b(?:teen\w*|young|elderly|retired|student|school|college|birthday)\b/i, "age"],
  [/\b\d+ [A-Z]\w+ (?:St|Street|Rd|Road|Ave|Avenue|Ln|Lane|Dr|Drive|Ct|Court|Way|Cir|Circle)\b/, "street"],
  [/\bhis (?:house|home|garage|street|driveway)\b/i, "home"],
  [/\bmobile (?:car |auto )?(?:detail|service|wash)|\bwe come to you\b|\bcomes to you\b/i, "mobile service"],
  [/\b(?:licensed|insured|certified|guarantee\w*|ceramic|paint correction|odor|steam)\b|#1\b|\bbest\b(?! day| time)/i, "claim we cannot back"],
  [/\b(?:elevate|seamless|unparalleled|showroom-quality|ultimate)\b/i, "hype"],
  [/\$(?:50|75)\b/, "old price"],
  [/\b(?:grey|tyre|colour)s?\b/i, "British spelling"],
];
test("no age, street, mobile service or unbacked claims", each(({ copy }) =>
  forbidden.flatMap(([re, label]) => (re.test(copy) ? [`${label}: "${copy.match(re)[0]}"`] : []))));

test("footer credit is exact", each(({ $ }) =>
  $("footer p").get().some((el) => $(el).text() === "Built and operated by Lee Enterprises Unlimited.") ? [] : ["missing or changed"]));

if (complete) {
  test("title, description and canonical", each(({ $, route }) => {
    const canonical = $('link[rel="canonical"]').attr("href") ?? "";
    const path = canonical.replace(/^https?:\/\/[^/]+/, "") || "/";
    return [
      ...($("title").length === 1 ? [] : ["title count"]),
      ...($('meta[name="description"]').attr("content") ? [] : ["no description"]),
      ...(path === route ? [] : [`canonical is "${canonical}"`]),
    ];
  }));
  test("structured data parses, with no ratings, street, geo or hours", each(({ $ }) => {
    const blocks = $('script[type="application/ld+json"]').get();
    if (!blocks.length) return ["none found"];
    return blocks.flatMap((b) => {
      const text = $(b).text();
      try {
        JSON.parse(text);
      } catch {
        return ["does not parse"];
      }
      return ["aggregateRating", '"review"', "streetAddress", '"geo"', "openingHours"].filter((k) => text.includes(k));
    });
  }));
  test(`robots tag matches ${live ? "live" : "demo"} mode`, each(({ $ }) => {
    const tag = $('meta[name="robots"]').attr("content");
    return tag === (live ? "index, follow" : "noindex, nofollow") ? [] : [String(tag)];
  }));
}

test(`sitemap and llms.txt ${live ? "exist" : "do not exist"} in ${live ? "live" : "demo"} mode`, ["sitemap.xml", "llms.txt"]
  .filter((f) => existsSync(join(APP, `${f}.body`)) !== Boolean(live))
  .map((f) => `${f} is ${live ? "missing" : "in the build"}`));

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
test("no source file over 500 lines", ["app", "components", "lib", "scripts"].flatMap(walk)
  .filter((f) => /\.(tsx?|mjs|css|py)$/.test(f))
  .map((f) => [f, read(f).split("\n").length])
  .filter(([, n]) => n > 500)
  .map(([f, n]) => `${f} has ${n}`));

const drafts = findUnconfirmed();
if (live) test("no DRAFT items in live mode", drafts.map((d) => `${d.file}:${d.line} ${d.text}`));

const failed = results.filter((r) => r.problems.length);
console.log(`\nKobe's Details check: ${live ? "LIVE" : "DEMO"} build, ${built.length} of ${ROUTES.length} pages\n`);
for (const { name, problems } of results) {
  console.log(`${problems.length ? "FAIL" : "ok  "}  ${name}`);
  [...new Set(problems)].slice(0, 12).forEach((p) => console.log(`        ${p}`));
}
if (!live) console.log(`note  ${drafts.length} DRAFT items still to confirm. They block a live build.`);
console.log(`\n${results.length - failed.length} of ${results.length} passed\n`);
process.exit(failed.length ? 1 : 0);
