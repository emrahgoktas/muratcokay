import type { Metadata } from "next";

import { siteContent } from "@/lib/content";

const CANONICAL_ORIGIN = "https://www.uzmdrmuratcokay.com.tr";

/** Absolute https://www canonical. Homepage matches the live tag with no trailing slash. */
export function canonicalUrl(path: string): string {
  if (path === "/" || path === "") return CANONICAL_ORIGIN;

  const url =
    path.startsWith("http://") || path.startsWith("https://")
      ? new URL(path)
      : new URL(path.startsWith("/") ? path : `/${path}`, CANONICAL_ORIGIN);

  if (
    url.hostname === "uzmdrmuratcokay.com.tr" ||
    url.hostname === "www.uzmdrmuratcokay.com.tr"
  ) {
    url.protocol = "https:";
    url.hostname = "www.uzmdrmuratcokay.com.tr";
  }

  url.hash = "";
  if (url.pathname === "/") return CANONICAL_ORIGIN;
  url.pathname = url.pathname.replace(/\/+$/, "");
  return url.toString();
}

function ogImageUrl(title: string) {
  return `/og?title=${encodeURIComponent(title)}`;
}

export function withSocialMeta({
  title,
  description,
  path,
  imageTitle,
}: {
  title?: Metadata["title"];
  description: string;
  path: string;
  imageTitle?: string;
}): Metadata {
  const resolvedTitle =
    imageTitle ??
    (typeof title === "string"
      ? title
      : title && typeof title === "object" && "absolute" in title
        ? String(title.absolute)
        : siteContent.brand.siteName);
  const image = ogImageUrl(resolvedTitle);
  const canonical = canonicalUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "tr-TR": canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: canonical,
      siteName: siteContent.brand.siteName,
      title: resolvedTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${resolvedTitle} - ${siteContent.brand.domain} - Yalova`,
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

const defaultSocial = withSocialMeta({
  title: siteContent.brand.siteName,
  description: siteContent.seo.description,
  path: "/",
  imageTitle: siteContent.pages.home.hero.title,
});

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteContent.seo.siteUrl),
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "aJE1MNmOz2Vmnj_WjRXDuWB8MHzfG0aaBMp6Q-9Su8k",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  title: {
    default: siteContent.brand.siteName,
    template: `%s | ${siteContent.brand.name}`,
  },
  description: siteContent.seo.description,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
      "x-default": "/",
    },
  },
  openGraph: defaultSocial.openGraph,
  twitter: defaultSocial.twitter,
};
