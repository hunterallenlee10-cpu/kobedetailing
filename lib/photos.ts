import type { StaticImageData } from "next/image";
import p01 from "@/public/images/photos/01-bmw-330i-cream-leather-cockpit.jpg";
import p02 from "@/public/images/photos/02-kobes-details-brushed-into-carpet.jpg";
import p04 from "@/public/images/photos/04-kobe-brushing-a-wheel-at-night.jpg";
import p05 from "@/public/images/photos/05-first-detail-white-subaru-outback.jpg";
import p06 from "@/public/images/photos/06-gray-bmw-330i-front.jpg";
import p07 from "@/public/images/photos/07-hyundai-tucson-lilac-quilted-seat.jpg";
import p08 from "@/public/images/photos/08-hyundai-tucson-rear-carpet.jpg";
import p09 from "@/public/images/photos/09-hyundai-tucson-door-panel.jpg";
import p10 from "@/public/images/photos/10-tesla-console-and-cup-holders.jpg";
import p11 from "@/public/images/photos/11-black-volkswagen-suv-at-night.jpg";
import p12 from "@/public/images/photos/12-white-mazda-rear-quarter.jpg";
import p13 from "@/public/images/photos/13-clean-alloy-wheel.jpg";
import p14 from "@/public/images/photos/14-brake-dust-alloy-wheel.jpg";
import p15 from "@/public/images/photos/15-blue-subaru-wrx-reel-cover.jpg";

export type Photo = { src: StaticImageData; alt: string };

/** Real photos from Kobe's own Instagram. No other photo may appear on the site. */
export const photos = {
  bmwInterior: {
    src: p01,
    alt: "BMW 330i seen from the open driver door, with a clean cream leather seat, tan mat and black steering wheel",
  },
  signature: { src: p02, alt: "The name Kobe's Details brushed by hand into freshly cleaned gray car carpet" },
  kobeAtWork: { src: p04, alt: "Kobe crouched beside a wheel after dark, brush in hand, with a blue bucket next to him" },
  firstDetail: { src: p05, alt: "White Subaru Outback in evening sun with Kobe's shadow across the hood" },
  bmwExterior: { src: p06, alt: "Front corner of a gray BMW 330i with trees reflected in the hood" },
  tucsonSeat: { src: p07, alt: "Hyundai Tucson driver side with a quilted lilac leather seat and black floor mat" },
  tucsonCarpet: { src: p08, alt: "Clean black rear carpet and a cream perforated seat in a Hyundai Tucson" },
  tucsonDoor: { src: p09, alt: "Two-tone Hyundai Tucson door panel with a stitched armrest" },
  teslaConsole: { src: p10, alt: "Tesla center console at night with clean cup holders and a stitched armrest" },
  volkswagen: { src: p11, alt: "Black Volkswagen SUV at night with streetlights reflected in the paint" },
  mazda: { src: p12, alt: "Rear corner of a white Mazda shining in full sun" },
  cleanWheel: { src: p13, alt: "Clean silver alloy wheel in daylight" },
  brakeDust: { src: p14, alt: "Alloy wheel covered in brown brake dust and streaks" },
  wrxCover: {
    src: p15,
    alt: "Blue Subaru WRX as it arrived, with debris on the carpet and Kobe's caption that reads oh",
  },
} satisfies Record<string, Photo>;
