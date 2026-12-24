import { sites } from "./identity";

const OWNED_HOSTS = [
  "uzmdrmuratcokay.com.tr",
  "yalovamedikalestetik.com.tr",
  "yalovabutunculsaglik.com.tr",
] as const;

export function hostnameOf(href: string): string | null {
  try {
    return new URL(href, sites.klinik).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function isOwnedHostname(host: string) {
  return OWNED_HOSTS.some(
    (domain) => host === domain || host.endsWith(`.${domain}`),
  );
}

/**
 * Üç sahip site arasındaki bağlantılar `nofollow noopener` alır.
 * Aynı site ve sahip olunmayan adresler için `undefined` döner.
 */
function isRelativeHref(href: string) {
  return (
    href.startsWith("/") ||
    href.startsWith("./") ||
    href.startsWith("../") ||
    href.startsWith("#") ||
    href.startsWith("?") ||
    !/^[a-z][a-z0-9+.-]*:/i.test(href)
  );
}

export function crossSiteRel(
  href: string,
  currentSiteOrigin: string,
  options?: { follow?: boolean },
): "noopener" | "nofollow noopener" | undefined {
  if (!href || isRelativeHref(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return undefined;
  }
  const target = hostnameOf(href);
  const current = hostnameOf(currentSiteOrigin);
  if (!target || !current) return undefined;
  if (!isOwnedHostname(target) || !isOwnedHostname(current)) return undefined;
  if (target === current) return undefined;
  const editorialPair =
    options?.follow === true &&
    [target, current].every(
      (host) =>
        host === "uzmdrmuratcokay.com.tr" || host === "yalovamedikalestetik.com.tr",
    );
  return editorialPair ? "noopener" : "nofollow noopener";
}

const DOCTOR_NAME = /Yaşar Murat Çokay|Murat Çokay/i;
const STUFFED_ANCHOR =
  /yapan yerler|alan yerler|\ben iyi\b|^Yalova(?:'da|'daki|'nın)?\b/i;

const TOPIC_BY_SLUG: Record<string, string> = {
  botoks: "Botulinum toksini",
  "botoks-kimler-icin-uygundur": "Botulinum toksini",
  "botoks-uygulamasi": "Botulinum toksini",
  dolgu: "Dolgu",
  "dogal-gorunumlu-dolgu-uygulamalari": "Dolgu",
  "sivi-yuz-germe": "Sıvı yüz germe",
  "sivi-yuz-germe-hacim-vermeden-sikilasma": "Sıvı yüz germe",
  "yuzde-matlik-kirisiklik-leke-tedavisi": "Leke ve matlık",
  "yuz-lekeleri-matlik-bilimsel-yaklasimlar": "Leke ve matlık",
  "sac-dokulmesi-tedavisi": "Saç dökülmesi",
  "sac-dokulmesinde-mezoterapi-prp": "Saç dökülmesi",
  mezoterapi: "Mezoterapi",
  lazer: "Lazer",
  "cilt-alti-subdermal-lazer": "Cilt altı lazer",
  "ip-aski": "İp askı",
  fibromiyalji: "Fibromiyalji",
  "fibromiyalji-ile-yasam": "Fibromiyalji",
  "kilo-verme-destegi": "Kilo yönetimi",
  "kilo-yonetiminde-ozon-hacamat-destegi": "Kilo yönetimi",
  "kronik-yorgunluk-sendromu": "Kronik yorgunluk",
  "kronik-yorgunluk-nedenleri-yonetimi": "Kronik yorgunluk",
  "bel-fitiklari-omurga-sagligi": "Bel ve omurga",
  "bel-fitiklarinda-tamamlayici-tip": "Bel ve omurga",
  "diyabet-yonetimi-destegi": "Diyabet desteği",
  "hipertansiyon-destegi": "Hipertansiyon desteği",
  "diyabet-hipertansiyon-butuncul-destek": "Metabolik destek",
  "varis-tedavisi-destegi": "Varis desteği",
  "hemoroid-tedavisi-destegi": "Hemoroid desteği",
  "varis-hemoroid-suluk-tedavisinin-yeri": "Varis ve hemoroid",
  hacamat: "Hacamat",
  "hacamat-nedir-bilimsel-perspektif": "Hacamat",
  "hacamat-oncesi-hazirlik": "Hacamat",
  "hacamat-kimlere-uygulanmaz": "Hacamat",
  "tibbi-kupa-getat-yonetmeligi": "GETAT",
  "hacamat-bilgilendirme": "Hacamat",
  "suluk-tedavisi": "Tıbbi sülük",
  "suluk-tedavisi-modern-yorumu": "Tıbbi sülük",
  akupunktur: "Akupunktur",
  "akupunktur-hangi-durumlarda-tercih-edilir": "Akupunktur",
  "akupunktur-seans-sureci": "Akupunktur",
  "ozon-tedavisi": "Ozon",
  "ozon-tedavisinin-kullanim-alanlari": "Ozon",
  "ozon-tedavisi-uygulama-yontemleri": "Ozon",
  "kronik-yorgunluk-fibromiyalji-butuncul-destek": "Fibromiyalji",
  "botulinum-toksini-oncesi-ve-sonrasi": "Botulinum toksini",
  "hyaluronik-asit-dolgu-mezoterapi-farki": "Dolgu",
  "yuz-sac-prp-hazirlik-seans": "Saç dökülmesi",
  "yalovada-medikal-estetik-getat-10-soru": "Medikal estetik",
  "medikal-estetik": "Medikal estetik",
  getat: "GETAT",
  "butuncul-saglik": "Bütüncül sağlık",
  "yalova-saglik": "Yalova sağlık",
  hakkimda: "Hekim profili",
  iletisim: "İletişim",
  hizmetler: "Hizmetler",
  yazar: "Yazar profili",
  harita: "Konu haritası",
  rehberler: "Bilgilendirme rehberleri",
};

function isHomepageHref(href: string) {
  try {
    const url = new URL(href, sites.klinik);
    return (url.pathname.replace(/\/+$/, "") || "/") === "/";
  } catch {
    return false;
  }
}

function topicAnchor(href?: string) {
  if (!href) return "Bilgilendirme yazısı";
  try {
    const url = new URL(href, sites.klinik);
    const slug = url.pathname.split("/").filter(Boolean).at(-1);
    const topic = slug ? TOPIC_BY_SLUG[slug] : undefined;
    if (!topic) return "Bilgilendirme yazısı";
    if (topic === "Hekim profili" || topic === "İletişim" || topic === "Yazar profili" || topic === "Konu haritası" || topic === "Bilgilendirme rehberleri" || topic === "Hizmetler") {
      return topic;
    }
    return `${topic} bilgilendirme yazısı`;
  } catch {
    return "Bilgilendirme yazısı";
  }
}

/**
 * Hekim adı yalnızca logo ve ana sayfa bağlantısında kalır.
 * «Yapan/alan yerler», «en iyi» ve Yalova ile başlayan çapalar konu cümlesine döner.
 */
export function neutralBrandAnchor(label: string, href?: string) {
  const text = label.replace(/\s*→\s*$/u, "").trim();
  const named = DOCTOR_NAME.test(text);
  if (named && href && isHomepageHref(href)) return text;
  if (!named && !STUFFED_ANCHOR.test(text)) return text;
  return topicAnchor(href);
}
