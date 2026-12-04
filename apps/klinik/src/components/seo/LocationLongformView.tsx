import Link from "next/link";

import { doctor, formatReviewDateNumeric, sites } from "@muratcokay/content";
import { CrossSiteLink } from "@muratcokay/ui";

import { JsonLd } from "@/components/seo/JsonLd";
import type { LocationLongform } from "@/lib/location-longform";
import { richLocationGraph } from "@/lib/seo/schema";

export function LocationLongformView({ article }: { article: LocationLongform }) {
  return (
    <>
      <JsonLd
        data={richLocationGraph({
          slug: article.slug,
          name: article.h1,
          h1: article.h1,
          description: article.description,
          updated: article.updated,
          faqs: article.faqs,
        })}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <nav aria-label="Sayfa yolu" className="text-sm text-mutedText">
          <Link href="/" className="hover:underline">
            Ana Sayfa
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href="/bolgeler" className="hover:underline">
            Bölgeler
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{article.h1}</span>
        </nav>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-primary">{article.h1}</h1>
        <p className="mt-4 text-sm leading-6 text-mutedText">
          <strong>Son güncelleme:</strong>{" "}
          <time dateTime={article.updated}>{formatReviewDateNumeric(article.updated)}</time>
          {" · "}
          <strong>Tıbbi içerik:</strong> {doctor.name}
        </p>
        {article.introduction.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4 leading-8 text-mutedText">
            {paragraph}
          </p>
        ))}
        {article.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-10">
            <h2 className="text-2xl font-bold text-primary">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-3 leading-8 text-mutedText">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <section id="ilgili-sayfalar" className="mt-10">
          <h2 className="text-2xl font-bold text-primary">İlgili sayfalar</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {article.outgoing.map((link) => (
              <li key={link.href}>
                <CrossSiteLink href={link.href} currentSite={sites.klinik} literal>
                  {link.title}
                </CrossSiteLink>
              </li>
            ))}
          </ul>
        </section>
        <section id="kaynaklar" className="mt-10">
          <h2 className="text-2xl font-bold text-primary">Kaynaklar</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
            {article.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} className="underline">
                  {source.title}
                </a>{" "}
                — {source.publisher}
              </li>
            ))}
          </ul>
        </section>
        <section id="sik-sorulan-sorular" className="mt-10">
          <h2 className="text-2xl font-bold text-primary">Sık sorulan sorular</h2>
          {article.faqs.map((faq) => (
            <details key={faq.question} className="mt-3 rounded-2xl border p-4" open>
              <summary className="cursor-pointer font-semibold">{faq.question}</summary>
              <p className="mt-2 leading-7 text-mutedText">{faq.answer}</p>
            </details>
          ))}
        </section>
        <p className="mt-8 text-sm leading-6 text-mutedText">
          Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.
        </p>
      </article>
    </>
  );
}
