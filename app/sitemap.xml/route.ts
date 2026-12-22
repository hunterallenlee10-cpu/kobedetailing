import { absolute } from "@/lib/seo";
import { isLive, routes } from "@/lib/site";

/** Live mode only. The demo has no sitemap. */
export function GET() {
  if (!isLive) return new Response("Not found", { status: 404 });
  const urls = routes.map((r) => `  <url><loc>${absolute(r.path)}</loc><lastmod>${r.updated}</lastmod></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
