// Turns the untouched Drive originals (public/images/raw, git-ignored) into the published set.
// Most are copied byte for byte. Four are cropped or masked so no house, street or garage shows.
// Run: node scripts/prepare-photos.mjs
import { copyFile, mkdir } from "node:fs/promises";
import sharp from "sharp";

const RAW = "public/images/raw";
const OUT = "public/images/photos";
await mkdir(OUT, { recursive: true });

const copies = {
  "01-bmw-330i-cream-leather-cockpit-BEST.jpg": "01-bmw-330i-cream-leather-cockpit.jpg",
  "02-CARPET-SIGNATURE-kobes-details-brushed-into-carpet.jpg": "02-kobes-details-brushed-into-carpet.jpg",
  "04-KOBE-AT-WORK-wheel-brush-at-night.jpg": "04-kobe-brushing-a-wheel-at-night.jpg",
  "08-hyundai-tucson-rear-carpet-and-cream-seat.jpg": "08-hyundai-tucson-rear-carpet.jpg",
  "10-tesla-console-and-cupholders-at-night.jpg": "10-tesla-console-and-cup-holders.jpg",
  "11-volkswagen-black-suv-gloss-at-night.jpg": "11-black-volkswagen-suv-at-night.jpg",
  "12-white-mazda-rear-quarter-gloss.jpg": "12-white-mazda-rear-quarter.jpg",
  "13-clean-alloy-wheel-in-daylight.jpg": "13-clean-alloy-wheel.jpg",
  "14-brake-dust-alloy-wheel-at-night.jpg": "14-brake-dust-alloy-wheel.jpg",
  "15-REEL-COVER-blue-subaru-dirty-interior-oh.jpg": "15-blue-subaru-wrx-reel-cover.jpg",
};
for (const [from, to] of Object.entries(copies)) await copyFile(`${RAW}/${from}`, `${OUT}/${to}`);

const jpeg = { quality: 92, chromaSubsampling: "4:4:4" };

// 05: houses and the road sit around the car. Keep the hood, the glass and the shadow.
await sharp(`${RAW}/05-FIRST-DETAIL-white-outback-his-shadow-on-the-hood.jpg`)
  .extract({ left: 0, top: 172, width: 488, height: 433 })
  .jpeg(jpeg)
  .toFile(`${OUT}/05-first-detail-white-subaru-outback.jpg`);

// 06: same size as the original so the tap points stay true. A dark mask hides the garage door,
// and the ground on the right is quieted.
const mask06 = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="690" height="575">
  <defs><filter id="s" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="0.8"/></filter></defs>
  <g filter="url(#s)">
    <path fill="#191512" d="M352 -4 L386 1 L432 2 L462 9 L484 24 L492 40 L494 56 L495 59 L498 74 L499 98 L497 118 L494 134 L502 139 L511 139 L515 131 L521 113 L530 90 L541 66 L552 46 L565 30 L583 18 L616 4 L620 -4 Z"/>
    <path fill="#191512" fill-opacity="0.72" d="M618 -4 L617 5 L626 38 L634 70 L642 96 L649 112 L646 150 L640 210 L666 229 L694 247 L694 -4 Z"/>
  </g>
</svg>`);
await sharp(`${RAW}/06-bmw-330i-grey-exterior-front.jpg`)
  .composite([{ input: mask06 }])
  .jpeg(jpeg)
  .toFile(`${OUT}/06-gray-bmw-330i-front.jpg`);

// 07: a white door and a yard show through the windshield. Crop below it.
await sharp(`${RAW}/07-hyundai-tucson-lilac-quilted-seats-driver-side.jpg`)
  .extract({ left: 0, top: 84, width: 1080, height: 1356 })
  .jpeg(jpeg)
  .toFile(`${OUT}/07-hyundai-tucson-lilac-quilted-seat.jpg`);

// 09: house siding in the top corner.
await sharp(`${RAW}/09-hyundai-tucson-door-panel-stitching.jpg`)
  .extract({ left: 0, top: 96, width: 690, height: 654 })
  .jpeg(jpeg)
  .toFile(`${OUT}/09-hyundai-tucson-door-panel.jpg`);

console.log("photos ready");
