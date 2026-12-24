import type { MetadataRoute } from "next";

import {
  locationCatalog,
  serviceCatalog,
  siteContent,
} from "@/lib/content";
import { getatArticles } from "@/lib/getat/articles";
import { imageSitemapEntries } from "@/lib/seo/image-sitemap";
import { lastModifiedFor } from "@/lib/seo/lastmod";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteContent.seo.siteUrl;
  const images = new Map(
    imageSitemapEntries().map((entry) => [
      entry.path,
      entry.images.map((image) => image.loc),
    ]),
  );

  const entry = (
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
  ): MetadataRoute.Sitemap[number] => {
    const pageImages = images.get(path);

    return {
      url: path === "/" ? siteUrl : `${siteUrl}${path}`,
      lastModified: lastModifiedFor(path),
      changeFrequency,
      priority,
      ...(pageImages?.length ? { images: pageImages } : {}),
    };
  };

  return [
    entry("/", "weekly", 1),
    entry("/getat", "monthly", 0.8),
    ...getatArticles.map((article) =>
      entry(`/getat/${article.slug}`, "monthly", 0.6),
    ),
    entry("/hizmetler", "weekly", 0.9),
    entry("/iletisim", "monthly", 0.7),
    entry("/hakkimda", "monthly", 0.7),
    entry("/hazirlik", "monthly", 0.75),
    entry("/bolgeler", "monthly", 0.8),
    ...serviceCatalog.map((service) =>
      entry(`/hizmetler/${service.slug}`, "monthly", 0.8),
    ),
    ...locationCatalog.map((location) =>
      entry(`/bolgeler/${location.slug}`, "monthly", 0.75),
    ),
  ];
}
