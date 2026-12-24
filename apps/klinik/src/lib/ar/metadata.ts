import type { Metadata } from "next";

import { AR_SITE_URL, arPhysician } from "@/lib/ar/content";

const CANONICAL_ORIGIN = AR_SITE_URL;

export function arCanonicalUrl(path: string): string {
  if (path === "/" || path === "") return CANONICAL_ORIGIN;
  const url = new URL(path.startsWith("/") ? path : `/${path}`, CANONICAL_ORIGIN);
  url.hash = "";
  url.pathname = url.pathname.replace(/\/+$/, "");
  return url.toString();
}

export function arPageMetadata({
  title,
  description,
  path,
  turkishPath,
}: {
  title: string;
  description: string;
  path: string;
  /** Matching Turkish informational URL for hreflang. */
  turkishPath: string;
}): Metadata {
  const canonical = arCanonicalUrl(path);
  const turkish = arCanonicalUrl(turkishPath);

  return {
    title: {
      absolute: `${title} | ${arPhysician.nameTr} | Yalova`,
    },
    description,
    alternates: {
      canonical,
      languages: {
        ar: canonical,
        tr: turkish,
        "x-default": turkish,
      },
    },
    openGraph: {
      type: "website",
      locale: "ar_AR",
      url: canonical,
      siteName: arPhysician.nameCombined,
      title,
      description,
    },
  };
}
