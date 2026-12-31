import type { MetadataRoute } from "next";

import { privacyPolicy, sites } from "@muratcokay/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${sites.nis}${privacyPolicy.path}/`,
      lastModified: new Date(`${privacyPolicy.updatedAt}T00:00:00Z`),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
