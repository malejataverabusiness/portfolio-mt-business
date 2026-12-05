import type { MetadataRoute } from "next";
import { sitioUrl } from "@/lib/idioma";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/cotizar/admin/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Bytespider",
          "CCBot",
          "Applebot-Extended"
        ],
        allow: "/",
      },
    ],
    sitemap: `${sitioUrl}/sitemap.xml`,
    host: sitioUrl,
  };
}
