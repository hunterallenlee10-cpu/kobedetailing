import { absolute } from "@/lib/seo";
import { routes } from "@/lib/site";

/** Live mode only. The `.live.ts` name keeps this file out of demo builds. See pageExtensions in next.config.ts. */
export function GET() {
  const urls = routes.map((r) => `  <url><loc>${absolute(r.path)}</loc><lastmod>${r.updated}</lastmod></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
