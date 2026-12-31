import type { ServiceSlug } from "@/lib/content";

import type { ServiceFaq } from "@/lib/service-longform";

/** Öncelikli hizmetlerde kısa SSS. Şema, sayfadaki tek FAQPage ile aynı listeyi kullanır. */
export const serviceFaqs: Partial<Record<ServiceSlug, readonly ServiceFaq[]>> = {
  akupunktur: [
    {
      question: "Akupunktur nedir?",
      answer:
        "Belirli noktalara ince iğneler yerleştirilerek uygulanan geleneksel ve tamamlayıcı bir tıp yöntemidir. Seans süreci ve uygunluk hekim değerlendirmesine bağlıdır.",
    },
    {
      question: "Akupunktur nasıl yapılır?",
      answer:
        "Önce öykü, ilaçlar ve mevcut takip sorulur. Uygun bulunursa iğneler seçilen noktalara yerleştirilir. Süre ve nokta sayısı kişiye göre değişir; bu sayfa bir seans tarifi vermez.",
    },
    {
      question: "Akupunktur kimlere uygulanmaz?",
      answer:
        "Kanama bozukluğu, bazı kalp pilleri, aktif enfeksiyon veya iğne korkusunun yönetilemediği durumlar planı durdurabilir. Liste muayenede uzar; otomatik uygunluk yoktur.",
    },
    {
      question: "Yalova'da akupunktur için ilk adım nedir?",
      answer:
        "İlk adım hekim muayenesidir. Yakınma, ilaçlar ve devam eden tedaviler birlikte okunur. Seans kararı bu değerlendirmeden sonra konuşulur.",
    },
  ],
  "ozon-tedavisi": [
    {
      question: "Ozon tedavisi nedir?",
      answer:
        "Tıbbi ozonun hekim tarafından belirli yöntemlerle uygulandığı geleneksel ve tamamlayıcı bir tıp yaklaşımıdır. Yöntemler birbirinin yerine geçmez.",
    },
    {
      question: "Ozon tedavisi nasıl yapılır?",
      answer:
        "Uygulama yolu, kişinin durumu ve seçilen yönteme göre değişir. İşlem öncesinde sağlık geçmişi ve ilaçlar değerlendirilir. Bu metin doz veya ev uygulaması tarif etmez.",
    },
    {
      question: "Ozon tedavisi kimlere uygulanmaz?",
      answer:
        "Bazı tiroit hastalıkları, gebelik, ağır kansızlık veya seçilen yönteme özgü engeller planı durdurabilir. Uygunluk muayenede belirlenir.",
    },
    {
      question: "Yalova ozon tedavisi standart tedavinin yerine geçer mi?",
      answer:
        "Hayır. Ozon, mevcut tıbbi takibin yerine konmaz. Gerekli branş değerlendirmesi ertelenmez.",
    },
  ],
  mezoterapi: [
    {
      question: "Mezoterapi nedir?",
      answer:
        "Seçilen bölgeye ince iğnelerle içerik uygulanmasının konuşulduğu bir başlıktır. İçerik, bölge ve seans sayısı kişiden kişiye değişir.",
    },
    {
      question: "Mezoterapi nasıl yapılır?",
      answer:
        "Muayenede cilt veya saçlı deri, öykü ve beklenti birlikte değerlendirilir. Uygun bulunursa planlanan içerik seçilen bölgeye uygulanır. Sabit bir seans paketi bu sayfada yoktur.",
    },
    {
      question: "Mezoterapi kimlere uygulanmaz?",
      answer:
        "Uygulama yerinde enfeksiyon, bazı alerjiler, gebelik veya kanama riski planı erteleyebilir. Uygunluk hekim tarafından belirlenir.",
    },
    {
      question: "Yalova'da mezoterapi saç dökülmesinin yerine geçer mi?",
      answer:
        "Hayır. Saç dökülmesinde önce olası nedenler ayrılır. Mezoterapi ancak bu ayrımın ardından konuşulabilir; sonuç vaadi yoktur.",
    },
  ],
  dolgu: [
    {
      question: "Dolgu nedir?",
      answer:
        "Yüzde hacim ve kontur konuşulurken anatomiye göre planlanan bir işlemdir. Kullanılacak yöntem ve madde işlemden önce anlatılır.",
    },
    {
      question: "Dolgu nasıl yapılır?",
      answer:
        "Önce yüz anatomisi, eski işlemler ve ilaçlar değerlendirilir. Uygun bulunursa seçilen madde planlanan bölgeye uygulanır. Bu sayfa enjeksiyon tarifi vermez.",
    },
    {
      question: "Dolgu kimlere uygulanmaz?",
      answer:
        "Aktif enfeksiyon, bazı alerjiler, kanama eğilimi ve gebelik rutin adaylık dışındadır. Bilinmeyen eski madde de planı durdurabilir.",
    },
    {
      question: "Yalova'da dolgu için uygunluk nasıl belirlenir?",
      answer:
        "Uygunluk muayenede, yüz yapısı ve sağlık öyküsüyle birlikte konuşulur. Her hacim isteği otomatik işlem anlamına gelmez.",
    },
  ],
};
