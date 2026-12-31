import { contentReviewDate } from "@muratcokay/content";

import { commonSources, createCluster } from "./compose";

export const clusters = [
  createCluster({
    slug: "lazer-uygulamasi-oncesi-bilgiler",
    title: "Lazer Uygulaması Öncesi Bilgiler",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    description:
      "Lazer uygulamasında cilt tipi, güneş öyküsü ve erteleme nedenleri. Yer listesi veya sonuç vaadi yoktur.",
    lastUpdated: contentReviewDate,
    keywords: ["lazer uygulaması", "cilt tipi", "güneş"],
    introduction: [
      "Lazer uygulaması tek cihaz ve tek amaç değildir. Epilasyon, leke görünümü ve cilt yüzeyi anlatıları aynı seansın parçası gibi sunulmamalıdır.",
      "Bu yazı, muayeneden önce sorulabilecek başlıkları toplar. Uygunluk cilt tipi, bronzlaşma, ilaç listesi ve leke eğilimine göre konuşulur.",
    ],
    sections: [
      {
        id: "cilt-tipi",
        title: "Cilt tipi neden önce sorulur?",
        paragraphs: [
          "Cilt tipi ve bronzlaşma, seçilecek dalga boyunu değiştirir. Yanlış dalga boyu veya doz, leke ve yanık riskini artırabilir.",
          "Melazma şüphesinde rastgele lazer, leke görünümünü koyulaştırabilir. Dermatolojik hastalık şüphesi bu yazıyla ertelenmez.",
        ],
      },
      {
        id: "gunes-ilac",
        title: "Güneş ve ilaç listesi",
        paragraphs: [
          "Taze bronzlaşma, bazı ilaçlar ve aktif enfeksiyon planı erteleyebilir. İlaç listesi ışığa duyarlılığı değiştirebileceği için muayenede paylaşılır.",
          "Yaz döneminde güneş yükü birçok planı bekletir. Takvim, sosyal etkinliğe göre değil güvenlik payına göre kurulur.",
        ],
      },
      {
        id: "ortam",
        title: "Ortamda ne sorulabilir?",
        paragraphs: [
          "Göz koruması, cihaz bakımı ve uygulayıcının hekimliği sorulabilir. Ev tipi cihaz bu rehberin konusu değildir.",
          "Leke ve tüy aynı amaç değildir. İkisini aynı seans varsaymak risk üretir.",
        ],
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    faqs: [
      {
        question: "Lazer uygulaması her cilt tipinde aynı mıdır?",
        answer:
          "Hayır. Güvenlik cihaz, cilt tipi ve uygulayıcıya bağlıdır. Yer adı tek başına yeterli değildir.",
      },
      {
        question: "Yazın lazer olur mu?",
        answer: "Güneş yükü birçok planı erteletir. Karar hekime aittir.",
      },
      {
        question: "Leke ve tüy aynı seans mıdır?",
        answer: "Aynı amaç değildir. Karıştırmak risk üretir.",
      },
    ],
    outgoing: [
      {
        href: "https://www.uzmdrmuratcokay.com.tr/hizmetler/lazer",
        title: "Lazer uygulamaları hakkında bilgilendirme",
      },
      {
        href: "/yazilar/lazer-sonrasi-gunes/",
        title: "Lazer sonrası güneş koruma",
      },
    ],
  }),
  createCluster({
    slug: "ip-aski-uygulamasi-oncesi-bilgiler",
    title: "İp Askı Uygulaması Öncesi Bilgiler",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    description:
      "İp askıda doku kalitesi, cerrahi seçenekle karışmaması ve izlem payı. Sonuç vaadi yoktur.",
    lastUpdated: contentReviewDate,
    keywords: ["ip askı", "yüz anatomisi"],
    introduction: [
      "İp askı, cerrahi yüz germenin eşdeğeri değildir ve öyle sunulamaz. Adaylık; doku kalitesi, sarkma derecesi ve yüz ağırlığına göre konuşulur.",
      "Bu yazı işlem tarifi değildir. Anatomi, malzeme ve olası düzeltme muayenede anlatılmadan karar kurulmaz.",
    ],
    sections: [
      {
        id: "adaylik",
        title: "Adaylık neye göre konuşulur?",
        paragraphs: [
          "Doku kalitesi ve yüz ağırlığı yok sayılırsa beklenti ile muayene bulgusu ayrışır. Hacim eksiği ip ile giderilmez.",
          "İnce veya ağır hasarlı doku, aktif enfeksiyon ve gerçekçi olmayan germe beklentisi planı durdurabilir.",
        ],
      },
      {
        id: "risk",
        title: "Saklanmayan riskler",
        paragraphs: [
          "Asimetri, ipin elle hissedilmesi ve enfeksiyon riski görüşmenin parçasıdır. Belirgin sarkmada cerrahi seçenek anlatılmadan ip öne çıkarılmaz.",
          "Sosyal bir tarih öncesi acele, şişlik ve oturma payını siler. Takvim bu paya göre kurulur.",
        ],
      },
      {
        id: "izlem",
        title: "İzlem",
        paragraphs: [
          "Kalıcılık vaat edilmez. Doku ve yaşam biçimi süreci etkiler. Aynı gün işe dönüş kişiye göre değişir.",
          "Dolgu veya botulinum toksini uygulaması ihtiyacı varsa bu ihtiyaç gizlenmez. Otomatik kombinasyon yoktur.",
        ],
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    faqs: [
      {
        question: "İp askı ameliyatsız germe midir?",
        answer: "Cerrahi germenin yerine geçmez. Kıyas yanıltıcıdır.",
      },
      {
        question: "İp askı kalıcı mıdır?",
        answer: "Kalıcılık vaat edilmez. Doku ve yaşam biçimi süreci etkiler.",
      },
      {
        question: "Aynı gün işe dönülür mü?",
        answer: "Kişiye göre değişir. Şişlik ve hassasiyet payı bırakılır.",
      },
    ],
  }),
];
