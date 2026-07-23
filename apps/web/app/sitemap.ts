import type { MetadataRoute } from "next";

const BASE = "https://md2tg.projectstain.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: `${BASE}/guides`, priority: 0.7 },
    { url: `${BASE}/guides/telegram-cant-parse-entities`, priority: 0.8 },
    { url: `${BASE}/guides/telegram-markdownv2-escaping`, priority: 0.8 },
    { url: `${BASE}/guides/how-to-use-markdown-in-telegram`, priority: 0.8 },
  ];
}
