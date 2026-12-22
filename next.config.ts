import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { assertLaunchReady } from "./scripts/launch-guard.mjs";

const live = process.env.NEXT_PUBLIC_SITE_MODE === "live";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // route.live.ts files (the sitemap and llms.txt) only exist in a live build.
  pageExtensions: live ? ["live.ts", "tsx", "ts"] : ["tsx", "ts"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    deviceSizes: [390, 480, 640, 750, 828, 1080, 1200],
    imageSizes: [96, 160, 240, 320],
  },
  // Demo mode keeps every response out of search, images included.
  async headers() {
    if (live) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  // A live build stops here while any DRAFT, placeholder or swap marker remains.
  if (phase === PHASE_PRODUCTION_BUILD && live) assertLaunchReady();
  return nextConfig;
}
