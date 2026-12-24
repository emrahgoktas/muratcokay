import type { Metadata } from "next";
import Link from "next/link";

import { PreVisitGuide } from "@/components/sections/PreVisitGuide";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedContent } from "@/components/seo/RelatedContent";
import { buttonVariants } from "@/components/ui/button";
import { clinicAddress, siteContent } from "@/lib/content";
import { withSocialMeta } from "@/lib/seo/metadata";
import { hazirlikPageGraph } from "@/lib/seo/schema";

const pageTitle = "Muayene Öncesi Hazırlık ve Randevu Bilgilendirmesi";
const pageDescription =
  "Yalova Merkez'deki klinik ziyareti öncesi sakin bir hazırlık akışı: ilgi alanı, ziyaretçi durumu ve tercih edilen zaman seçerek kibar bir randevu / bilgi mesajı oluşturun. Tanı veya sonuç vaadi yoktur.";

export function generateMetadata(): Metadata {
  return withSocialMeta({
    title: pageTitle,
    description: pageDescription,
    path: "/hazirlik",
  });
}

export default function HazirlikPage() {
  return (
    <>
      <JsonLd data={hazirlikPageGraph()} />
      <section
        aria-labelledby="hazirlik-title"
        className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8"
      >
        <Breadcrumb
          items={[
            { name: "Ana Sayfa", path: "/" },
            { name: "Hazırlık", path: "/hazirlik" },
          ]}
        />

        <div className="mt-6 max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-secondary uppercase">
            Bilgilendirme
          </p>
          <h1
            id="hazirlik-title"
            className="mt-3 font-serif text-4xl font-medium tracking-tight text-primary sm:text-5xl"
          >
            {pageTitle}
          </h1>
          <p className="mt-4 text-sm leading-7 text-mutedText sm:text-base">
            Bu araç, {clinicAddress} adresindeki klinik ziyaretinizden önce
            sormanız yararlı olabilecek noktaları derlemenize yardımcı olur.
            Seçimleriniz tanı koymaz; yalnızca hazırlık listesi ve kibar bir
            iletişim taslağı üretir.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <PreVisitGuide />
          <aside className="rounded-[2rem] border border-primary/10 bg-gradient-to-br from-primary/8 via-background to-secondary/10 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-primary">
              Klinik bilgisi
            </h2>
            <p className="mt-3 text-sm leading-7 text-mutedText">
              Adres: {clinicAddress}. Randevu ve genel bilgi için telefon veya
              WhatsApp kullanılabilir. Ulaşım planı için bölge sayfalarına ve
              iletişim formuna göz atabilirsiniz.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/iletisim"
                className={`${buttonVariants({ size: "lg" })} min-h-11 justify-center`}
              >
                İletişim sayfası
              </Link>
              <Link
                href="/bolgeler"
                className={`${buttonVariants({ variant: "outline", size: "lg" })} min-h-11 justify-center`}
              >
                Bölgeler ve ulaşım
              </Link>
              <a
                href={siteContent.contact.phone.href}
                className={`${buttonVariants({ variant: "ghost", size: "lg" })} min-h-11 justify-center`}
              >
                {siteContent.contact.phone.display}
              </a>
            </div>
            <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              Bu sayfa tıbbi reklam veya sonuç vaadi içermez. Uygunluk
              değerlendirmesi yalnızca hekim görüşmesi kapsamında yapılır.
            </p>
          </aside>
        </div>
      </section>
      <RelatedContent
        currentPath="/hazirlik"
        category="local"
        keywords={["Yalova Merkez", "randevu", "hacamat", "akupunktur"]}
      />
    </>
  );
}
