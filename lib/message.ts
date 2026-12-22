import { sms, services, type ServiceId } from "./business.ts";
import { pointById } from "./points.ts";

/** Everything the Detail Builder can know. Only the first name is typed by hand. */
export type DetailRequest = {
  service?: ServiceId;
  vehicle?: VehicleId;
  model: string;
  points: string[];
  chips: string[];
  when?: WhenId;
  ride?: "yes" | "no";
  name: string;
  note: string;
};

export const vehicles = { sedan: "Sedan", suv: "SUV", truck: "Truck" } as const;
export type VehicleId = keyof typeof vehicles;

export const times = {
  this: { label: "This week", text: "Best time: this week." },
  next: { label: "Next week", text: "Best time: next week." },
  weekend: { label: "A weekend", text: "Best time: a weekend." },
  flexible: { label: "I am flexible", text: "I am flexible on the day." },
} as const;
export type WhenId = keyof typeof times;

export const rides = { yes: "Yes", no: "Not yet" } as const;

const tidy = (text: string) => text.replace(/\s+/g, " ").trim();
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

/** The full text Kobe receives, in the visitor's own voice. */
export function composeMessage(r: DetailRequest): string {
  const name = tidy(r.name);
  const model = tidy(r.model);
  const note = tidy(r.note);
  const car = r.vehicle === "suv" ? "SUV" : (r.vehicle ?? "car");
  const chips = r.chips.filter((c) => c !== "Something else");

  let words = r.points.map((id) => pointById(id)?.word).filter((w): w is string => Boolean(w));
  if (words.includes("inside windows") && words.includes("outside windows")) {
    words = [...words.filter((w) => !w.endsWith("windows")), "windows inside and out"];
  }

  return [
    name ? `Hi Kobe, it's ${name}.` : "Hi Kobe.",
    `I'd like ${r.service ? services[r.service].word : "a detail"} for my ${car}${model ? ` (${model})` : ""}.`,
    words.length > 0 && `Please look at: ${words.join(", ")}.`,
    chips.length > 0 && `${chips.map((c, i) => (i ? c.toLowerCase() : c)).join(", ")}.`,
    r.chips.includes("Something else") && !note && "Something else too, I will explain.",
    r.when && times[r.when].text,
    r.ride && (r.ride === "yes" ? "I have a ride." : "I do not have a ride yet."),
    note && sentence(note),
  ]
    .filter(Boolean)
    .join(" ");
}

/** `?&body=` is the one form that fills in the message on both iPhone and Android. */
export const smsLink = (body: string) => `${sms}?&body=${encodeURIComponent(body)}`;
