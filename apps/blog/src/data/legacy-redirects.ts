export const legacyRedirects = [
  {
    from: "yalovada-botoks-yapan-yerler",
    to: "botoks-kimler-icin-uygundur",
  },
  {
    from: "yalovada-hacamat-yapan-yerler",
    to: "hacamat-nedir-bilimsel-perspektif",
  },
  { from: "yalovada-dolgu-yapan-yerler", to: "dogal-gorunumlu-dolgu-uygulamalari" },
  { from: "yalovada-sivi-yuz-germe-yapan-yerler", to: "sivi-yuz-germe-hacim-vermeden-sikilasma" },
  { from: "yalovada-leke-tedavisi-yapan-yerler", to: "yuz-lekeleri-matlik-bilimsel-yaklasimlar" },
  { from: "yalovada-sac-dokulmesi-tedavisi-yapan-yerler", to: "sac-dokulmesinde-mezoterapi-prp" },
  { from: "yalovada-mezoterapi-yapan-yerler", to: "sac-dokulmesinde-mezoterapi-prp" },
  { from: "yalovada-lazer-yapan-yerler", to: "lazer-uygulamasi-oncesi-bilgiler" },
  { from: "yalovada-ip-aski-yapan-yerler", to: "ip-aski-uygulamasi-oncesi-bilgiler" },
  { from: "yalovada-fibromiyalji-tedavisi-yapan-yerler", to: "fibromiyalji-ile-yasam" },
  { from: "yalovada-kilo-verme-destegi-alan-yerler", to: "kilo-yonetiminde-ozon-hacamat-destegi" },
  { from: "yalovada-kronik-yorgunluk-destegi-alan-yerler", to: "kronik-yorgunluk-nedenleri-yonetimi" },
  { from: "yalovada-bel-fitigi-destegi-alan-yerler", to: "bel-fitiklarinda-tamamlayici-tip" },
  { from: "yalovada-diyabet-destegi-alan-yerler", to: "diyabet-hipertansiyon-butuncul-destek" },
  { from: "yalovada-hipertansiyon-destegi-alan-yerler", to: "diyabet-hipertansiyon-butuncul-destek" },
  { from: "yalovada-varis-destegi-alan-yerler", to: "varis-hemoroid-suluk-tedavisinin-yeri" },
  { from: "yalovada-hemoroid-destegi-alan-yerler", to: "varis-hemoroid-suluk-tedavisinin-yeri" },
  { from: "yalovada-suluk-tedavisi-yapan-yerler", to: "suluk-tedavisi-modern-yorumu" },
  { from: "yalovada-akupunktur-yapan-yerler", to: "akupunktur-hangi-durumlarda-tercih-edilir" },
  { from: "yalovada-ozon-tedavisi-yapan-yerler", to: "ozon-tedavisinin-kullanim-alanlari" },
  {
    from: "sivi-yuz-germe-nedir",
    to: "sivi-yuz-germe-hacim-vermeden-sikilasma",
  },
  {
    from: "sac-dokulmesinde-mezoterapi-ve-prp",
    to: "sac-dokulmesinde-mezoterapi-prp",
  },
  {
    from: "yuzde-leke-ve-matlik-icin-bilimsel-yaklasimlar",
    to: "yuz-lekeleri-matlik-bilimsel-yaklasimlar",
  },
  {
    from: "kronik-yorgunluk-sendromunda-akupunktur",
    to: "kronik-yorgunluk-nedenleri-yonetimi",
  },
  {
    from: "bel-fitiklarinda-getat-yaklasimlari",
    to: "bel-fitiklarinda-tamamlayici-tip",
  },
  {
    from: "diyabet-ve-hipertansiyonda-butuncul-destek",
    to: "diyabet-hipertansiyon-butuncul-destek",
  },
  {
    from: "varis-hemoroid-suluk-tedavisi-bilimsel-perspektif",
    to: "varis-hemoroid-suluk-tedavisinin-yeri",
  },
  {
    from: "kilo-verme-surecinde-ozon-ve-hacamat-destegi",
    to: "kilo-yonetiminde-ozon-hacamat-destegi",
  },
  {
    from: "yalovada-butuncul-saglik-turizmi",
    to: "yalovada-saglik-turizmi",
  },
] as const;

export function legacyRedirectEntries() {
  return legacyRedirects.map(({ from, to }) => ({
    source: `/yazilar/${from}/`,
    destination: `/yazilar/${to}/`,
  }));
}

export function astroRedirects() {
  return Object.fromEntries(
    legacyRedirectEntries().map(({ source, destination }) => [
      source,
      { status: 301 as const, destination },
    ]),
  );
}
