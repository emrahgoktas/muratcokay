import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { getatArticles } from "@/lib/getat/articles";
import { withSocialMeta } from "@/lib/seo/metadata";
import { getatPageGraph } from "@/lib/seo/schema";

const topics = [
  {
    href: "/hizmetler/hacamat",
    title: "Hacamat",
    text: "Kupa uygulamasının tanımı, bakanlık kılavuzundaki engeller ve kanıt sınırı.",
  },
  {
    href: "/hizmetler/akupunktur",
    title: "Akupunktur",
    text: "Mevcut sağlık planına eşlik edebilecek tamamlayıcı yaklaşımın çerçevesi.",
  },
  {
    href: "/hizmetler/suluk-tedavisi",
    title: "Tıbbi sülük",
    text: "Kaynak, hijyen ve kanama riski konuşulmadan ilerlenmeyen uygulama.",
  },
  {
    href: "/hizmetler/ozon-tedavisi",
    title: "Ozon uygulaması",
    text: "Hekim ortamında yöntem ve uygunluk. Ev tipi kullanım anlatılmaz.",
  },
] as const;

export function generateMetadata(): Metadata {
  return withSocialMeta({
    title: { absolute: "GETAT Bilgilendirme" },
    description:
      "Yalova Merkez'de hacamat, akupunktur, tıbbi sülük ve ozon başlıklarının sınırı. Tanı veya sonuç vaadi yoktur.",
    path: "/getat",
  });
}

export default function GetatPage() {
  return (
    <article className="py-16 sm:py-24">
      <JsonLd data={getatPageGraph()} />
      <Breadcrumb
        items={[
          { name: "Ana Sayfa", path: "/" },
          { name: "GETAT", path: "/getat" },
        ]}
      />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-primary">
          GETAT bilgilendirme
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground">
          Geleneksel ve tamamlayıcı tıp başlıkları, hekim değerlendirmesi ve
          yürürlükteki yetki koşulları içinde konuşulur. Bu sayfa hacamat,
          akupunktur, tıbbi sülük ve ozonun ne olduğunu ve ne olmadığını toplar.
          Tanı koymaz ve sonuç bildirmez.
        </p>
        <h2 className="mt-10 text-2xl font-semibold text-primary">Ne sunar, ne sunmaz</h2>
        <p className="mt-4 leading-8 text-mutedText">
          Sunulan şey, yöntemin tanımı, kimde ertelenebileceği ve kaynakların
          sınırıdır. Sunulmayan şey fiyat, kampanya, hasta yorumu ve bir
          yakınmanın giderileceği vaadidir. Mevcut ilaç ve branş takibi
          bırakılmaz.
        </p>
        <h2 className="mt-10 text-2xl font-semibold text-primary">Başlıklar</h2>
        <ul className="mt-4 grid gap-4">
          {topics.map((topic) => (
            <li key={topic.href}>
              <Link
                href={topic.href}
                className="block rounded-2xl border border-border p-5 hover:border-primary"
              >
                <span className="font-semibold text-primary">{topic.title}</span>
                <span className="mt-2 block text-sm leading-6 text-mutedText">
                  {topic.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 text-2xl font-semibold text-primary">Bilgilendirme yazıları</h2>
        <ul className="mt-4 grid gap-3">
          {getatArticles.map((article) => (
            <li key={article.slug}>
              <Link href={`/getat/${article.slug}`} className="font-semibold text-primary hover:underline">
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm leading-7 text-mutedText">
          Bu içerik bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez.
        </p>
      </div>
    </article>
  );
}
