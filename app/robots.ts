import type { MetadataRoute } from "next";
import { isLive, siteUrl } from "@/lib/site";

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Bytespider",
  "CCBot",
  "cohere-ai",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  if (isLive) return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
  // Search engines are let in on purpose: they have to load a page to see its noindex tag.
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, disallow: "/" },
    ],
  };
}
