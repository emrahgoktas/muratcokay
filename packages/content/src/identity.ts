import { clinicAddress } from "./catalog";

export const sites = {
  klinik: "https://www.uzmdrmuratcokay.com.tr",
  blog: "https://www.yalovamedikalestetik.com.tr",
  nis: "https://www.yalovabutunculsaglik.com.tr",
} as const;

/**
 * Üç sitede ve Physician JSON-LD açıklamasında aynı kısa biyografi.
 * Muayenehane açılış yılı ve Yalova EAH GETAT ünitesi görev takvimi
 * doğrulanmadığı için bu metinde yoktur.
 */
export const doctorShortBio =
  "Uzm. Dr. Yaşar Murat Çokay, Yalova Merkez'deki muayenehanesinde medikal estetik ve geleneksel ve tamamlayıcı tıp başlıklarında hekim değerlendirmesi yapar. Metinler genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez." as const;

export const doctor = {
  /** JSON-LD `name`. Unvan önekten ayrıdır. */
  fullName: "Yaşar Murat Çokay",
  honorificPrefix: "Uzm. Dr.",
  honorificLong: "Uzman Doktor",
  /** Kısa biçim: başlık, H1, footer, editör satırı. */
  name: "Uzm. Dr. Yaşar Murat Çokay",
  /** Uzun biçim. */
  nameLong: "Uzman Doktor Yaşar Murat Çokay",
  jobTitle: "Uzman Doktor",
  tagline: "Medikal Estetik & Bütüncül Sağlık",
  shortBio: doctorShortBio,
  biography: doctorShortBio,
  biographyParagraphs: [
    doctorShortBio,
    "Uzman Doktor Yaşar Murat Çokay, yirmi üç yılı aşkın mesleki deneyime sahiptir. Medikal estetik ve bütüncül sağlık yaklaşımını birlikte ele alır. Acil durum ve afet yönetimi alanındaki akademik altyapısının yanında, 2004 yılından itibaren geleneksel ve tamamlayıcı tıp uygulamalarına yönelmiştir.",
    "Hacamat, kupa tedavisi, sülük, akupunktur, ozon ve mezoterapi başlıklarındaki eğitimlerini tamamlamış; Sağlık Bakanlığı onaylı sertifikalarını Medipol Üniversitesi’nden almıştır. Yalova Devlet Hastanesi ve Çınarcık Devlet Hastanesi’nde bu başlıklarda klinik çalışması yürütmüş; aynı kurumlarda başhekim, başhekim yardımcısı ve servis sorumlusu olarak idari ve klinik görevler üstlenmiştir.",
    "Çalışmalarını Yalova Merkez'deki muayenehanesinde sürdürmektedir.",
    "Medikal estetik alanında dolgu, botulinum toksini uygulaması, ip askı ve örümcek ağı uygulamalarına ilişkin sertifikaları vardır. Muayenehanesinde ışık temelli cilt uygulaması, cilt altı (subdermal) lazer, CO2 fraksiyonel lazer, karbon peeling, dövme silme, altın iğne ve epilasyon lazer sistemleriyle çalışır. Saç ekimi uygulamalarını anlaşmalı özel hastane ortamında yürütür.",
  ],
  /**
   * Repoda karşılığı olan profil sayfaları. Sosyal ağ veya dizin profili
   * bulunmadığı için eklenmedi.
   */
  sameAs: [
    `${sites.klinik}/hakkimda`,
    `${sites.blog}/yazar/`,
    sites.nis,
  ],
} as const;

export const contact = {
  address: clinicAddress,
  phone: {
    display: "0505 244 51 23",
    href: "tel:+905052445123",
  },
  whatsapp: {
    href: "https://wa.me/905052445123",
  },
  email: {
    display: "muryas2@mynet.com",
    href: "mailto:muryas2@mynet.com",
  },
  workingHours: "Randevu ile hizmet verilmektedir.",
} as const;

export const legalNotice =
  "Bu site bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez." as const;
