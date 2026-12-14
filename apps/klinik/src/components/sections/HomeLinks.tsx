import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { EditorialHeading } from "@/components/sections/EditorialHeading";
import { locationCatalog } from "@/lib/content";
import { getatArticles } from "@/lib/getat/articles";

const linkClass =
  "inline-flex rounded-full border border-primary/15 bg-background px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5";

export function HomeLinks() {
  return (
    <section
      aria-labelledby="home-regions-title"
      className="bg-white/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="Bölgeler"
          title="İlçelerden kliniğe ulaşım"
          description="Yalova ve çevresindeki ilçe sayfalarında güzergâh ve randevu planı hakkında genel bilgi yer alır."
          titleId="home-regions-title"
        />
        <ul className="mt-8 flex flex-wrap gap-2">
          {locationCatalog.map((location) => (
            <li key={location.slug}>
              <Link href={`/bolgeler/${location.slug}`} className={linkClass}>
                {location.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/bolgeler"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Tüm bölge sayfaları
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>

        <section className="mt-14" aria-labelledby="home-getat-title">
          <h3
            id="home-getat-title"
            className="font-serif text-2xl font-medium tracking-tight text-primary"
          >
            GETAT bilgilendirme yazıları
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-mutedText">
            Hacamat, akupunktur ve ozon başlıklarının tanımı ve sınırı üzerine
            yazılar. Tanı veya sonuç vaadi yoktur.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            <li>
              <Link href="/getat" className="font-semibold text-primary hover:underline">
                GETAT başlıkları
              </Link>
            </li>
            {getatArticles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/getat/${article.slug}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
