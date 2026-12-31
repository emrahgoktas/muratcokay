/**
 * Git committer time (UTC) of each sitemap URL's own copy.
 * Taken from `git blame` of that page's content, not from the shared
 * `contentReviewDate`. Regenerate from git when the copy itself changes.
 */
export const pageLastModified = {
  "/": "2026-12-04T18:54:29Z",
  "/getat": "2026-12-04T19:34:05Z",
  "/getat/kuru-yas-hacamat-farki": "2026-12-04T17:49:12Z",
  "/getat/hacamat-sonrasi-dikkat": "2026-12-04T17:49:12Z",
  "/getat/akupunktur-etkisi-ne-kadar-surer": "2026-12-04T19:06:59Z",
  "/getat/akupunktur-kimlere-uygulanmaz": "2026-12-04T17:49:12Z",
  "/getat/ozon-kimlere-uygulanmaz": "2026-12-04T17:50:50Z",
  "/getat/ozon-uygulama-yollari": "2026-12-04T17:50:50Z",
  "/hizmetler": "2026-10-06T04:07:58Z",
  "/iletisim": "2026-10-06T04:07:58Z",
  "/hakkimda": "2026-11-29T01:03:22Z",
  "/gizlilik": "2026-12-31T19:55:00Z",
  "/hazirlik": "2026-12-24T01:30:00Z",
  "/bolgeler": "2026-12-24T01:30:00Z",
  "/hizmetler/botoks": "2026-12-04T19:24:34Z",
  "/hizmetler/dolgu": "2026-12-04T19:24:34Z",
  "/hizmetler/sivi-yuz-germe": "2026-12-04T19:24:34Z",
  "/hizmetler/yuzde-matlik-kirisiklik-leke-tedavisi": "2026-12-04T19:24:34Z",
  "/hizmetler/sac-dokulmesi-tedavisi": "2026-12-04T19:24:34Z",
  "/hizmetler/mezoterapi": "2026-12-04T19:24:34Z",
  "/hizmetler/cilt-alti-subdermal-lazer": "2026-12-04T19:24:34Z",
  "/hizmetler/lazer": "2026-12-04T19:24:34Z",
  "/hizmetler/ip-aski": "2026-12-04T19:24:34Z",
  "/hizmetler/fibromiyalji": "2026-12-04T19:24:34Z",
  "/hizmetler/kilo-verme-destegi": "2026-12-04T19:24:34Z",
  "/hizmetler/kronik-yorgunluk-sendromu": "2026-12-04T19:24:34Z",
  "/hizmetler/bel-fitiklari-omurga-sagligi": "2026-12-04T19:24:34Z",
  "/hizmetler/diyabet-yonetimi-destegi": "2026-12-04T19:24:34Z",
  "/hizmetler/hipertansiyon-destegi": "2026-12-04T19:24:34Z",
  "/hizmetler/varis-tedavisi-destegi": "2026-12-04T19:24:34Z",
  "/hizmetler/hemoroid-tedavisi-destegi": "2026-12-04T19:24:34Z",
  "/hizmetler/hacamat": "2026-12-04T19:24:34Z",
  "/hizmetler/suluk-tedavisi": "2026-12-04T19:24:34Z",
  "/hizmetler/akupunktur": "2026-12-04T19:24:34Z",
  "/hizmetler/ozon-tedavisi": "2026-12-04T19:24:34Z",
  "/bolgeler/yalova-merkez": "2026-12-24T01:30:00Z",
  "/bolgeler/cinarcik": "2026-10-06T04:07:58Z",
  "/bolgeler/termal": "2026-12-24T01:30:00Z",
  "/bolgeler/armutlu": "2026-12-24T01:30:00Z",
  "/bolgeler/ciftlikkoy": "2026-10-06T04:07:58Z",
  "/bolgeler/altinova": "2026-10-06T04:07:58Z",
  "/bolgeler/orhangazi": "2026-12-24T01:30:00Z",
  "/bolgeler/gemlik": "2026-12-24T01:30:00Z",
  "/bolgeler/karamursel": "2026-12-24T01:30:00Z",
  "/bolgeler/istanbul-feribot": "2026-12-24T01:30:00Z",
  "/bolgeler/esenkoy": "2026-12-04T19:06:59Z",
  "/bolgeler/koru": "2026-12-04T17:54:35Z",
  "/bolgeler/kaytazdere": "2026-12-04T19:06:59Z",
  "/bolgeler/gokcedere": "2026-12-04T19:06:59Z",
  "/en": "2026-12-24T01:30:00Z",
  "/en/treatments/botox": "2026-12-24T01:30:00Z",
  "/en/treatments/dermal-fillers": "2026-12-24T01:30:00Z",
  "/en/treatments/mesotherapy": "2026-12-24T01:30:00Z",
  "/en/treatments/prp": "2026-12-24T01:30:00Z",
  "/en/treatments/non-surgical-facial-rejuvenation": "2026-12-24T01:30:00Z",
  "/en/treatments/ozone-therapy": "2026-12-24T01:30:00Z",
  "/en/treatments/medical-cupping-hijama": "2026-12-24T01:30:00Z",
  "/en/treatments/acupuncture": "2026-12-24T01:30:00Z",
  "/ar": "2026-12-24T00:00:00Z",
  "/ar/treatments/hijama-cupping": "2026-12-24T00:00:00Z",
  "/ar/treatments/ozone-therapy": "2026-12-24T00:00:00Z",
  "/ar/treatments/acupuncture": "2026-12-24T00:00:00Z",
  "/ar/treatments/botox-dermal-fillers": "2026-12-24T00:00:00Z",
  "/ar/treatments/mesotherapy-prp": "2026-12-24T00:00:00Z",
} as const;

export type SitemapPath = keyof typeof pageLastModified;

export function lastModifiedFor(path: string): Date {
  if (!Object.prototype.hasOwnProperty.call(pageLastModified, path)) {
    throw new Error(`Sitemap lastmod eksik: ${path}`);
  }

  return new Date(pageLastModified[path as SitemapPath]);
}
