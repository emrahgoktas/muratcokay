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
    const slugs = [
      "kuru-yas-hacamat-farki",
      "hacamat-sonrasi-dikkat",
      "akupunktur-etkisi-ne-kadar-surer",
      "akupunktur-kimlere-uygulanmaz",
      "ozon-kimlere-uygulanmaz",
      "ozon-uygulama-yollari",
    ];
    return slugs.flatMap((slug) => [
      {
        source: `/yazilar/${slug}`,
        destination: `https://www.uzmdrmuratcokay.com.tr/getat/${slug}`,
        permanent: true,
      },
      {
        source: `/yazilar/${slug}/`,
        destination: `https://www.uzmdrmuratcokay.com.tr/getat/${slug}`,
        permanent: true,
      },
    ]);
  },
};

export default nextConfig;
