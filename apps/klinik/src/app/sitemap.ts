import type { MetadataRoute } from "next";

import {
  locationCatalog,
  serviceCatalog,
  siteContent,
} from "@/lib/content";
import { enTreatments, enTreatmentPath } from "@/lib/en/treatments";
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
    alternates?: MetadataRoute.Sitemap[number]["alternates"],
  ): MetadataRoute.Sitemap[number] => {
    const pageImages = images.get(path);

    return {
      url: path === "/" ? siteUrl : `${siteUrl}${path}`,
      lastModified: lastModifiedFor(path),
      changeFrequency,
      priority,
      ...(alternates ? { alternates } : {}),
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
    entry("/gizlilik", "yearly", 0.4),
    entry("/hazirlik", "monthly", 0.75),
    entry("/bolgeler", "monthly", 0.8),
    ...serviceCatalog.map((service) =>
      entry(`/hizmetler/${service.slug}`, "monthly", 0.8),
    ),
    ...locationCatalog.map((location) =>
      entry(`/bolgeler/${location.slug}`, "monthly", 0.75),
    ),
    entry("/en", "monthly", 0.7, {
      languages: {
        en: `${siteUrl}/en`,
        tr: siteUrl,
        "x-default": siteUrl,
      },
    }),
    ...enTreatments.map((treatment) => {
      const path = enTreatmentPath(treatment.slug);
      return entry(path, "monthly", 0.65, {
        languages: {
          en: `${siteUrl}${path}`,
          tr: `${siteUrl}${treatment.trPath}`,
          "x-default": `${siteUrl}${treatment.trPath}`,
        },
      });
    }),
    entry("/ar", "monthly", 0.7, {
      languages: {
        ar: `${siteUrl}/ar`,
        tr: siteUrl,
        "x-default": siteUrl,
      },
    }),
    entry("/ar/treatments/hijama-cupping", "monthly", 0.65, {
      languages: {
        ar: `${siteUrl}/ar/treatments/hijama-cupping`,
        tr: `${siteUrl}/hizmetler/hacamat`,
        "x-default": `${siteUrl}/hizmetler/hacamat`,
      },
    }),
    entry("/ar/treatments/ozone-therapy", "monthly", 0.65, {
      languages: {
        ar: `${siteUrl}/ar/treatments/ozone-therapy`,
        tr: `${siteUrl}/hizmetler/ozon-tedavisi`,
        "x-default": `${siteUrl}/hizmetler/ozon-tedavisi`,
      },
    }),
    entry("/ar/treatments/acupuncture", "monthly", 0.65, {
      languages: {
        ar: `${siteUrl}/ar/treatments/acupuncture`,
        tr: `${siteUrl}/hizmetler/akupunktur`,
        "x-default": `${siteUrl}/hizmetler/akupunktur`,
      },
    }),
    entry("/ar/treatments/botox-dermal-fillers", "monthly", 0.65, {
      languages: {
        ar: `${siteUrl}/ar/treatments/botox-dermal-fillers`,
        tr: `${siteUrl}/hizmetler/botoks`,
        "x-default": `${siteUrl}/hizmetler/botoks`,
      },
    }),
    entry("/ar/treatments/mesotherapy-prp", "monthly", 0.65, {
      languages: {
        ar: `${siteUrl}/ar/treatments/mesotherapy-prp`,
        tr: `${siteUrl}/hizmetler/mezoterapi`,
        "x-default": `${siteUrl}/hizmetler/mezoterapi`,
      },
    }),
  ];
}
