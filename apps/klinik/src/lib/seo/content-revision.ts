import { contentReviewDate, formatReviewDate } from "@muratcokay/content";

/** Ortak içerik gözden geçirme tarihi (ISO). Şema / görünür meta ile uyumlu. */
export const CONTENT_REVISION_DATE = contentReviewDate;

export const PRIORITY_SERVICE_SLUGS = [
  "hacamat",
  "akupunktur",
  "fibromiyalji",
  "botoks",
] as const;

export type PriorityServiceSlug = (typeof PRIORITY_SERVICE_SLUGS)[number];

export function isPriorityService(slug: string): slug is PriorityServiceSlug {
  return (PRIORITY_SERVICE_SLUGS as readonly string[]).includes(slug);
}

export function formatRevisionTr(isoDate = CONTENT_REVISION_DATE) {
  return formatReviewDate(isoDate);
}

/** Yerel niyet H2’leri — vaat yok, hekim çerçevesi. */
export const priorityAuthorityBlocks: Record<
  PriorityServiceSlug,
  { heading: string; body: string }
> = {
  hacamat: {
    heading: "Yalova’da hacamat hekim değerlendirmesi",
    body: "Yalova Merkez’de hacamat, GETAT mevzuatı kapsamında hekim planıyla ele alınır. Bu sayfa genel bilgilendirmedir; uygunluk, hijyen ve onam yüz yüze görüşmede netleşir. Hastane GETAT birimi ile muayenehane farklı bağlamlardır; ikisi de sıralama taşımaz.",
  },
  akupunktur: {
    heading: "Yalova’da akupunktur muayenehane çerçevesi",
    body: "Akupunktur, mevcut sağlık takibine eşlik edebilecek tamamlayıcı bir yaklaşımdır. Yalova’daki değerlendirmede önce öykü, ilaçlar ve dışlama ölçütleri konuşulur. Bu metin tanı veya sonuç vaadi içermez.",
  },
  fibromiyalji: {
    heading: "Yalova’da fibromiyalji destek değerlendirmesi",
    body: "Fibromiyalji yakınmalarında uyku, hareket ve yaşam biçimi birlikte okunur. Bütüncül destek, branş takibinin yerine geçmez. Yalova Merkez’deki görüşme bilgilendirme ve uygunluk konuşmasıdır.",
  },
  botoks: {
    heading: "Yalova’da botulinum toksini bilgilendirme ve değerlendirme",
    body: "Botulinum toksini uygulamaları kişiye özel anatomi ve beklentiyle konuşulur. Bu sayfa kimler için ele alınabileceğini genel dilde anlatır; fiyat, yorum veya önce-sonra yoktur.",
  },
};
