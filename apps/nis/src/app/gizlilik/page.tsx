import type { Metadata } from "next";
import Link from "next/link";

import { privacyPolicy, sites } from "@muratcokay/content";

export const metadata: Metadata = {
  title: privacyPolicy.seo.title,
  description: privacyPolicy.seo.description,
  alternates: {
    canonical: `${sites.nis}/gizlilik/`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: privacyPolicy.seo.title,
    description: privacyPolicy.seo.description,
    url: `${sites.nis}/gizlilik/`,
    locale: "tr_TR",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <main id="icerik" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-[0.68rem] font-semibold tracking-[0.28em] text-secondary uppercase">
        Yasal bilgilendirme
      </p>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-primary sm:text-5xl">
        {privacyPolicy.title}
      </h1>
      <p className="mt-3 text-sm text-[var(--muted-foreground)]">
        Son güncelleme: {privacyPolicy.updatedAtDisplay}
      </p>
      <p className="mt-6 text-base leading-7 text-[var(--muted-foreground)] sm:text-lg">
        {privacyPolicy.intro}
      </p>
      <div className="mt-10 space-y-10">
        {privacyPolicy.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2
              id={section.id}
              className="font-serif text-2xl font-medium tracking-tight text-primary"
            >
              {section.heading}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-7 text-[var(--muted-foreground)]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-12 text-sm text-[var(--muted-foreground)]">
        Klinik iletişim:{" "}
        <a
          href={`${sites.klinik}/iletisim`}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {sites.klinik.replace("https://", "")}/iletisim
        </a>
        {" · "}
        <Link
          href="/#iletisim"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Bu sitedeki iletişim formu
        </Link>
      </p>
    </main>
  );
}
