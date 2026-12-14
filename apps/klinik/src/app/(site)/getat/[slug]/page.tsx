import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  doctor,
  formatReviewDateNumeric,
  sites,
} from "@muratcokay/content";
import { buildGraph, schemaIds, serializeJsonLd } from "@muratcokay/seo";
import { CrossSiteLink } from "@muratcokay/ui";

import { getatArticles, getGetatArticle } from "@/lib/getat/articles";
import { canonicalUrl } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ slug: string }> };

const siteUrl = sites.klinik;

export function generateStaticParams() {
  return getatArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getGetatArticle(slug);
  if (!article) return { title: "Yazı bulunamadı" };
  const url = canonicalUrl(`/getat/${article.slug}`);
  return {
    title: { absolute: article.metaTitle },
    description: article.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: article.metaTitle,
      description: article.description,
      url,
      locale: "tr_TR",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.description,
    },
  };
}

export default async function GetatArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getGetatArticle(slug);
  if (!article) notFound();

  const path = `/getat/${article.slug}`;
  const url = new URL(path, siteUrl).toString();
  const ids = schemaIds(siteUrl);
  const procedure = article.procedure
    ? {
        "@type": "MedicalProcedure",
        "@id": `${url}#procedure`,
        name: article.title,
        description: article.description,
        url,
        provider: { "@id": ids.physician },
        ...(article.procedure.procedureType
          ? { procedureType: article.procedure.procedureType }
          : {}),
        ...(article.procedure.bodyLocation
          ? { bodyLocation: article.procedure.bodyLocation }
          : {}),
        ...(article.procedure.howPerformed
          ? { howPerformed: article.procedure.howPerformed }
          : {}),
        ...(article.procedure.preparation
          ? { preparation: article.procedure.preparation }
          : {}),
        ...(article.procedure.followup ? { followup: article.procedure.followup } : {}),
        ...(article.procedure.contraindication
          ? { contraindication: article.procedure.contraindication }
          : {}),
      }
    : undefined;

  const jsonLd = serializeJsonLd(
    buildGraph(
      {
        "@type": "Physician",
        "@id": ids.physician,
        name: doctor.fullName,
        honorificPrefix: doctor.honorificPrefix,
        jobTitle: doctor.jobTitle,
        url: `${sites.klinik}/hakkimda`,
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        url,
        datePublished: article.updated,
        dateModified: article.updated,
        inLanguage: "tr-TR",
        author: { "@id": ids.physician },
        reviewedBy: { "@id": ids.physician },
        mainEntityOfPage: url,
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        name: article.title,
        description: article.description,
        url,
        inLanguage: "tr-TR",
        dateModified: article.updated,
        lastReviewed: article.updated,
        reviewedBy: { "@id": ids.physician },
      },
      procedure,
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "GETAT", item: `${siteUrl}/getat` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ),
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <nav aria-label="Sayfa yolu" className="text-sm text-[var(--muted-foreground)]">
        <Link href="/" className="hover:underline">
          Ana Sayfa
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href="/getat" className="hover:underline">
          GETAT
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{article.title}</span>
      </nav>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-primary">{article.title}</h1>
      <p className="mt-4 text-sm leading-6">
        <strong>Son güncelleme:</strong>{" "}
        <time dateTime={article.updated}>{formatReviewDateNumeric(article.updated)}</time>
        {" · "}
        <strong>Tıbbi içerik:</strong> {doctor.name}
      </p>
      {article.introduction.map((paragraph) => (
        <p key={paragraph.slice(0, 24)} className="mt-4 text-base leading-7">
          {paragraph}
        </p>
      ))}
      <p className="mt-4 rounded-xl border p-4 text-sm leading-6">
        Bu uygulamalar tıbbi tedavinin yerine geçmez, hekim değerlendirmesi gerekir.
      </p>
      {article.sections.map((section) => (
        <section key={section.id} id={section.id} className="mt-10">
          <h2 className="font-serif text-2xl text-primary">{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="mt-3 text-base leading-7">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <section id="ilgili-sayfalar" className="mt-10">
        <h2 className="font-serif text-2xl text-primary">İlgili sayfalar</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {article.outgoing.map((link) => (
            <li key={link.href}>
              <CrossSiteLink href={link.href} currentSite={siteUrl} literal>
                {link.title}
              </CrossSiteLink>
            </li>
          ))}
        </ul>
      </section>
      <section id="kaynaklar" className="mt-10">
        <h2 className="font-serif text-2xl text-primary">Kaynaklar</h2>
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
        <h2 className="font-serif text-2xl text-primary">Sık sorulan sorular</h2>
        {article.faqs.map((faq) => (
          <details key={faq.question} className="mt-3 rounded-xl border p-4">
            <summary className="cursor-pointer font-semibold">{faq.question}</summary>
            <p className="mt-2 leading-7">{faq.answer}</p>
          </details>
        ))}
      </section>
      <p className="mt-8 text-sm leading-6">
        Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.
      </p>
    </article>
  );
}
