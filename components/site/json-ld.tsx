import { structuredData } from "@/lib/seo";
import type { RoutePath } from "@/lib/site";

export function JsonLd({ path }: { path: RoutePath }) {
  const json = JSON.stringify(structuredData(path)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
