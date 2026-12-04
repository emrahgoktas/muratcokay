import { serviceCatalog } from "@muratcokay/content";
import { clusters, pillars } from "../../../apps/blog/src/data/authority/index";
import { legacyRedirects } from "../../../apps/blog/src/data/legacy-redirects";
import { serviceDocumentTitles } from "../../../apps/klinik/src/lib/content";
import { getatArticles } from "../../../apps/klinik/src/lib/getat/articles";
import { nisServicePages } from "../../../apps/nis/src/lib/nis-services";

const redirectTo = new Map<string, string>(
  legacyRedirects.map((item) => [item.from, item.to]),
);

function pathnameOf(href: string) {
  try {
    const url = new URL(href, "https://www.uzmdrmuratcokay.com.tr");
    const path = url.pathname.replace(/\/+$/, "") || "/";
    return { host: url.hostname.replace(/^www\./, ""), path };
  } catch {
    return { host: null, path: href };
  }
}

function blogArticleH1(slug: string): string | undefined {
  const resolved = redirectTo.get(slug) ?? slug;
  return (
    clusters.find((cluster) => cluster.slug === resolved)?.title ??
    clusters.find((cluster) => cluster.slug === slug)?.title
  );
}

/** Hedef sayfanın H1 metni. Kaynak: blog kümeleri, klinik hizmet başlığı, niş sayfa başlığı. */
export function targetH1(href: string): string | undefined {
  const { host, path } = pathnameOf(href);

  const article = path.match(/^\/yazilar\/([^/]+)$/);
  if (article) {
    if (host === "yalovabutunculsaglik.com.tr") {
      return getatArticles.find((item) => item.slug === article[1])?.title;
    }
    return blogArticleH1(article[1]);
  }

  const getat = path.match(/^\/getat\/([^/]+)$/);
  if (getat && host === "uzmdrmuratcokay.com.tr") {
    return getatArticles.find((item) => item.slug === getat[1])?.title;
  }

  const pillar = path.match(/^\/rehberler\/([^/]+)$/);
  if (pillar) return pillars.find((item) => item.slug === pillar[1])?.title;

  const service = path.match(/^\/hizmetler\/([^/]+)$/);
  if (service) {
    const slug = service[1];
    if (host === "yalovabutunculsaglik.com.tr") {
      return nisServicePages.find((page) => page.slug === slug)?.title;
    }
    const documented = serviceDocumentTitles[slug as keyof typeof serviceDocumentTitles];
    if (documented?.title) return documented.title;
    return serviceCatalog.find((item) => item.slug === slug)?.baslik;
  }

  return undefined;
}
