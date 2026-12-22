// Makes the link preview image, the touch icon and favicon.ico from Kobe's own photo and the traced crown.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require("playwright");
} catch {
  playwright = require(`${execSync("npm root -g").toString().trim()}/playwright`);
}

const icon = readFileSync("app/icon.svg", "utf8");
const crown = icon.match(/ d="([^"]+)"/)[1];
const photo = readFileSync("public/images/photos/02-kobes-details-brushed-into-carpet.jpg").toString("base64");

const html = `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,780&family=Hanken+Grotesk:wght@500&display=block" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box }
  body { width: 1200px; height: 630px; display: grid; grid-template-columns: 640px 560px; background: #15120F; color: #F6EFE4; overflow: hidden }
  .text { padding: 64px 0 62px 68px; display: flex; flex-direction: column; justify-content: space-between }
  svg { width: 104px; fill: #E2B565 }
  h1 { font: 780 92px/0.98 Archivo; font-stretch: 125%; letter-spacing: -0.02em }
  p { font: 500 27px/1.3 "Hanken Grotesk"; color: #B9AB99; margin-top: 26px }
  .photo { background: url(data:image/jpeg;base64,${photo}) 50% 52% / cover }
</style>
<div class="text"><svg viewBox="0 0 84 60"><path d="${crown}"/></svg>
<div><h1>Clean<br>enough<br>to sign.</h1><p>Kobe's Details, Lexington Park, MD</p></div></div>
<div class="photo"></div>`;

const browser = await playwright.chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const shot = await page.screenshot();
await browser.close();
await sharp(shot).png({ palette: true, quality: 90, dither: 1, compressionLevel: 9 }).toFile("public/og-image.png");

// Apple rounds the corners itself, so the touch icon is a full square.
const square = Buffer.from(icon.replace(' rx="20"', ""));
await sharp(square, { density: 300 }).resize(180, 180).png().toFile("app/apple-icon.png");

// favicon.ico: one 48px PNG in an ICO wrapper.
const png = await sharp(Buffer.from(icon), { density: 300 }).resize(48, 48).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head.writeUInt8(48, 6);
head.writeUInt8(48, 7);
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18);
writeFileSync("app/favicon.ico", Buffer.concat([head, png]));
console.log("made public/og-image.png, app/apple-icon.png, app/favicon.ico");
