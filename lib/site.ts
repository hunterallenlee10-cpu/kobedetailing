export const isLive = process.env.NEXT_PUBLIC_SITE_MODE === "live";

/** Base for every absolute link. Falls back to the Vercel address so demo link previews work. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

/** Pages, with the date each one last changed in a way a reader would notice. */
export const routes = [
  { path: "/", name: "Home", updated: "2026-12-22" },
  { path: "/interior-detailing", name: "Interior detailing", updated: "2026-12-22" },
  { path: "/exterior-detailing", name: "Exterior detailing", updated: "2026-12-22" },
  { path: "/contact", name: "Contact", updated: "2026-12-22" },
] as const;

export type RoutePath = (typeof routes)[number]["path"];
