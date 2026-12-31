import { sites } from "@muratcokay/content";
import { localPlaceClinicLinks } from "./authority/yalova-hizmet-yerleri";

export const pillarClinicCtas: Record<
  string,
  { url: string; label: string }
> = {
  "medikal-estetik": {
    url: `${sites.klinik}/hizmetler`,
    label: "Yalova medikal estetik yaklaşımları hakkında bilgi",
  },
  "butuncul-saglik": {
    url: `${sites.klinik}/hizmetler`,
    label: "Yalova bütüncül sağlık yaklaşımları hakkında bilgi",
  },
  getat: {
    url: `${sites.klinik}/hizmetler`,
    label: "Yalova GETAT yaklaşımları hakkında bilgi",
  },
  "yalova-saglik": {
    url: `${sites.klinik}/iletisim`,
    label: "Yalova Merkez klinik iletişim bilgileri",
  },
};

export const clinicLinks: Record<
  string,
  { url: string; anchor: string }
> = {
  "sivi-yuz-germe-nedir": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/sivi-yuz-germe",
    anchor: "Yalova sıvı yüz germe yaklaşımı hakkında bilgi",
  },
  "sac-dokulmesinde-mezoterapi-ve-prp": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/sac-dokulmesi-tedavisi",
    anchor: "Yalova saç dökülmesi destek yaklaşımları",
  },
  "yuzde-leke-ve-matlik-icin-bilimsel-yaklasimlar": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/yuzde-matlik-kirisiklik-leke-tedavisi",
    anchor: "Yalova cilt lekesi ve matlık yaklaşımları",
  },
  "dogal-gorunumlu-dolgu-uygulamalari": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/dolgu",
    anchor: "Yalova dolgu uygulaması hakkında bilgi",
  },
  "fibromiyalji-ile-yasam": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/fibromiyalji",
    anchor: "Yalova fibromiyalji desteği: uyku, ağrı ve takip",
  },
  "kronik-yorgunluk-sendromunda-akupunktur": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/akupunktur",
    anchor: "Yalova akupunktur yaklaşımı hakkında bilgi",
  },
  "bel-fitiklarinda-getat-yaklasimlari": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/bel-fitiklari-omurga-sagligi",
    anchor: "Yalova bel ve omurga sağlığı destek yaklaşımı",
  },
  "diyabet-ve-hipertansiyonda-butuncul-destek": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/diyabet-yonetimi-destegi",
    anchor: "Yalova diyabet yönetimi desteği hakkında bilgi",
  },
  "varis-hemoroid-suluk-tedavisi-bilimsel-perspektif": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/suluk-tedavisi",
    anchor: "Yalova tıbbi sülük uygulaması hakkında bilgi",
  },
  "kilo-verme-surecinde-ozon-ve-hacamat-destegi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/kilo-verme-destegi",
    anchor: "Yalova kilo verme desteği ve bütüncül yaklaşım",
  },
  "yalovada-butuncul-saglik-turizmi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler",
    anchor: "Yalova bütüncül sağlık uygulamaları",
  },
  "hacamat-nedir-bilimsel-perspektif": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/hacamat",
    anchor: "Yalova hacamat: hacamat nedir ve hekim değerlendirmesi",
  },
  "hacamat-oncesi-hazirlik": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/hacamat",
    anchor: "Yalova hacamat nasıl yapılır ve hazırlık çerçevesi",
  },
  "hacamat-kimlere-uygulanmaz": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/hacamat",
    anchor: "Yalova hacamat: kimlere yapılmaz ve uygunluk",
  },
  "tibbi-kupa-getat-yonetmeligi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/hacamat",
    anchor: "Yalova hacamat hizmet sayfası: tıbbi kupa ve hekim kontrolü",
  },
  "akupunktur-seans-sureci": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/akupunktur",
    anchor: "Yalova akupunktur yaklaşımı hakkında bilgi",
  },
  "ozon-tedavisi-uygulama-yontemleri": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/ozon-tedavisi",
    anchor: "Yalova ozon uygulaması hakkında bilgi",
  },
  "kronik-yorgunluk-fibromiyalji-butuncul-destek": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/fibromiyalji",
    anchor: "Yalova fibromiyalji desteği hakkında bilgilendirme",
  },
  "botulinum-toksini-oncesi-ve-sonrasi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/botoks",
    anchor: "Botulinum toksini bilgilendirme yazısı",
  },
  "hyaluronik-asit-dolgu-mezoterapi-farki": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/dolgu",
    anchor: "Yalova dolgu uygulaması hakkında bilgi",
  },
  "yuz-sac-prp-hazirlik-seans": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/sac-dokulmesi-tedavisi",
    anchor: "Yalova saç dökülmesi destek yaklaşımları",
  },
  "yalovada-medikal-estetik-getat-10-soru": {
    url: "https://www.uzmdrmuratcokay.com.tr/getat",
    anchor: "Yalova GETAT ve medikal estetik bilgilendirme",
  },
  "hacamat-oncesi-sonrasi-hekim-notlari": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/hacamat",
    anchor: "Yalova hacamat sonrası bakım ve hekim bilgilendirmesi",
  },
  "fibromiyalji-butuncul-degerlendirme-hekim-notlari": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/fibromiyalji",
    anchor: "Yalova fibromiyalji: destek süreci ve hekim değerlendirmesi",
  },
  "dogal-gorunum-botoks-hekim-degerlendirmesi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/botoks",
    anchor: "Botulinum toksini bilgilendirme yazısı",
  },
  "ozon-tedavisi-en-sik-sorulan-7-soru-hekim-notlari": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/ozon-tedavisi",
    anchor: "Yalova ozon uygulaması hakkında bilgi",
  },
  "ilk-kez-akupunktur-degerlendirmesi-hekim-notlari": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/akupunktur",
    anchor: "Yalova akupunktur yaklaşımı hakkında bilgi",
  },
  "mezoterapi-ve-prp-kisiye-ozel-hekim-degerlendirmesi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/mezoterapi",
    anchor: "Yalova mezoterapi yaklaşımı hakkında bilgi",
  },
  "sivi-yuz-germe-hacim-vermeden-sikilasma": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/sivi-yuz-germe",
    anchor: "Yalova sıvı yüz germe yaklaşımı hakkında bilgi",
  },
  "sac-dokulmesinde-mezoterapi-prp": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/sac-dokulmesi-tedavisi",
    anchor: "Yalova saç dökülmesi destek yaklaşımları",
  },
  "yuz-lekeleri-matlik-bilimsel-yaklasimlar": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/yuzde-matlik-kirisiklik-leke-tedavisi",
    anchor: "Yalova cilt lekesi ve matlık yaklaşımları",
  },
  "botoks-kimler-icin-uygundur": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/botoks",
    anchor: "Botulinum toksini bilgilendirme yazısı",
  },
  "kronik-yorgunluk-nedenleri-yonetimi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/kronik-yorgunluk-sendromu",
    anchor: "Yalova kronik yorgunluk yönetimi yaklaşımı",
  },
  "bel-fitiklarinda-tamamlayici-tip": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/bel-fitiklari-omurga-sagligi",
    anchor: "Yalova bel ve omurga sağlığı destek yaklaşımı",
  },
  "diyabet-hipertansiyon-butuncul-destek": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/diyabet-yonetimi-destegi",
    anchor: "Yalova diyabet ve hipertansiyon yönetimi desteği",
  },
  "varis-hemoroid-suluk-tedavisinin-yeri": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/suluk-tedavisi",
    anchor: "Yalova tıbbi sülük yaklaşımı hakkında bilgi",
  },
  "kilo-yonetiminde-ozon-hacamat-destegi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/kilo-verme-destegi",
    anchor: "Yalova kilo yönetimi desteği hakkında bilgi",
  },
  "akupunktur-hangi-durumlarda-tercih-edilir": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/akupunktur",
    anchor: "Yalova akupunktur yaklaşımı hakkında bilgi",
  },
  "suluk-tedavisi-modern-yorumu": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/suluk-tedavisi",
    anchor: "Yalova tıbbi sülük uygulaması hakkında bilgi",
  },
  "ozon-tedavisinin-kullanim-alanlari": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler/ozon-tedavisi",
    anchor: "Yalova ozon tedavisi bilgilendirme sayfası",
  },
  "yalovada-saglik-turizmi": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler",
    anchor: "Yalova medikal estetik ve bütüncül sağlık hizmetleri",
  },
  "yalovadaki-saglik-kuruluslari-rehberi": {
    url: "https://www.uzmdrmuratcokay.com.tr/iletisim",
    anchor: "Yalova Merkez klinik iletişim bilgileri",
  },
  "yalovanin-termal-sulari-ve-saglik": {
    url: "https://www.uzmdrmuratcokay.com.tr/hizmetler",
    anchor: "Yalova bütüncül sağlık yaklaşımları",
  },
  "yalovada-butuncul-saglik-adresleri": {
    url: "https://www.uzmdrmuratcokay.com.tr/iletisim",
    anchor: "Yalova Merkez bütüncül sağlık kliniği iletişim bilgileri",
  },
  ...localPlaceClinicLinks,
};
