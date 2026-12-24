import { serviceCatalog } from "@/lib/content";
import { getatArticles } from "@/lib/getat/articles";

const getatArticlesByService: Record<string, readonly string[]> = {
  hacamat: ["kuru-yas-hacamat-farki", "hacamat-sonrasi-dikkat"],
  akupunktur: [
    "akupunktur-etkisi-ne-kadar-surer",
    "akupunktur-kimlere-uygulanmaz",
  ],
  "ozon-tedavisi": ["ozon-kimlere-uygulanmaz", "ozon-uygulama-yollari"],
};

/** Next services in the same category, wrapping so each page is linked from a sibling. */
export function relatedServicesFor(slug: string, limit = 3) {
  const currentIndex = serviceCatalog.findIndex((service) => service.slug === slug);
  const current = serviceCatalog[currentIndex];
  if (!current) return [];

  const peers = serviceCatalog.filter(
    (service) =>
      service.kategori === current.kategori && service.slug !== current.slug,
  );
  const start = peers.findIndex(
    (service) =>
      serviceCatalog.findIndex((item) => item.slug === service.slug) > currentIndex,
  );
  const ordered = start <= 0 ? peers : [...peers.slice(start), ...peers.slice(0, start)];
  return ordered.slice(0, limit);
}

const getatLinkAnchors: Record<string, string> = {
  "kuru-yas-hacamat-farki": "Kuru ve yaş hacamat farkı",
};

export function getatLinksForService(slug: string) {
  return (getatArticlesByService[slug] ?? []).flatMap((articleSlug) => {
    const article = getatArticles.find((item) => item.slug === articleSlug);
    return article
      ? [
          {
            href: `/getat/${article.slug}`,
            title: getatLinkAnchors[article.slug] ?? article.title,
          },
        ]
      : [];
  });
}
