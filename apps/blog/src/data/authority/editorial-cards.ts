import type { PageLink } from "./types";

const blog = "https://www.yalovamedikalestetik.com.tr";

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
  "sac-dokulmesinde-mezoterapi-prp": [
    {
      href: `${blog}/yazilar/sacta-prp-kac-seans/`,
      title: "Saçta PRP Uygulaması Kaç Seans Konuşulabilir?",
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
