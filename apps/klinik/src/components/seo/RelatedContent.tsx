import { crossSiteRel, neutralBrandAnchor, sites } from "@muratcokay/content";
import { targetH1 } from "@muratcokay/seo/target-h1";
import Link from "next/link";

import { OptimizedImage } from "@/components/media/OptimizedImage";
import { EditorialHeading } from "@/components/sections/EditorialHeading";
import { mediaForService, mediaForTopic } from "@/lib/media/catalog";
import {
  CLINIC_URL,
  getRelatedContent,
  type LinkCategory,
} from "@/lib/seo/internal-links";

const kindLabel: Record<string, string> = {
  service: "Hizmet",
  article: "Rehber",
  pillar: "Ana rehber",
  location: "Bölge",
  page: "Sayfa",
  hybrid: "Hizmet + bölge",
};

export function RelatedContent({
  currentPath,
  category,
  keywords,
  guideHeadings = false,
}: {
  currentPath: string;
  category?: LinkCategory;
  keywords?: readonly string[];
  /** Hizmet sayfasındaki «Rehber» kartları hedef sayfanın H1 metnini kullanır. */
  guideHeadings?: boolean;
}) {
  const items = getRelatedContent({
    currentUrl: currentPath.startsWith("http")
      ? currentPath
      : `${CLINIC_URL}${currentPath}`,
    category,
    keywords,
    limit: 4,
  });

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="related-content-title"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <EditorialHeading
          title="İlgili içerikler"
          titleId="related-content-title"
        />
        <ul className="pack-grid mt-8">
          {items.map((item) => {
            const internal = item.site === "clinic";
            const href = internal ? item.path : item.url;
            const rel = crossSiteRel(href, sites.klinik);
            const guideHeading =
              guideHeadings && item.kind === "article"
                ? targetH1(item.url)
                : undefined;
            const label = guideHeading
              ? guideHeading
              : internal
                ? item.title
                : neutralBrandAnchor(item.title, item.url);
            const serviceSlug = item.path.match(/^\/hizmetler\/([^/]+)/)?.[1];
            const media = serviceSlug
              ? mediaForService(serviceSlug)
              : mediaForTopic(`${item.title} ${item.path} ${item.url}`);
            const body = (
              <>
                <OptimizedImage
                  media={media}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <span className="absolute inset-0 bg-[#081c30]/55" />
                <span className="absolute top-5 left-5 text-[0.68rem] font-semibold tracking-[0.2em] text-[#e6d3b3] uppercase">
                  {kindLabel[item.kind] ?? item.kind}
                </span>
                <strong className="absolute inset-x-5 bottom-5 font-serif text-2xl leading-tight font-medium text-white">
                  {label}
                </strong>
              </>
            );
            return (
              <li key={item.id}>
                {internal ? (
                  <Link
                    href={href}
                    className="group relative block h-full min-h-56 overflow-hidden rounded-[1.6rem]"
                  >
                    {body}
                  </Link>
                ) : (
                  <a
                    href={href}
                    rel={rel}
                    className="group relative block h-full min-h-56 overflow-hidden rounded-[1.6rem]"
                  >
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
