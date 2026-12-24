/**
 * Bölge sayfalarına eklenen sakin erişim / GETAT / FAQ zenginleştirmesi.
 * Tanı, sonuç vaadi veya fiyat içermez.
 */

export type LocationFaq = {
  question: string;
  answer: string;
};

export type LocationAccessGuide = {
  clinicFocus: string;
  faqs: readonly LocationFaq[];
};

const nap = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";

const sharedClinicFocus =
  `Yalova Merkez'de (${nap}) hekim değerlendirmesi kapsamında GETAT başlıkları (hacamat, akupunktur, ozon) ve fibromiyalji / bütüncül sağlık bilgilendirmesi ile medikal estetik değerlendirmesi (botulinum toksini, dolgu, mezoterapi vb.) ele alınabilir. Uygunluk, sağlık geçmişi ve kişisel durum birlikte incelendikten sonra planlanır; bu metinler tanı veya sonuç vaadi içermez.`;

function travelFaqs(
  fromName: string,
  travelAnswer: string,
  extras: readonly LocationFaq[] = [],
): readonly LocationFaq[] {
  return [
    {
      question: `${fromName} kliniğe nasıl ulaşılır?`,
      answer: travelAnswer,
    },
    {
      question: "Görüşme öncesi ne hazırlanmalı?",
      answer:
        "Genel bilgilendirme için Hazırlık sayfasındaki akış kullanılabilir. İlaç listesi, önceki işlem notları ve sormak istediğiniz konular görüşmeyi düzenli yürütmeye yardımcı olur. Tanı veya tedavi önerisi bu sayfada verilmez.",
    },
    {
      question: "Randevu veya bilgi talebi nasıl iletilir?",
      answer: `Telefon veya WhatsApp ile ${nap} adresindeki kliniğe ulaşılabilir. İletişim sayfasındaki form da genel bilgi ve randevu talebi için kullanılabilir.`,
    },
    ...extras,
  ];
}

export const locationAccessGuides: Record<string, LocationAccessGuide> = {
  "yalova-merkez": {
    clinicFocus: sharedClinicFocus,
    faqs: travelFaqs(
      "Yalova Merkez'den",
      `Klinik ${nap} adresindedir. Merkez içinden özel araç, taksi veya kısa mesafeli yürüyüş / toplu taşıma ile erişilebilir. Park koşulları saate göre değişir; yoğun saatlerde ek süre ayrılması uygun olur.`,
      [
        {
          question: "Merkez içinden park planı nasıl yapılmalı?",
          answer:
            "Bora Sk. ve yakın çevredeki genel park imkânları günün saatine göre değişebilir. Kliniğin ayrılmış bir otoparkı yoktur; randevu öncesinde iletişim kurularak güncel koşullar sorulabilir.",
        },
      ],
    ),
  },
  termal: {
    clinicFocus: sharedClinicFocus,
    faqs: travelFaqs(
      "Termal'den",
      `Termal–Yalova yolu üzerinden yaklaşık 20 dakikada ${nap} adresine ulaşılabilir. Tatil ve kaplıca dönemlerinde yola çıkış saatine ek pay bırakılması yararlıdır. Minibüs ve bölgesel toplu taşıma seçenekleri de kullanılabilir.`,
      [
        {
          question: "Termal'den gelenler için hangi konular ele alınabilir?",
          answer:
            "GETAT bilgilendirmesi (hacamat, akupunktur, ozon), fibromiyalji / bütüncül sağlık ve medikal estetik hekim değerlendirmesi Yalova Merkez'de randevulu olarak ele alınabilir. Uygunluk görüşmede belirlenir.",
        },
      ],
    ),
  },
  armutlu: {
    clinicFocus: sharedClinicFocus,
    faqs: travelFaqs(
      "Armutlu'dan",
      `Armutlu'dan Çınarcık üzerinden Yalova yönüne uzanan kıyı güzergâhı ile ${nap} adresine yaklaşık 75 dakikada varılabilir. Mesafe nedeniyle randevu saatinden önce yeterli yol payı bırakılması önemlidir; sefer saatleri yolculuk öncesi güncel kaynaklardan doğrulanmalıdır.`,
      [
        {
          question: "Uzun yol sonrası görüşme nasıl planlanır?",
          answer:
            "Yolculuk süresi randevu talebinde belirtilirse uygun saat birlikte seçilebilir. Hazırlık sayfası, sorulacak maddeleri önceden derlemeye yardımcı olur.",
        },
      ],
    ),
  },
  orhangazi: {
    clinicFocus: sharedClinicFocus,
    faqs: travelFaqs(
      "Orhangazi'den",
      `Orhangazi'den Yalova yönüne kara yolu ile yaklaşık 35 dakikada ${nap} adresine ulaşılabilir. Hafta sonu ve tatil trafiği için ek süre önerilir. Otobüs / minibüs seferleri kullanılabilir; güncel saatler taşıyıcılardan doğrulanmalıdır.`,
      [
        {
          question: "Orhangazi'den hangi hizmet başlıkları incelenebilir?",
          answer:
            "Yalova Merkez'de GETAT ve bütüncül sağlık bilgilendirmesi ile medikal estetik hekim değerlendirmesi hakkında genel bilgi alınabilir. Karar, sağlık geçmişi incelendikten sonra verilir.",
        },
      ],
    ),
  },
  gemlik: {
    clinicFocus: sharedClinicFocus,
    faqs: travelFaqs(
      "Gemlik'ten",
      `Gemlik'ten Orhangazi bağlantısı üzerinden Yalova yönüne kara yoluyla yaklaşık 55 dakikada ${nap} adresine varılabilir. Bölgesel trafik veya yol çalışmaları olabileceğinden güzergâhın hareket öncesi kontrol edilmesi yararlıdır.`,
      [
        {
          question: "Gemlik'ten toplu taşıma ile gelmek mümkün mü?",
          answer:
            "Gemlik–Yalova yönünde şehirler arası otobüs seçenekleri kullanılabilir; terminalden kliniğe şehir içi ulaşım gerekir. Özel araçta merkezdeki genel park koşulları dikkate alınmalıdır.",
        },
      ],
    ),
  },
  karamursel: {
    clinicFocus: sharedClinicFocus,
    faqs: travelFaqs(
      "Karamürsel'den",
      `Karamürsel'den Yalova Merkez'e kara yolu veya dönemsel deniz / bölgesel bağlantılar kullanılarak yaklaşık 45–70 dakikada ${nap} adresine ulaşılabilir. Çıkış noktası, feribot/iskele beklemeleri ve trafik süreyi değiştirir; randevu saatinden önce güncel güzergâh kontrolü önerilir.`,
      [
        {
          question: "Karamürsel'den feribot veya kara yolu hangisi tercih edilmeli?",
          answer:
            "Günün saatine ve sefer durumuna göre kara yolu veya deniz bağlantıları değerlendirilebilir. Tahmini süreler yaklaşık değerlerdir; kesin sefer bilgisi ilgili işletmelerden doğrulanmalıdır.",
        },
      ],
    ),
  },
  "istanbul-feribot": {
    clinicFocus: sharedClinicFocus,
    faqs: travelFaqs(
      "İstanbul Anadolu Yakası / Pendik–Kartal feribot hattından",
      `Pendik veya Kartal iskelelerinden Yalova feribot hatları kullanıldığında, deniz yolculuğu sonrası Yalova Merkez'deki ${nap} adresine kısa bir kara yolu / taksi / toplu taşıma bağlantısı gerekir. Toplam süre feribot seferi, iskele beklemesi ve şehir içi aktarmaya bağlı olarak yaklaşık 60–100 dakika arasında değişebilir.`,
      [
        {
          question: "Feribot sonrası kliniğe nasıl devam edilir?",
          answer:
            "Yalova iskele / terminal bölgesinden merkez yönüne taksi, minibüs veya kısa mesafeli özel araç kullanılabilir. Park planı için merkezdeki genel otopark koşulları dikkate alınmalıdır. Sefer saatleri işletme duyurularından doğrulanmalıdır.",
        },
        {
          question: "Anadolu Yakası'ndan gelenler için hazırlık önerisi nedir?",
          answer:
            "Feribot saatini randevu talebinde belirtmek planlamayı kolaylaştırır. Hazırlık sayfasındaki akış, görüşme öncesi sorularınızı derlemenize yardımcı olur; İletişim sayfası üzerinden kibar bir bilgi mesajı da iletilebilir.",
        },
      ],
    ),
  },
};

export function locationAccessGuide(slug: string): LocationAccessGuide | undefined {
  return locationAccessGuides[slug];
}
