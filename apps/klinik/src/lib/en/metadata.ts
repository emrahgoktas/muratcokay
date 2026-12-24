import type { Metadata } from "next";

import { enSite } from "./content";
import { canonicalUrl } from "@/lib/seo/metadata";

export function withEnSocialMeta({
  title,
  description,
  path,
  trPath,
  imageTitle,
}: {
  title?: Metadata["title"];
  description: string;
  path: string;
  /** Matching Turkish URL path for hreflang (e.g. `/` or `/hizmetler/botoks`). */
  trPath: string;
  imageTitle?: string;
}): Metadata {
  const resolvedTitle =
    imageTitle ??
    (typeof title === "string"
      ? title
      : title && typeof title === "object" && "absolute" in title
        ? String(title.absolute)
        : enSite.brand.siteName);
  const image = `/og?title=${encodeURIComponent(resolvedTitle)}`;
  const canonical = canonicalUrl(path);
  const trCanonical = canonicalUrl(trPath);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: canonical,
        tr: trCanonical,
        "x-default": trCanonical,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: enSite.brand.siteName,
      title: resolvedTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${resolvedTitle} — Yalova`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [image],
    },
  };
}
