import type { ServiceId } from "./business.ts";

export type Side = "inside" | "outside";
export type Point = {
  id: string;
  side: Side;
  label: string;
  /** used in the list, where both sides can appear together */
  listLabel?: string;
  /** how the part reads inside a sentence in the text message */
  word: string;
  /** percent from the left and top of the uncropped photo */
  x: number;
  y: number;
  covers: string;
};

const deep = "Interior vacuum. Ask about a deep interior detail.";
const wipe = "Dashboard and console wipe down.";

export const points: Point[] = [
  { id: "seats", side: "inside", label: "Seats", word: "seats", x: 72, y: 71, covers: deep },
  { id: "mats", side: "inside", label: "Mats and carpet", word: "mats and carpet", x: 27, y: 60, covers: deep },
  { id: "dash", side: "inside", label: "Dash and screen", word: "dash and screen", x: 55, y: 13, covers: wipe },
  { id: "wheel", side: "inside", label: "Steering wheel", word: "steering wheel", x: 44, y: 34, covers: wipe },
  { id: "console", side: "inside", label: "Console and cup holders", word: "console and cup holders", x: 84, y: 41, covers: wipe },
  { id: "glass-in", side: "inside", label: "Windows", listLabel: "Windows, inside", word: "inside windows", x: 6, y: 5, covers: "Window cleaning." },
  { id: "sill", side: "inside", label: "Door sill", word: "door sill", x: 13, y: 90, covers: "Kobe will take a look." },
  { id: "paint", side: "outside", label: "Paint", word: "paint", x: 52, y: 44, covers: "Exterior wash." },
  { id: "wheels", side: "outside", label: "Wheels and tires", word: "wheels and tires", x: 18, y: 80, covers: "Tire and rim cleaning." },
  { id: "glass-out", side: "outside", label: "Windows", listLabel: "Windows, outside", word: "outside windows", x: 36, y: 18, covers: "Window cleaning." },
];

export const chips = ["Pet hair", "Crumbs", "Spills", "Sand", "Something else"] as const;
export type Chip = (typeof chips)[number];

export const pointById = (id: string) => points.find((p) => p.id === id);

/** Only inside points means interior, only outside means exterior, both means full. */
export function serviceFor(ids: readonly string[]): ServiceId | undefined {
  const sides = new Set(ids.map((id) => pointById(id)?.side));
  if (sides.has("inside") && sides.has("outside")) return "full";
  if (sides.has("inside")) return "interior";
  if (sides.has("outside")) return "exterior";
  return undefined;
}
