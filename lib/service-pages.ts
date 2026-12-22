import type { Prefill } from "@/components/site/booking";
import { reviews, type Review, type ServiceId } from "./business";
import { photos, type Photo } from "./photos";
import type { Side } from "./points";
import { exteriorQuestions, interiorQuestions, type Question } from "./questions";
import type { RoutePath } from "./site";

export type Figure = {
  photo: Photo;
  caption?: string;
  /** a tighter crop: its shape, its focus, and how wide the uncropped photo is drawn behind it */
  crop?: string;
  focus?: string;
  wide?: number;
};
export type ServicePageData = {
  path: RoutePath;
  id: ServiceId;
  crumb: string;
  h1: string;
  intro: string;
  /** `sizes` is the drawn width of the whole photo, which is wider than the panel that crops it */
  hero: { photo: Photo; sizes: string; phone: string; focus?: string };
  coversTitle: string;
  covers: { name: string; line: string }[];
  other: { href: RoutePath; lead: string; label: string };
  feature: {
    title: string;
    body: string;
    quotes?: Review[];
    big?: Figure;
    small?: Figure;
    prefill?: Prefill;
    link?: string;
  };
  figures: Figure[];
  sides: Side[];
  quote?: Review;
  questions: Question[];
  final: { photo: Photo; focus?: string };
};

export const interiorPage: ServicePageData = {
  path: "/interior-detailing",
  id: "interior",
  crumb: "Interior detailing",
  h1: "Interior detailing in Lexington Park, MD",
  intro: "You sit in it every day. Drop it off with Kobe and get in like it is new again.",
  hero: { photo: photos.tucsonSeat, sizes: "(min-width: 1024px) 530px, (min-width: 580px) 540px, calc(100vw - 40px)", phone: "aspect-[4/5]", focus: "70% 60%" },
  coversTitle: "What an interior detail covers.",
  covers: [
    { name: "Interior vacuum", line: "Seats, mats and carpet." },
    { name: "Dashboard and console wipe down", line: "Dash, screen, steering wheel, console and cup holders." },
    { name: "Window cleaning", line: "The glass, from the inside." },
    { name: "Deep interior detail available", line: "For a car that needs more. Ask Kobe when you text." },
  ],
  other: { href: "/exterior-detailing", lead: "Outside needs it too?", label: "See what an exterior detail covers" },
  feature: {
    title: "About the pet hair.",
    body: "Two of his reviews mention pet hair. Say so when you book so Kobe can plan for it.",
    quotes: [reviews.juliet, reviews.jessica],
    prefill: { service: "interior", chips: ["Pet hair"] },
  },
  figures: [
    { photo: photos.tucsonCarpet, caption: "Hyundai Tucson, rear carpet" },
    { photo: photos.tucsonDoor, caption: "Hyundai Tucson, door panel" },
    { photo: photos.teslaConsole, caption: "Tesla, console and cup holders" },
  ],
  sides: ["inside"],
  questions: interiorQuestions,
  final: { photo: photos.volkswagen },
};

export const exteriorPage: ServicePageData = {
  path: "/exterior-detailing",
  id: "exterior",
  crumb: "Exterior detailing",
  h1: "Exterior detailing in Lexington Park, MD",
  intro: "Hand it over dirty. Get it back with clean paint, clean wheels and clear glass.",
  hero: { photo: photos.volkswagen, sizes: "(min-width: 1024px) 692px, (min-width: 580px) 540px, calc(100vw - 40px)", phone: "aspect-[5/4]", focus: "12% 78%" },
  coversTitle: "What an exterior detail covers.",
  covers: [
    { name: "Exterior wash", line: "For the paint." },
    { name: "Tire and rim cleaning", line: "For brake dust and dirty tires." },
    { name: "Window cleaning", line: "For the glass, from the outside." },
  ],
  other: { href: "/interior-detailing", lead: "Inside needs it too?", label: "See what an interior detail covers" },
  feature: {
    title: "Look at the wheels first.",
    body: "Brown dust on a rim comes off the brakes. If yours look like the small photo, point it out when you book. They are two different wheels.",
    big: { photo: photos.cleanWheel, caption: "Silver alloy wheel, clean" },
    small: { photo: photos.brakeDust, caption: "What brake dust looks like" },
    prefill: { service: "exterior", points: ["wheels"] },
  },
  figures: [
    { photo: photos.bmwExterior, caption: "Gray BMW 330i, headlight", crop: "aspect-[4/5] max-w-[456px]", focus: "22% 100%", wide: 690 },
    { photo: photos.mazda, caption: "White Mazda, rear corner" },
  ],
  sides: ["outside"],
  quote: reviews.alexander,
  questions: exteriorQuestions,
  final: { photo: photos.kobeAtWork, focus: "50% 12%" },
};
