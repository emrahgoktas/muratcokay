import { doctor, sites } from "./identity";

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
): "nofollow noopener" | undefined {
  // Göreli adresler bulunduğu sitede kalır; nofollow yalnızca diğer sahip siteye gider.
  if (!href || isRelativeHref(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return undefined;
  }
  const target = hostnameOf(href);
  const current = hostnameOf(currentSiteOrigin);
  if (!target || !current) return undefined;
  if (!isOwnedHostname(target) || !isOwnedHostname(current)) return undefined;
  if (target === current) return undefined;
  return "nofollow noopener";
}

const STUFFED_ANCHOR =
  /yapan yerler|^Yalova(?:'da|'daki|'nın)?\b/i;

/**
 * Yer + hizmet veya «yapan yerler» çapasını nötr marka adına çevirir.
 * Blog hedefi, klinik hedefinden ayırt edilebilsin diye kısa bir ek alır.
 */
export function neutralBrandAnchor(label: string, href?: string) {
  const text = label.replace(/\s*→\s*$/u, "").trim();
  if (!STUFFED_ANCHOR.test(text)) return text;
  const host = href ? hostnameOf(href) : null;
  if (host?.endsWith("yalovamedikalestetik.com.tr")) {
    return `${doctor.name} — bilgilendirme`;
  }
  return doctor.name;
}
