import type { MetadataRoute } from "next";

import { sites } from "@muratcokay/content";

import { getatArticles } from "@/lib/getat-yazilari";
import { nisServicePages } from "@/lib/nis-services";

const siteUrl = sites.nis;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...nisServicePages.map((page) => ({
      url: `${siteUrl}/hizmetler/${page.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getatArticles.map((article) => ({
      url: `${siteUrl}/yazilar/${article.slug}/`,
      lastModified: article.updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
