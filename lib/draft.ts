import type { ServiceId } from "./business.ts";
import type { DetailRequest } from "./message.ts";
import { pointById, serviceFor, type Side } from "./points.ts";

/**
 * What the visitor has picked so far, kept in memory only. The tool, the builder and the bottom bar
 * all read it, so a list made in one place is never asked for again in another.
 */
let draft: DetailRequest = { model: "", points: [], chips: [], name: "", note: "" };
const listeners = new Set<() => void>();

export const getDraft = () => draft;
export const pickedCount = () => draft.points.length;
export function saveDraft(next: DetailRequest) {
  draft = next;
  listeners.forEach((tell) => tell());
}
export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** An exterior detail cannot carry seats or pet hair, and an interior one cannot carry wheels. */
export function fitTo(service: ServiceId | undefined, r: DetailRequest): DetailRequest {
  if (service !== "interior" && service !== "exterior") return { ...r, service };
  const side: Side = service === "interior" ? "inside" : "outside";
  return {
    ...r,
    service,
    points: r.points.filter((id) => pointById(id)?.side === side),
    chips: service === "exterior" ? r.chips.filter((c) => c === "Something else") : r.chips,
  };
}

/** Saves the list from the tool. A tool that shows one side leaves picks from the other side alone. */
export function saveList(sides: readonly Side[], points: string[], chips: string[]) {
  const other = draft.points.filter((id) => !sides.includes(pointById(id)!.side));
  const all = [...other, ...points];
  saveDraft({ ...draft, points: all, chips, service: serviceFor(all) });
}
