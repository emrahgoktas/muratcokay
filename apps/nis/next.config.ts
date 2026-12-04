import path from "node:path";
import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../..",
  ),
  transpilePackages: [
    "@muratcokay/content",
    "@muratcokay/seo",
    "@muratcokay/ui",
  ],
  // Keep sharp out of the traced function. pnpm's libvips symlink in the
  // NFT file has failed the Vercel copy step for this project.
  serverExternalPackages: ["sharp"],
  poweredByHeader: false,
  trailingSlash: true,
  async redirects() {
    const klinik = "https://www.uzmdrmuratcokay.com.tr";
    const pairs: Array<[string, string]> = [
      ["/", `${klinik}/getat`],
      ["/hizmetler/fibromiyalji", `${klinik}/hizmetler/fibromiyalji`],
      ["/hizmetler/fibromiyalji/", `${klinik}/hizmetler/fibromiyalji`],
      ["/hizmetler/kronik-yorgunluk", `${klinik}/hizmetler/kronik-yorgunluk-sendromu`],
      ["/hizmetler/kronik-yorgunluk/", `${klinik}/hizmetler/kronik-yorgunluk-sendromu`],
      ["/hizmetler/kilo-yonetimi", `${klinik}/hizmetler/kilo-verme-destegi`],
      ["/hizmetler/kilo-yonetimi/", `${klinik}/hizmetler/kilo-verme-destegi`],
      ["/hizmetler/hacamat-bilgilendirme", `${klinik}/hizmetler/hacamat`],
      ["/hizmetler/hacamat-bilgilendirme/", `${klinik}/hizmetler/hacamat`],
    ];
    const articleSlugs = [
      "kuru-yas-hacamat-farki",
      "hacamat-sonrasi-dikkat",
      "akupunktur-etkisi-ne-kadar-surer",
      "akupunktur-kimlere-uygulanmaz",
      "ozon-kimlere-uygulanmaz",
      "ozon-uygulama-yollari",
    ];
    for (const slug of articleSlugs) {
      pairs.push(
        [`/yazilar/${slug}`, `${klinik}/getat/${slug}`],
        [`/yazilar/${slug}/`, `${klinik}/getat/${slug}`],
      );
    }
    return pairs.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
