import type { PageLink } from "./types";

const blog = "https://www.yalovamedikalestetik.com.tr";
const nis = "https://www.yalovabutunculsaglik.com.tr";

/** Mevcut yazılardan yeni sayfalara. Görünen metin hedef H1'dir. */
export const editorialCards: Record<string, readonly PageLink[]> = {
  "botoks-kimler-icin-uygundur": [
    {
      href: `${blog}/yazilar/botulinum-toksini-etkisi-ne-kadar-surer/`,
      title: "Botulinum Toksini Uygulamasının Etkisi Ne Kadar Sürer?",
    },
    {
      href: `${blog}/yazilar/botulinum-toksini-sonrasi-dikkat/`,
      title: "Botulinum Toksini Uygulaması Sonrası Nelere Dikkat Edilir?",
    },
  ],
  "yalovada-lazer-yapan-yerler": [
    {
      href: `${blog}/yazilar/cilt-alti-lazer-sonrasi/`,
      title: "Cilt Altı Lazer Uygulaması Sonrası Nelere Dikkat Edilir?",
    },
    {
      href: `${blog}/yazilar/lazer-sonrasi-gunes/`,
      title: "Lazer Uygulaması Sonrası Güneşten Nasıl Korunulur?",
    },
  ],
  "yalovada-ip-aski-yapan-yerler": [
    {
      href: `${blog}/yazilar/ip-aski-etkisi-ne-kadar-surer/`,
      title: "İp Askı Uygulamasının Etkisi Ne Kadar Sürer?",
    },
  ],
  "sivi-yuz-germe-hacim-vermeden-sikilasma": [
    {
      href: `${blog}/yazilar/sivi-yuz-germe-kimlere-uygulanmaz/`,
      title: "Sıvı Yüz Germe Kimlere Uygulanmaz?",
    },
  ],
  "yuz-lekeleri-matlik-bilimsel-yaklasimlar": [
    {
      href: `${blog}/yazilar/leke-uygulamasi-sonrasi/`,
      title: "Leke Görünümüne Yönelik Uygulama Sonrası Nelere Dikkat Edilir?",
    },
  ],
  "sac-dokulmesinde-mezoterapi-prp": [
    {
      href: `${blog}/yazilar/sacta-prp-kac-seans/`,
      title: "Saçta PRP Uygulaması Kaç Seans Konuşulabilir?",
    },
  ],
  "hacamat-nedir-bilimsel-perspektif": [
    {
      href: `${nis}/yazilar/kuru-yas-hacamat-farki/`,
      title: "Kuru Hacamat ile Yaş Hacamat Arasındaki Fark Nedir?",
    },
    {
      href: `${nis}/yazilar/hacamat-sonrasi-dikkat/`,
      title: "Hacamat Sonrası Nelere Dikkat Edilir?",
    },
  ],
  "ozon-tedavisinin-kullanim-alanlari": [
    {
      href: `${nis}/yazilar/ozon-kimlere-uygulanmaz/`,
      title: "Ozon Uygulaması Kimlere Uygulanmaz?",
    },
    {
      href: `${nis}/yazilar/ozon-uygulama-yollari/`,
      title: "Ozon Uygulama Yolları Birbirinin Yerine Geçer mi?",
    },
  ],
  "akupunktur-hangi-durumlarda-tercih-edilir": [
    {
      href: `${nis}/yazilar/akupunktur-etkisi-ne-kadar-surer/`,
      title: "Akupunkturun Etkisi Ne Kadar Süre Konuşulabilir?",
    },
    {
      href: `${nis}/yazilar/akupunktur-kimlere-uygulanmaz/`,
      title: "Akupunktur Kimlere Uygulanmaz?",
    },
  ],
  "dogal-gorunumlu-dolgu-uygulamalari": [
    {
      href: `${blog}/yazilar/dolgu-sonrasi-nelere-dikkat-edilir/`,
      title: "Dolgu Uygulaması Sonrası Nelere Dikkat Edilir?",
    },
    {
      href: `${blog}/yazilar/dolgu-kimlere-uygulanmaz/`,
      title: "Dolgu Uygulaması Kimlere Uygulanmaz?",
    },
  ],
};
