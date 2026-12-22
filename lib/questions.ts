import { business, services } from "./business";

export type Question = {
  q: string;
  a: string;
  links?: { href: string; label: string }[];
  /** shows a button that opens the Detail Builder under the answer */
  book?: boolean;
};

const list = (items: string[]) => {
  const words = items.map((w, i) => (i ? w.toLowerCase() : w));
  return `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;
};
const interiorBasics = services.interior.checklist.slice(0, 3);
const ride = "One of Kobe's customers suggests having someone who can pick you up and bring you back while he works.";
const petHair: Question = {
  q: "Can you get pet hair out?",
  a: "Two of his reviews mention pet hair. Tell him it is in there when you book so he plans for it.",
};

export const homeQuestions: Question[] = [
  {
    // DRAFT: confirm he sets the price by text before booking
    q: "How much is a detail?",
    a: `Starting at ${business.startingPrice}. Text what you drive and what it needs, and Kobe confirms your price before you book.`,
  },
  { q: "Do you come to me?", a: `Not right now. It is drop-off by appointment in ${business.town}.` },
  { q: "Where do I drop off?", a: business.dropOff },
  { q: "What do I do while it is being detailed?", a: `Have a ride ready. ${ride}` },
  petHair,
  {
    q: "What is in an interior detail and an exterior detail?",
    a: `Interior: ${list(interiorBasics).toLowerCase()}, with a deep interior detail available. Exterior: ${list(services.exterior.checklist).toLowerCase()}.`,
    links: [
      { href: "/interior-detailing", label: "Interior detailing" },
      { href: "/exterior-detailing", label: "Exterior detailing" },
    ],
  },
  {
    q: "How do I book?",
    a: `Text or call ${business.phone.display}, or write your request here and send it as a text. He also answers on Instagram.`,
    links: [{ href: business.links.instagram, label: "Kobe's Details on Instagram" }],
    book: true,
  },
];

export const interiorQuestions: Question[] = [
  petHair,
  {
    // DRAFT: confirm he wants the car emptied first
    q: "Should I take my things out first?",
    a: "Yes, please. Clear out what you can, and take anything valuable with you.",
  },
  {
    // DRAFT: Kobe to describe what a deep interior detail adds
    q: "What does a deep interior detail add?",
    a: "It is for a car that needs more than a vacuum and a wipe down. Tell Kobe what is going on inside and he will tell you what it adds for yours.",
  },
];

export const exteriorQuestions: Question[] = [
  { q: "Are the wheels included?", a: "Yes. Tire and rim cleaning is part of every exterior detail." },
  {
    // DRAFT: confirm how he handles bad weather
    q: "What if it rains on my day?",
    a: "Text Kobe before you head over and the two of you can pick another time.",
  },
  {
    q: "Can I add the interior?",
    a: `Yes. That is a full detail: everything in the interior and the exterior, starting at ${business.startingPrice}.`,
    links: [{ href: "/interior-detailing", label: "See what an interior detail covers" }],
  },
];
