import type { MetadataRoute } from "next";

import { contentReviewDate } from "@muratcokay/content";

import {
  locationCatalog,
  serviceCatalog,
  siteContent,
} from "@/lib/content";
import {
  absoluteMediaUrl,
  mediaCatalog,
  mediaForService,
} from "@/lib/media/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteContent.seo.siteUrl;
  const hero = absoluteMediaUrl(siteUrl, mediaCatalog.hero);
  const portrait = absoluteMediaUrl(siteUrl, mediaCatalog.portrait);

  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
      images: [hero, portrait],
    },
    {
      url: `${siteUrl}/getat`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/hizmetler`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [hero],
    },
    {
      url: `${siteUrl}/iletisim`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [hero],
    },
    {
      url: `${siteUrl}/hakkimda`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [portrait],
    },
    {
      url: `${siteUrl}/bolgeler`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteMediaUrl(siteUrl, mediaCatalog.termal)],
    },
    ...serviceCatalog.map((service) => ({
      url: `${siteUrl}/hizmetler/${service.slug}`,
      lastModified: new Date(`${contentReviewDate}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [absoluteMediaUrl(siteUrl, mediaForService(service.slug))],
    })),
    ...locationCatalog.map((location) => ({
      url: `${siteUrl}/bolgeler/${location.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
      images: [absoluteMediaUrl(siteUrl, mediaCatalog.termal)],
    })),
  ];
}
