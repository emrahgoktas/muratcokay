import type { Metadata } from "next";
import Link from "next/link";

import { privacyPolicy } from "@muratcokay/content";

import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { withSocialMeta } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return withSocialMeta({
    title: privacyPolicy.seo.title,
    description: privacyPolicy.seo.description,
    path: privacyPolicy.path,
  });
}

export default function PrivacyPage() {
  return (
    <article className="py-16 sm:py-24" aria-labelledby="privacy-page-title">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { name: "Ana Sayfa", path: "/" },
            { name: privacyPolicy.title, path: privacyPolicy.path },
          ]}
        />
        <p className="mt-6 text-sm font-semibold tracking-wide text-secondary uppercase">
          Yasal bilgilendirme
        </p>
        <h1
          id="privacy-page-title"
          className="mt-3 text-4xl font-bold tracking-tight text-primary sm:text-5xl"
        >
          {privacyPolicy.title}
        </h1>
        <p className="mt-4 text-sm text-mutedText">
          Son güncelleme: {privacyPolicy.updatedAtDisplay}
        </p>
        <p className="mt-6 text-lg leading-8 text-mutedText">
          {privacyPolicy.intro}
        </p>
        <div className="mt-10 space-y-10">
          {privacyPolicy.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2
                id={section.id}
                className="text-2xl font-semibold tracking-tight text-primary"
              >
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-7 text-mutedText">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-12 text-sm text-mutedText">
          İletişim için{" "}
          <Link href="/iletisim" className="font-semibold text-primary hover:underline">
            randevu ve iletişim sayfasına
          </Link>{" "}
          gidebilirsiniz.
        </p>
      </div>
    </article>
  );
}
