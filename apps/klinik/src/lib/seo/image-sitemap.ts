import type { StaticImageData } from "next/image";

import { serviceCatalog, siteContent } from "@/lib/content";
import {
  clinicPhotos,
  clinicVideos,
  serviceClinicMedia,
} from "@/lib/media/clinic-photos";
import {
  absoluteMediaUrl,
  mediaCatalog,
  mediaForService,
  type MediaAsset,
} from "@/lib/media/catalog";

export type SitemapImage = {
  loc: string;
  title: string;
};

function fromCatalog(siteUrl: string, asset: MediaAsset): SitemapImage {
  return {
    loc: absoluteMediaUrl(siteUrl, asset),
    title: asset.alt,
  };
}

function fromSrc(siteUrl: string, src: string | StaticImageData, title: string): SitemapImage {
  const path = typeof src === "string" ? src : src.src;
  return {
    loc: path.startsWith("http") ? path : new URL(path, siteUrl).toString(),
    title,
  };
}

/**
 * Each image is listed on the page that renders it.
 * Service cards appear on the home page, /hizmetler and their own service page.
 */
export function imageSitemapEntries(): { path: string; images: SitemapImage[] }[] {
  const siteUrl = siteContent.seo.siteUrl;
  const buckets = new Map<string, SitemapImage[]>();

  const add = (path: string, image: SitemapImage) => {
    const list = buckets.get(path) ?? [];
    if (list.some((item) => item.loc === image.loc)) return;
    list.push(image);
    buckets.set(path, list);
  };

  const homeGallery = [
    mediaCatalog.hero,
    mediaCatalog.termal,
    mediaCatalog.akupunktur,
    mediaCatalog.portrait,
    mediaCatalog.karsilama,
    mediaCatalog.muayene,
    mediaCatalog.akupunkturRoom,
    mediaCatalog.butuncul,
    mediaCatalog.hacamat,
  ];

  for (const asset of homeGallery) {
    add("/", fromCatalog(siteUrl, asset));
  }

  for (const photo of [
    clinicPhotos.icMekan,
    clinicPhotos.muayeneMasasi,
    clinicPhotos.tabela,
  ]) {
    add("/", fromSrc(siteUrl, photo.src, photo.alt));
  }
  add(
    "/",
    fromSrc(siteUrl, clinicVideos.klinikTuru.poster, clinicVideos.klinikTuru.title),
  );

  for (const service of serviceCatalog) {
    const card = fromCatalog(siteUrl, mediaForService(service.slug));
    const path = `/hizmetler/${service.slug}`;
    add("/", card);
    add("/hizmetler", card);
    add(path, card);
  }

  add("/hakkimda", fromCatalog(siteUrl, mediaCatalog.portrait));
  add("/iletisim", fromCatalog(siteUrl, mediaCatalog.hero));

  for (const [slug, media] of Object.entries(serviceClinicMedia)) {
    const path = `/hizmetler/${slug}`;
    for (const photo of media.photos) {
      add(path, fromSrc(siteUrl, photo.src, photo.alt));
    }
    if (media.video) {
      add(path, fromSrc(siteUrl, media.video.poster, media.video.title));
    }
  }

  const order = [
    "/",
    "/hakkimda",
    "/iletisim",
    "/hizmetler",
    ...serviceCatalog.map((service) => `/hizmetler/${service.slug}`),
  ];

  return order.flatMap((path) => {
    const images = buckets.get(path);
    return images?.length ? [{ path, images }] : [];
  });
}
