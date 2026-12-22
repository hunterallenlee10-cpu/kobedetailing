// Every fact on the site comes from this file. Nothing here is invented.
// Anything Kobe has not confirmed yet is marked in a comment beside it, and live builds stop on those.

export const business = {
  name: "Kobe's Details",
  googleName: "Kobe's Detailing Services",
  owner: "Kobe",
  town: "Lexington Park",
  state: "MD",
  place: "Lexington Park, MD",
  county: "St. Mary's County",
  // DRAFT: confirm towns. California, Leonardtown and Solomons come from his June flyer.
  areaServed: ["Lexington Park", "California", "Leonardtown", "Solomons"],
  phone: {
    // DRAFT: confirm this is still the best number for calls and texts
    display: "(757) 753-1090",
    e164: "+17577531090",
  },
  links: {
    instagram: "https://www.instagram.com/kobesdetailsmd/",
    tiktok: "https://www.tiktok.com/@kobedetailsmd",
    google: "https://share.google/yhN12rjRiQPaCYlXG",
  },
  rating: { value: "5.0", count: 14, seen: "2026-12-22" },
  startingPrice: "$125",
  winterSpecial: {
    // DRAFT: confirm the $125 flat special is still running
    enabled: true,
    line: "Right now it is $125 flat for an interior, an exterior or a full detail.",
  },
  // DRAFT: confirm how he shares the drop-off spot
  dropOffShort: "Exact drop-off spot sent when your time is confirmed.",
  dropOff: "You get the exact drop-off spot when your time is confirmed.",
  footerPlace: "Lexington Park, MD. Drop-off by appointment.",
  credit: "Built and operated by Lee Enterprises Unlimited.",
} as const;

export const tel = `tel:${business.phone.e164}`;
export const sms = `sms:${business.phone.e164}`;

export type ServiceId = "interior" | "exterior" | "full";

export const services: Record<
  ServiceId,
  { name: string; word: string; checklist: string[]; href?: string; linkText?: string }
> = {
  interior: {
    name: "Interior detail",
    word: "an interior detail",
    checklist: ["Interior vacuum", "Dashboard and console wipe down", "Window cleaning", "Deep interior detail available"],
    href: "/interior-detailing",
    linkText: "See what an interior detail covers",
  },
  exterior: {
    name: "Exterior detail",
    word: "an exterior detail",
    checklist: ["Exterior wash", "Tire and rim cleaning", "Window cleaning"],
    href: "/exterior-detailing",
    linkText: "See what an exterior detail covers",
  },
  full: {
    name: "Full detail",
    word: "a full detail",
    checklist: ["Everything in the interior detail", "Everything in the exterior detail"],
  },
};

export type Review = { quote: string; name: string; month: string };

// Exact excerpts from his Google profile.
// DRAFT: confirm months. They were worked out from Google's relative dates.
export const reviews = {
  rachel: { quote: "he addressed the specific areas I had pointed at", name: "Rachel P.", month: "November 2026" },
  juliet: { quote: "I had a ton of pet hair, but not now.", name: "Juliet T.", month: "October 2026" },
  cynthia: {
    quote: "For a 2015 model, it looks like it came off the showroom floor!",
    name: "Cynthia S.",
    month: "October 2026",
  },
  alexander: {
    quote: "car looks brand new! Flexible with scheduling and did a fantastic job",
    name: "Alexander M.",
    month: "December 2026",
  },
  endia: { quote: "You can definitely tell he takes pride in his work.", name: "Endia", month: "October 2026" },
  jessica: { quote: "the inside looks like a totally different car", name: "Jessica D.", month: "October 2026" },
} satisfies Record<string, Review>;
