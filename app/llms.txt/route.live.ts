import { business, services } from "@/lib/business";
import { absolute, pages } from "@/lib/seo";
import { routes } from "@/lib/site";

/** Live mode only. A short Markdown guide to the site for AI assistants. The `.live.ts` name keeps this file out of demo builds. See pageExtensions in next.config.ts. */
export function GET() {
  const text = `# ${business.name}

> ${pages["/"].description}

${business.name} is a drop-off car detailing service in ${business.place}, by appointment. ${business.owner} does the work himself. Text or call ${business.phone.display}.

## Services

- ${services.interior.name}: ${services.interior.checklist.join(", ")}. Starting at ${business.startingPrice}.
- ${services.exterior.name}: ${services.exterior.checklist.join(", ")}. Starting at ${business.startingPrice}.
- ${services.full.name}: everything in both. Starting at ${business.startingPrice}.

## Pages

${routes.map((r) => `- [${r.name}](${absolute(r.path)}): ${pages[r.path].description}`).join("\n")}

## Elsewhere

- [Instagram](${business.links.instagram})
- [TikTok](${business.links.tiktok})
- [Google reviews](${business.links.google})
`;
  return new Response(text, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
