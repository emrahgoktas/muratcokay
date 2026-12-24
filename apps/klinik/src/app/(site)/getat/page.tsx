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
    title: "Hacamat (tıbbi kupa)",
    text: "Kupa uygulamasının tanımı, bakanlık kılavuzundaki engeller, hazırlık ve güvenlik sınırı.",
  },
  {
    href: "/hizmetler/akupunktur",
    title: "Akupunktur",
    text: "İlk muayene, seans süreci ve mevcut sağlık planına eşlik edebilecek tamamlayıcı çerçeve.",
  },
  {
    href: "/hizmetler/ozon-tedavisi",
    title: "Ozon uygulaması",
    text: "Uygulama yolları, uygunluk ve hekim ortamı. Ev tipi kullanım anlatılmaz.",
  },
  {
    href: "/hizmetler/suluk-tedavisi",
    title: "Tıbbi sülük",
    text: "Kaynak, hijyen ve kanama riski konuşulmadan ilerlenmeyen uygulama.",
  },
  {
    href: "/hizmetler/fibromiyalji",
    title: "Fibromiyalji desteği",
    text: "Yaygın ağrı ve yorgunlukta bütüncül yönetim; GETAT katmanı yalnızca uygunsa konuşulur.",
  },
] as const;

const hubFaqs = [
  {
    question: "GETAT nedir, ilaç tedavisinin yerini alır mı?",
    answer:
      "Geleneksel ve tamamlayıcı tıp (GETAT), yetkili hekim ortamında konuşulabilen destek yaklaşımlarını kapsar. Mevcut tanı, ilaç veya branş takibinin yerine geçmez; tamamlayıcı sözcüğü «yanında ve uygunsa» anlamına gelir.",
  },
  {
    question: "Yalova Merkez'de hangi GETAT başlıkları bilgilendirilir?",
    answer:
      "Hacamat (tıbbi kupa), akupunktur, tıbbi sülük, ozon uygulaması ve bunlarla kesişen fibromiyalji / kronik yorgunluk destek çerçevesi bu sitede anlatılır. Uygunluk yalnızca hekim değerlendirmesiyle belirlenir.",
  },
  {
    question: "Hacamat herkese uygulanır mı?",
    answer:
      "Hayır. Anemi, kanama eğilimi, kan sulandırıcı kullanım, gebelik, aktif cilt enfeksiyonu ve bazı kronik durumlar planı erteleyebilir veya durdurabilir. Kesin karar muayeneye aittir.",
  },
  {
    question: "Akupunktur kaç seans sürer?",
    answer:
      "Sabit seans paketi yoktur. İlk muayene, yanıt, tahammül ve günlük işlev birlikte okunarak plan konuşulur. Sonuç veya seans sayısı vaadi kurulmaz.",
  },
  {
    question: "Ozon uygulamasında yöntemler birbirinin yerine geçer mi?",
    answer:
      "Geçmez. Majör otohemoterapi, yerel uygulama ve diğer yollar aynı işlem değildir; kanıt ve güvenlik profili farklıdır. Yöntem seçimi hekim değerlendirmesine bağlıdır.",
  },
  {
    question: "Bu sayfa kişisel tedavi planı mıdır?",
    answer:
      "Değildir. Metin genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Plan yüz yüze hekim değerlendirmesi ve bilgilendirilmiş rıza sonrasında konuşulur.",
  },
] as const;

export function generateMetadata(): Metadata {
  return withSocialMeta({
    title: {
      absolute: "Yalova GETAT Rehberi: Hacamat, Akupunktur, Ozon | Uzm. Dr. Çokay",
    },
    description:
      "Yalova Merkez'de hacamat, akupunktur, ozon, tıbbi sülük ve fibromiyalji desteği hakkında GETAT bilgilendirme. Hekim değerlendirmesi esastır; tanı veya sonuç vaadi yoktur.",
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
          Yalova&apos;da GETAT bilgilendirme
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground">
          Geleneksel ve tamamlayıcı tıp (GETAT) başlıkları Yalova Merkez&apos;de
          hekim değerlendirmesi ve yürürlükteki yetki koşulları içinde konuşulur.
          Bu sayfa hacamat, akupunktur, ozon, tıbbi sülük ve fibromiyalji ile
          kesişen destek çerçevesini tek bir omurgada toplar. Amaç tanı koymak
          veya sonuç bildirmek değildir; yöntemin ne olduğunu, ne olmadığını ve
          hangi soruların muayenede sorulması gerektiğini açıklamaktır.
        </p>
        <p className="mt-4 leading-8 text-mutedText">
          Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanan metinler genel
          bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Fiyat,
          kampanya, hasta yorumu ve önce-sonra karşılaştırması bu sitede yoktur.
          Mevcut ilaç ve branş takibi bırakılmaz.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          GETAT ne sunar, ne sunmaz?
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Sunulan şey yöntemin tanımı, kimde ertelenebileceği, hijyen-yetki
          çerçevesi ve kaynakların sınırıdır. Sunulmayan şey fiyat, paket seans
          vaadi, «toksin atma» sloganı, üstünlük iddiası ve bir yakınmanın
          giderileceği sözüdür. Sağlık Bakanlığı&apos;nın GETAT yönetmeliği;
          eğitim, ortam, kayıt ve onam koşullarını belirler. Ev tipi veya
          yetkisiz ortam bu hub&apos;ın konusu değildir ve önerilmez.
        </p>
        <p className="mt-4 leading-8 text-mutedText">
          Tamamlayıcı sözcüğü «yerine» değil «yanında ve uygunsa» anlamına gelir.
          Belirsizlik saklanmaz: bazı başlıklarda geleneksel kullanım uzun,
          modern kanıt ise sınırlı veya karışıktır. Kişi bu sınırı bildikten
          sonra karar verebilmelidir.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Hacamat (tıbbi kupa) nasıl konuşulur?
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Hacamat, kupa uygulamasının belirli koşullarda yüzeysel kesilerle
          birlikte ele alınan biçimidir. Modern tartışma mekanizma ve seçilmiş
          durumlarla sınırlıdır; her ağrı veya metabolik yakınmada ilk tercih
          değildir. Anemi, kanama eğilimi, kan sulandırıcılar, gebelik ve aktif
          cilt enfeksiyonu sık anılan duraklatma nedenleridir.
        </p>
        <p className="mt-4 leading-8 text-mutedText">
          Randevu öncesi beslenme, ilaç bildirimi ve hekim değerlendirmesi ayrı
          yazılarda derinleştirilir. Klinik hizmet sayfası uygulama çerçevesini;
          blog yazıları hazırlık, dışlama ve yönetmelik bağlamını anlatır.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-mutedText">
          <li>
            <Link href="/hizmetler/hacamat" className="font-semibold text-primary hover:underline">
              Hacamat hizmet sayfası
            </Link>
            {" — "}tanım, engeller ve SSS.
          </li>
          <li>
            <Link href="/getat/kuru-yas-hacamat-farki" className="font-semibold text-primary hover:underline">
              Kuru ve yaş hacamat farkı
            </Link>
          </li>
          <li>
            <Link href="/getat/hacamat-sonrasi-dikkat" className="font-semibold text-primary hover:underline">
              Hacamat sonrası dikkat
            </Link>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/hacamat-nedir-bilimsel-perspektif/"
              className="font-semibold text-primary hover:underline"
            >
              Hacamat nedir? Bilimsel perspektif
            </a>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/hacamat-oncesi-hazirlik/"
              className="font-semibold text-primary hover:underline"
            >
              Hacamat öncesi hazırlık
            </a>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/hacamat-kimlere-uygulanmaz/"
              className="font-semibold text-primary hover:underline"
            >
              Hacamat kimlere uygulanmaz?
            </a>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/tibbi-kupa-getat-yonetmeligi/"
              className="font-semibold text-primary hover:underline"
            >
              Tıbbi kupa ve GETAT yönetmeliği
            </a>
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Akupunktur seans süreci
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Akupunktur, belirli şikâyetlerde tamamlayıcı seçenek olarak
          literatürde yer alır; kanıt düzeyi tanıya göre değişir. İlk muayene
          öykü, kullanılan ilaçlar, iğne tahammülü ve beklentiyi ayırır. Sterilite
          ve anatomi bilgisi güvenliğin temelidir. İlaç veya fizik tedavinin
          yerine geçmez.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-mutedText">
          <li>
            <Link href="/hizmetler/akupunktur" className="font-semibold text-primary hover:underline">
              Akupunktur hizmet sayfası
            </Link>
          </li>
          <li>
            <Link href="/getat/akupunktur-etkisi-ne-kadar-surer" className="font-semibold text-primary hover:underline">
              Akupunkturun etkisi ne kadar sürer?
            </Link>
          </li>
          <li>
            <Link href="/getat/akupunktur-kimlere-uygulanmaz" className="font-semibold text-primary hover:underline">
              Akupunktur kimlere uygulanmaz?
            </Link>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/akupunktur-seans-sureci/"
              className="font-semibold text-primary hover:underline"
            >
              Akupunktur seans süreci
            </a>
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Ozon uygulaması
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Ozon uygulamaları farklı yollarla konuşulabilir; her yol aynı kanıt ve
          güvenlik profiline sahip değildir. G6PD eksikliği, erken gebelik ve
          bazı kan tablolarında sınırlanır. Ev tipi cihaz anlatımı yoktur.
          Yöntem ve uygunluk hekim ortamında ayrılır.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-mutedText">
          <li>
            <Link href="/hizmetler/ozon-tedavisi" className="font-semibold text-primary hover:underline">
              Ozon tedavisi hizmet sayfası
            </Link>
          </li>
          <li>
            <Link href="/getat/ozon-kimlere-uygulanmaz" className="font-semibold text-primary hover:underline">
              Ozon kimlere uygulanmaz?
            </Link>
          </li>
          <li>
            <Link href="/getat/ozon-uygulama-yollari" className="font-semibold text-primary hover:underline">
              Ozon uygulama yolları
            </Link>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/ozon-tedavisi-uygulama-yontemleri/"
              className="font-semibold text-primary hover:underline"
            >
              Ozon uygulama yöntemleri
            </a>
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Tıbbi sülük
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Tıbbi sülük, kaynak güvenliği, hijyen ve kanama riski konuşulmadan
          ilerlenmeyen bir uygulamadır. Varis veya hemoroid yakınmalarında önce
          ilgili uzmanlık değerlendirmesi esastır; sülük evrensel çözüm olarak
          sunulmaz.
        </p>
        <p className="mt-4 leading-8 text-mutedText">
          Ayrıntı için{" "}
          <Link href="/hizmetler/suluk-tedavisi" className="font-semibold text-primary hover:underline">
            tıbbi sülük hizmet sayfasına
          </Link>{" "}
          ve blogdaki{" "}
          <a
            href="https://www.yalovamedikalestetik.com.tr/yazilar/suluk-tedavisi-modern-yorumu/"
            className="font-semibold text-primary hover:underline"
          >
            sülük tedavisi modern yorumu
          </a>{" "}
          yazısına bakılabilir.
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Fibromiyalji ve kronik yorgunlukta bütüncül çerçeve
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Yaygın ağrı, uyku bölünmesi ve uzun süren yorgunlukta ana omurga uyku,
          hareket, stres yükü ve ilgili hekim izlemidir. GETAT bir destek
          katmanı olabilir; ana yöntem değildir. Kırmızı bayraklar (ani güç
          kaybı, göğüs ağrısı, nefes darlığı, yüksek ateş, bilinç değişikliği)
          tamamlayıcı randevuyu erteletir.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-mutedText">
          <li>
            <Link href="/hizmetler/fibromiyalji" className="font-semibold text-primary hover:underline">
              Fibromiyalji destek sayfası
            </Link>
          </li>
          <li>
            <Link href="/hizmetler/kronik-yorgunluk-sendromu" className="font-semibold text-primary hover:underline">
              Kronik yorgunluk destek sayfası
            </Link>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/kronik-yorgunluk-fibromiyalji-butuncul-destek/"
              className="font-semibold text-primary hover:underline"
            >
              Kronik yorgunluk ve fibromiyaljide bütüncül destek
            </a>
          </li>
        </ul>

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

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Bilgilendirme yazıları (klinik)
        </h2>
        <ul className="mt-4 grid gap-3">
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

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Blog rehberleri ve derin yazılar
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Bilgi niyeti (nedir, kimler için, bilimsel sınır, hazırlık) blogda
          derinleşir. Randevu ve hizmet kapısı bu klinik sitesidir.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-mutedText">
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/rehberler/getat/"
              className="font-semibold text-primary hover:underline"
            >
              GETAT kapsamlı rehberi
            </a>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/rehberler/butuncul-saglik/"
              className="font-semibold text-primary hover:underline"
            >
              Bütüncül sağlık rehberi
            </a>
          </li>
          <li>
            <a
              href="https://www.yalovamedikalestetik.com.tr/yazilar/yalovada-medikal-estetik-getat-10-soru/"
              className="font-semibold text-primary hover:underline"
            >
              Görüşmeye hazırlık: 10 soru
            </a>
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Sık sorulan sorular
        </h2>
        <div className="mt-4 space-y-4">
          {hubFaqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-lg font-semibold text-primary">{faq.question}</h3>
              <p className="mt-2 leading-7 text-mutedText">{faq.answer}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-10 text-2xl font-semibold text-primary">
          Adres ve iletişim
        </h2>
        <p className="mt-4 leading-8 text-mutedText">
          Değerlendirme Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA
          adresindeki muayenehanede randevu ile yapılır. İletişim ve yol planı
          için{" "}
          <Link href="/iletisim" className="font-semibold text-primary hover:underline">
            iletişim sayfasına
          </Link>{" "}
          ve{" "}
          <Link href="/bolgeler" className="font-semibold text-primary hover:underline">
            bölge sayfalarına
          </Link>{" "}
          bakılabilir.
        </p>

        <p className="mt-8 text-sm leading-7 text-mutedText">
          Bu içerik bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez. Tanı
          veya sonuç vaadi içermez; uygunluk hekim değerlendirmesiyle belirlenir.
        </p>
      </div>
    </article>
  );
}
