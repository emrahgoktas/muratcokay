import type { Metadata } from "next";
import Link from "next/link";

import { getatArticles } from "@/lib/getat/articles";
import { withSocialMeta } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return withSocialMeta({
    title: { absolute: "GETAT bilgilendirme yazıları" },
    description:
      "Hacamat, akupunktur ve ozon hakkında kısa bilgilendirme yazıları. Tanı veya sonuç vaadi yoktur.",
    path: "/getat",
  });
}

export default function GetatIndexPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold text-primary">GETAT bilgilendirme yazıları</h1>
      <p className="mt-4 leading-7 text-mutedText">
        Bu liste, hacamat, akupunktur ve ozon başlıklarındaki soru yazılarını
        toplar. Metinler genel bilgilendirmedir.
      </p>
      <ul className="mt-8 grid gap-3">
        {getatArticles.map((article) => (
          <li key={article.slug}>
            <Link href={`/getat/${article.slug}`} className="font-semibold text-primary hover:underline">
              {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
