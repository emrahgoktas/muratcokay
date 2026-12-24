import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArJsonLd } from "@/app/ar/ArJsonLd";
import {
  arContact,
  arDisclaimer,
  arTreatments,
  getArTreatment,
} from "@/lib/ar/content";
import { arPageMetadata } from "@/lib/ar/metadata";
import { arTreatmentGraph } from "@/lib/ar/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return arTreatments.map((treatment) => ({ slug: treatment.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getArTreatment(slug);

  if (!treatment) {
    return { title: "غير موجود" };
  }

  return arPageMetadata({
    title: treatment.titleAr,
    description: treatment.metaDescription,
    path: `/ar/treatments/${treatment.slug}`,
    turkishPath: treatment.turkishPath,
  });
}

export default async function ArabicTreatmentPage({ params }: PageProps) {
  const { slug } = await params;
  const treatment = getArTreatment(slug);

  if (!treatment) {
    notFound();
  }

  return (
    <>
      <ArJsonLd data={arTreatmentGraph(treatment)} />

      <nav
        aria-label="مسار التنقل"
        className="mx-auto max-w-3xl px-4 py-5 text-sm text-mutedText sm:px-6 lg:px-8"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary" hrefLang="tr">
              التركية
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/ar" className="hover:text-primary">
              العربية
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-foreground" aria-current="page">
            {treatment.titleAr}
          </li>
        </ol>
      </nav>

      <article className="pb-16">
        <header className="bg-gradient-to-bl from-primary/10 via-[var(--background)] to-secondary/10 py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-secondary" dir="ltr">
              {treatment.titleEnHint}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              {treatment.titleAr}
            </h1>
            <p className="mt-6 rounded-md border border-primary/15 bg-[var(--surface)] px-4 py-3 text-sm leading-7 text-mutedText">
              {arDisclaimer}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
          <section>
            <h2 className="text-xl font-bold text-primary">نظرة طبية عامة</h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-foreground">
              {treatment.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">نطاق التقييم الحضوري</h2>
            <ul className="mt-4 list-disc space-y-2 pe-5 text-base leading-8 text-foreground">
              {treatment.evaluationScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">اعتبارات عامة قبل وبعد الإجراء</h2>
            <ul className="mt-4 list-disc space-y-2 pe-5 text-base leading-8 text-foreground">
              {treatment.prePost.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">موانع واعتبارات استبعاد محتملة</h2>
            <ul className="mt-4 list-disc space-y-2 pe-5 text-base leading-8 text-foreground">
              {treatment.contraindications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary">أسئلة شائعة</h2>
            <dl className="mt-5 space-y-6">
              {treatment.faqs.map((faq) => (
                <div key={faq.question} className="border-b border-[var(--border)] pb-5">
                  <dt className="font-semibold text-foreground">{faq.question}</dt>
                  <dd className="mt-2 text-base leading-8 text-mutedText">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-lg border border-primary/15 bg-[var(--surface)] p-5">
            <h2 className="text-lg font-bold text-primary">التواصل</h2>
            <p className="mt-3 text-base leading-8 text-foreground">
              {arContact.addressLine}
            </p>
            <p className="mt-2 text-base" dir="ltr">
              <a href={arContact.phoneHref} className="font-semibold text-primary hover:underline">
                {arContact.phoneDisplay}
              </a>
              {" · "}
              <a
                href={arContact.whatsappHref}
                className="font-semibold text-secondary hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp
              </a>
            </p>
            <p className="mt-4 text-sm leading-7 text-mutedText">{arDisclaimer}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link href="/ar" className="font-semibold text-primary hover:underline">
                العودة إلى العربية
              </Link>
              <Link
                href={treatment.turkishPath}
                className="font-semibold text-primary hover:underline"
                hrefLang="tr"
              >
                الصفحة التركية المقابلة
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
