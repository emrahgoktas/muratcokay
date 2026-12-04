import { clinicAddress, contentReviewDate } from "@muratcokay/content";

import { commonSources, createCluster } from "./compose";
import type {
  ClusterContent,
  ContentFaq,
  ExternalSource,
} from "./types";

export type LocalPlaceSeed = {
  slug: string;
  kind: "cluster";
  titles: readonly [string, string, string];
  beats: readonly string[];
};

type LocalPlaceSpec = {
  slug: string;
  title: string;
  pillarSlug: ClusterContent["pillarSlug"];
  category: ClusterContent["category"];
  clinicPath: string;
  clinicAnchor: string;
  keywords: readonly string[];
  description: string;
  service: string;
  educationalPath: string;
  educationalLabel: string;
  intent: string;
  what: readonly string[];
  choose: readonly string[];
  notFor: readonly string[];
  faqs: readonly ContentFaq[];
  sources: readonly ExternalSource[];
  seedTitles: readonly [string, string, string];
  beats: readonly string[];
};

const NAP = clinicAddress;

function localCluster(spec: LocalPlaceSpec): ClusterContent {
  return createCluster({
    slug: spec.slug,
    title: spec.title,
    pillarSlug: spec.pillarSlug,
    category: spec.category,
    description: spec.description,
    lastUpdated: contentReviewDate,
    keywords: spec.keywords,
    introduction: [
      `«${spec.title}» araması, sıralı bir yer listesi veya üstünlük iddiası istemez; Yalova'da ${spec.service} konuşulacak ortamın nasıl süzüleceğini sorar. ${spec.intent}`,
      `Tanıtım kuralları üstünlük iddiası, yorum ve karşılaştırmalı işlem görseli istemez. Bu yazı yer seçiminde hekimlik, yetki, hijyen ve rıza ölçütlerini anlatır. Tek adres dayatması yoktur.`,
      `Yalova Merkez, Termal, Çınarcık, Çiftlikköy, Altınova ve Armutlu ile İstanbul-Bursa feribot hattı aynı gün hem uzun yol hem işlem dayatmayı zorlaştırabilir. Adres bilgisi: ${NAP}. Bu, lisanslı bir muayenehane seçeneğidir; kamu izlemi ve ikinci görüş saklıdır.`,
    ],
    sections: [
      {
        id: "arama-niyeti",
        title: `${spec.title} ne anlama gelir?`,
        paragraphs: [
          `Arama çoğu zaman «hangi ölçütle gidilir» sorusunu taşır. İlk soru marka adı değil; uygulayıcının hekimliği, ortamın niteliği ve kaydın tutulup tutulmadığıdır.`,
          spec.what[0],
          `Derinleştirilmiş bilimsel çerçeve için ${spec.educationalLabel} yazısı okunmalıdır. Bu sayfa o çerçevenin yerel, coğrafi katmanıdır.`,
        ],
      },
      {
        id: "yer-secimi",
        title: "Yer seçerken bakılacak ölçütler",
        paragraphs: [...spec.choose],
        bullets: [
          "Uygulayıcının hekim kimliği ve ilgili yetkisi sorulabilir.",
          "Ortam, malzeme, atık ve kayıt ev pratiğinden ayrılmalıdır.",
          "Onam anlaşılmadan işlem başlamamalıdır.",
          "Acil veya kırmızı bayrak randevulu kapıya bırakılmaz.",
          `Yalova adresi teyit edilir: ${NAP}.`,
        ],
      },
      {
        id: "yaklasim",
        title: `${spec.service.charAt(0).toLocaleUpperCase("tr-TR")}${spec.service.slice(1)} yaklaşımının sınırı`,
        paragraphs: spec.what.slice(1),
      },
      {
        id: "kimler-icin-degil",
        title: "Kimler için konuşulmayabilir?",
        paragraphs: [...spec.notFor],
      },
      {
        id: "yalova-cografya",
        title: "Yalova coğrafyasında planlama",
        paragraphs: [
          "Çınarcık, Termal, Çiftlikköy, Altınova ve Armutlu'dan gelen kişilerde aktarma ve deniz-kara yorgunluğu planın parçasıdır. Merkez'de oturan kişi daha sık kısa izlem konuşabilir.",
          "İstanbul veya Bursa'dan feribotla gelenlerde aynı gün yoğun işlem ve dönüş dayatılmayabilir. Termal veya yaz sezonu bazı cilt ve dolaşım başlıklarını erteletebilir.",
          `İletişim ve uygulama kararı blogdan değil, yüz yüze uygunluktan çıkar. Klinik hizmet sayfası bilgilendirme için kullanılabilir; acil durumda 112 geçerlidir.`,
        ],
      },
      {
        id: "adres",
        title: "Adres, iletişim ve tek kapı olmama",
        paragraphs: [
          `Uzm. Dr. Yaşar Murat Çokay'ın muayenehanesi ${NAP} adresindedir. Telefon ve yazışma klinik sitesindedir. Bu cümle «tek adres» veya sıralama değildir.`,
          "Aile hekimliği, ilgili branş ve ikinci görüş hakkı saklıdır. Blog hattı acil kanal değildir.",
        ],
      },
      {
        id: "yazar",
        title: "Yazar notu",
        paragraphs: [
          "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır. Tanı, reçete veya sonuç vaadi yoktur.",
          "Karar; öykü, muayene, gerektiğinde tetkik ve bilgilendirilmiş rıza ile kurulur.",
        ],
      },
    ],
    sources: spec.sources,
    faqs: spec.faqs,
  });
}

const specs: readonly LocalPlaceSpec[] = [
  {
    slug: "yalovada-dolgu-yapan-yerler",
    title: "Dolgu Uygulaması (Hyaluronik Asit): Öncesi Bilgiler",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    clinicPath: "/hizmetler/dolgu",
    clinicAnchor: "Yalova dolgu uygulaması hakkında bilgi",
    keywords: [
      "dolgu uygulaması hyaluronik asit",
      "Yalova'da dolgu",
      "dudak dolgusu Yalova",
    ],
    description:
      "Dolgu uygulaması (hyaluronik asit) nedir, hangi yüz bölgesinde konuşulur, uygulama öncesinde neler sorulur? Bilgilendirme ve yerel planlama.",
    service: "dolgu",
    educationalPath: "/yazilar/dogal-gorunumlu-dolgu-uygulamalari/",
    educationalLabel: "Doğal Görünümlü Dolgu Uygulamaları",
    intent:
      "Doğallık, daha fazla ürün değil; oran, ışık ve hareket halinde bozulmayan görünümdür.",
    what: [
      "Dolgu uygulaması (hyaluronik asit) hacim ve kontur aracıdır. Botulinum toksini uygulaması ile aynı iş değildir.",
      "Bir bölgeye eklenen hacim komşu gölgeyi değiştirir.",
      "Nadir damarsal komplikasyon saklanmaz; iletişim yolu işlem öncesi verilir.",
    ],
    choose: [
      "Ürün niteliği, son kullanma ve acil çözücü hazırlığı sorulmalıdır.",
      "«Azıcık şuraya» talebi tüm yüzle okunur. Hekim talebi olduğu gibi uygulamak zorunda değildir.",
    ],
    notFor: [
      "Gebelik, aktif enfeksiyon ve gerçekçi olmayan beklenti planı durdurabilir.",
      "Bilinmeyen başka kent işlemi üzerine körlemesine ekleme risklidir.",
    ],
    faqs: [
      {
        question: "Dudak bölgesine dolgu herkese uygun mudur?",
        answer:
          "Uygunluk yüz ve sağlık durumuna bağlıdır. Bölge adı tek başına karar değildir.",
      },
      {
        question: "Dolgu kalıcı mıdır?",
        answer: "Kalıcılık vaat edilmez. Süre kişiye ve bölgeye göre değişir.",
      },
      {
        question: "Aynı gün botulinum toksini uygulaması ile birlikte yapılır mı?",
        answer: "Otomatik kombinasyon yoktur. Yük hekime kalır.",
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    seedTitles: ["Oran ve Komşu Bölge", "Damarsal Anlatım", "Etik Ölçü"],
    beats: [
      "Doğallık konuşurken bozulmayan görünümdür.",
      "Şişlik ve morluk sık; damar olayı nadir ama ciddidir.",
      "Tören takvimi düzeltme payı bırakmalıdır.",
      "Geçmiş ürün kaydı paylaşılmalıdır.",
      "Feribot günü ağır plan önerilmeyebilir.",
      "Paket dili yoktur.",
      "İkinci görüş saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-sivi-yuz-germe-yapan-yerler",
    title: "Sıvı Yüz Germe Nedir? Uygulama Öncesi Bilgiler",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    clinicPath: "/hizmetler/sivi-yuz-germe",
    clinicAnchor: "Yalova sıvı yüz germe yaklaşımı hakkında bilgi",
    keywords: [
      "sıvı yüz germe bilgilendirme",
      "Yalova'da sıvı yüz germe",
      "ameliyatsız yüz germe Yalova",
    ],
    description:
      "Sıvı yüz germe nedir, hacim vermeden sıkılaşma arayışı ne anlama gelir, kimlerde ertelenir? Bilgilendirme.",
    service: "sıvı yüz germe",
    educationalPath: "/yazilar/sivi-yuz-germe-hacim-vermeden-sikilasma/",
    educationalLabel: "Sıvı Yüz Germe: Hacim Vermeden Sıkılaşma",
    intent:
      "Cerrahi yüz germenin yumuşak kopyası diye anlatılamaz. Kıyas yanlış beklenti üretir.",
    what: [
      "Amaç hacim artırmak değil, cilt kalitesi ve sıkılık görünümünü konuşmaktır.",
      "Belirgin sarkma ve destek kaybında bu yaklaşım yetersiz kalabilir.",
      "Yöntem adı ve ürün bu yazıda reklam edilmez.",
    ],
    choose: [
      "Cilt rezervi, güneş, sigara ve önceki işlemler sorulmayan ortamda plan kurulmamalıdır.",
      "Termal veya yaz döneminde bazı adımlar ertelenebilir.",
    ],
    notFor: [
      "Aktif cilt enfeksiyonu ve taze bronzlaşma planı durdurabilir.",
      "«Düğüne iki gün kala bitsin» talebi güvenlikle çelişebilir.",
    ],
    faqs: [
      {
        question: "Sıvı yüz germe ameliyatsız yüz germe midir?",
        answer: "Cerrahi yüz germenin eşdeğeri değildir. Bu karşılaştırma yanıltıcıdır.",
      },
      {
        question: "Yalova'da kaç seans gerekir?",
        answer: "Sabit sayı yoktur. Cilt durumu ve seçilen yaklaşıma göre konuşulur.",
      },
      {
        question: "Hacim artar mı?",
        answer: "Amaç hacim artırmak değildir. Eksik hacim ayrı araç ister.",
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    seedTitles: ["Hacim ile Kalite", "Güneş ve Termal", "Beklenti Sınırı"],
    beats: [
      "Hacim eksiği sıkılık gibi duruyorsa yalnızca kalite konuşmak yetmez.",
      "Şişlik ve hassasiyet olabilir; takvim vaat edilmez.",
      "Yaz ve termal sezon bazı adımları erteler.",
      "Dolgu ihtiyacı gizlenerek bu başlık öne çıkarılmaz.",
      "İlçe yolculuğu aynı gün yoğunluğu artırabilir.",
      "Ürün reklamı yoktur.",
      "Reddetmek de yaklaşımdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-leke-tedavisi-yapan-yerler",
    title: "Leke Görünümü: Uygulama Öncesi Bilinmesi Gerekenler",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    clinicPath: "/hizmetler/yuzde-matlik-kirisiklik-leke-tedavisi",
    clinicAnchor: "Yalova leke ve matlık yaklaşımları",
    keywords: [
      "leke görünümü bilgilendirme",
      "Yalova'da leke tedavisi",
      "yüz leke Yalova",
    ],
    description:
      "Leke görünümü nedir, güneş ve leke tipi neden ayrılır, uygulama öncesinde neler sorulur? Bilgilendirme.",
    service: "leke ve matlık yaklaşımı",
    educationalPath: "/yazilar/yuz-lekeleri-matlik-bilimsel-yaklasimlar/",
    educationalLabel: "Yüz Lekeleri ve Matlık: Bilimsel Yaklaşımlar",
    intent:
      "Tek cihaz her leke türünü yönetmez. Önce tip, sonra koruma, sonra — uygunsa — işlem konuşulur.",
    what: [
      "Melazma, güneş lekesi ve inflamasyon sonrası leke aynı planı paylaşmaz.",
      "Yanlış işlem lekeyi koyulaştırabilir.",
      "Cam cilt vaadi yoktur.",
    ],
    choose: [
      "Leke tipi ayrılmadan lazer veya soyma öneren ortam süzülmelidir.",
      "Güneş koruması işlemden bağımsız temel başlıktır. Yalova sahil ve termal yaşamı birikimli maruziyet yaratabilir.",
    ],
    notFor: [
      "Taze bronzlaşma, gebelik veya aktif enfeksiyon planı erteleyebilir.",
      "Dermatolojik hastalık şüphesi ilgili uzmanlığa geciktirilmez.",
    ],
    faqs: [
      {
        question: "Leke görünümü herkeste aynı mı değişir?",
        answer: "Kaybolur iddiası uygun değildir. Tip ve koruma yönetimin parçasıdır.",
      },
      {
        question: "Lazer her lekede ilk seçenek midir?",
        answer: "Hayır. Yanlış cihaz lekeyi belirginleştirebilir.",
      },
      {
        question: "Yazın işlem yapılır mı?",
        answer: "Güneş yükü bazı adımları erteletebilir. Karar hekime aittir.",
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    seedTitles: ["Leke Tipi", "Sahil ve Termal Güneş", "Ölçülü Hedef"],
    beats: [
      "Bariyer bozulmuş ciltte agresif soyma tahammülsüzlük üretir.",
      "Koruma kremi işlemden bağımsızdır.",
      "Ev tipi cihaz kontrolsüz kullanılmamalıdır.",
      "Hormonal dönem planı değiştirebilir.",
      "Çınarcık sahil rutini maruziyeti artırabilir.",
      "Karşılaştırmalı işlem görseli yoktur.",
      "İlgili dermatoloji geciktirilmez.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-sac-dokulmesi-tedavisi-yapan-yerler",
    title: "Saç Dökülmesi Desteği: Süreç ve Sık Sorular",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    clinicPath: "/hizmetler/sac-dokulmesi-tedavisi",
    clinicAnchor: "Yalova saç dökülmesi destek yaklaşımları",
    keywords: [
      "saç dökülmesi desteği",
      "Yalova'da saç dökülmesi",
      "saç mezoterapisi Yalova",
    ],
    description:
      "Saç dökülmesi desteği nedir, neden araştırması neden önce gelir, mezoterapi ve PRP nerede durur? Bilgilendirme.",
    service: "saç dökülmesi desteği",
    educationalPath: "/yazilar/sac-dokulmesinde-mezoterapi-prp/",
    educationalLabel: "Saç Dökülmesinde Mezoterapi ve PRP",
    intent:
      "İşlem, demir, tiroit, ilaç ve genetik konuşulmadan ilk adım olamaz.",
    what: [
      "Mezoterapi ve PRP her dökülme türünde ilk seçenek değildir.",
      "Saç döngüsü haftalık mucize üretmez.",
      "Kadın ve erkek örüntüsü aynı şablonu paylaşmaz.",
    ],
    choose: [
      "Laboratuvar veya öykü istemeyen «hemen seans» dili süzülmelidir.",
      "Cerrahi adaylığı olan kişi ilgili uzmanlığı ertelememelidir.",
    ],
    notFor: [
      "Enfeksiyon ve kanama bozukluğu planı durdurabilir.",
      "Yeme veya ağır sistemik hastalık şüphesi tamamlayıcı işleme değil uygun değerlendirmeye gider.",
    ],
    faqs: [
      {
        question: "Yalova'da saç mezoterapisi yeterli midir?",
        answer: "Nedenler araştırılmadan yeterli olduğu söylenemez.",
      },
      {
        question: "PRP kaç seanstır?",
        answer: "Sabit paket yoktur. Yanıt ve tahammül izlenir.",
      },
      {
        question: "Kadın ve erkekte aynı plan mıdır?",
        answer: "Değildir. Örüntü ve hormon-ilaç bağlamı ayrılır.",
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    seedTitles: ["Önce Neden", "Döngü Yavaştır", "Yol ve Tetkik"],
    beats: [
      "Eksiklik yok sayılırsa işlem beklenen katkıyı sunmayabilir.",
      "Sıkı bağ ve rastgele vitamin yükü artırabilir.",
      "Erken «olmamış» hükmü yanıltır.",
      "Laboratuvar ayrı gün isteyebilir.",
      "Uzak ilçeden gelen bunu yol planına yazar.",
      "Cerrahi seçenek saklanmaz.",
      "Sonuç vaadi yoktur.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-mezoterapi-yapan-yerler",
    title: "Mezoterapi Nedir? Uygulama Öncesi Bilgiler",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    clinicPath: "/hizmetler/mezoterapi",
    clinicAnchor: "Yalova mezoterapi yaklaşımı hakkında bilgi",
    keywords: [
      "mezoterapi bilgilendirme",
      "Yalova'da mezoterapi",
      "mezoterapi Yalova",
    ],
    description:
      "Mezoterapi nedir, yüz ve saç uygulaması neden ayrılır, uygulama öncesinde içerik neden sorulur? Bilgilendirme.",
    service: "mezoterapi",
    educationalPath: "/yazilar/sac-dokulmesinde-mezoterapi-prp/",
    educationalLabel: "Saç Dökülmesinde Mezoterapi ve PRP",
    intent:
      "Mezoterapi tek bir «vitamin iğnesi» değildir. Bölge, içerik ve amaç ayrılmadan yer seçilemez.",
    what: [
      "Yüz, saç ve bölgesel anlatılar farklı uygunluk ve risk taşır.",
      "Karışım içeriği kişiye açıklanmalıdır. Anlaşılmayan onam geçerli sayılmaz.",
      "Kilo veya leke için sihirli çözüm diye sunulamaz.",
    ],
    choose: [
      "İçerik, derinlik ve seans gerekçesi sorulmayan ortamda işlem konuşulmamalıdır.",
      "Saç dökülmesinde neden araştırması olmadan mezoterapi ilk kapı olamaz.",
    ],
    notFor: [
      "Gebelik, emzirme, aktif enfeksiyon ve bazı alerjik öyküler planı durdurabilir.",
      "Kontrolsüz metabolik hastalıkta bölgesel anlatı ertelenebilir.",
    ],
    faqs: [
      {
        question: "Mezoterapi her bölgeye aynı şekilde mi uygulanır?",
        answer:
          "Hekimlik ortamında, içerik ve bölge netleştikten sonra konuşulur. Sıralama yoktur.",
      },
      {
        question: "Yüz ve saç mezoterapisi aynı mıdır?",
        answer: "Değildir. Amaç, içerik ve risk profili ayrılır.",
      },
      {
        question: "Zayıflama için yeterli midir?",
        answer:
          "Kilo yönetiminin ana yöntemi değildir. Enerji dengesi omurgadır.",
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    seedTitles: ["Bölgeyi Ayırmak", "İçerik ve Onam", "Beklenti ve Yol"],
    beats: [
      "Tek karışım her bölgeye uymaz.",
      "Alerji ve ilaç listesi paylaşılmadan plan kurulmaz.",
      "Şişlik ve kızarıklık olabilir; mucize dil yoktur.",
      "Saç yazısı neden süzgecini taşır; bu sayfa yer süzgecini taşır.",
      "Feribot günü birden fazla bölge dayatılmayabilir.",
      "Paket seans dili yoktur.",
      "İkinci görüş saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-lazer-yapan-yerler",
    title: "Lazer Uygulaması: Kimlere Uygun, Süreç ve SSS",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    clinicPath: "/hizmetler/lazer",
    clinicAnchor: "Yalova lazer uygulaması hakkında bilgi",
    keywords: [
      "lazer uygulaması bilgilendirme",
      "Yalova'da lazer",
      "lazer epilasyon Yalova",
    ],
    description:
      "Lazer uygulaması nedir, cilt tipi ve güneş neden sorulur, kimlerde ertelenir? Bilgilendirme ve SSS.",
    service: "lazer uygulaması",
    educationalPath: "/yazilar/yuz-lekeleri-matlik-bilimsel-yaklasimlar/",
    educationalLabel: "Yüz Lekeleri ve Matlık: Bilimsel Yaklaşımlar",
    intent:
      "Lazer tek cihaz, tek amaç değildir. Epilasyon, leke ve canlandırma anlatıları karıştırılmamalıdır.",
    what: [
      "Cilt tipi, bronzlaşma ve leke eğilimi cihaz seçimini değiştirir.",
      "Yanlış dalga boyu veya doz leke ve yanık riskini artırır.",
      "Ev tipi cihaz bu rehberin dışındadır.",
    ],
    choose: [
      "Cilt tipi ve güneş öyküsü alınmayan ortamda lazer konuşulmamalıdır.",
      "Göz koruması, cihaz bakımı ve uygulayıcı yetkisi sorulmalıdır.",
    ],
    notFor: [
      "Taze bronzlaşma, bazı ilaçlar ve aktif enfeksiyon planı erteleyebilir.",
      "Melazmada rastgele lazer lekeyi koyulaştırabilir.",
    ],
    faqs: [
      {
        question: "Lazer uygulaması her cilt tipinde aynı mıdır?",
        answer:
          "Güvenlik cihaz, cilt tipi ve uygulayıcıya bağlıdır. Yer adı tek başına yeterli değildir.",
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
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    seedTitles: ["Cilt Tipi", "Güneş ve İlaç", "Cihaz ve Yetki"],
    beats: [
      "Bronz ciltte acele seans yanık riskini büyütür.",
      "İlaç listesi ışığa duyarlılığı değiştirebilir.",
      "Koruyucu gözlük ve oda düzeni temeldir.",
      "Termal tatil sonrası plan kayabilir.",
      "İlçeden gelen kişi seans aralığını yola göre konuşur.",
      "Kalıcılık vaat edilmez.",
      "Dermatolojik hastalık geciktirilmez.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-ip-aski-yapan-yerler",
    title: "İp Askı Nedir? Uygulama Öncesi Bilinmesi Gerekenler",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    clinicPath: "/hizmetler/ip-aski",
    clinicAnchor: "Yalova ip askı yaklaşımı hakkında bilgi",
    keywords: [
      "ip askı bilgilendirme",
      "Yalova'da ip askı",
      "ip askı Yalova",
    ],
    description:
      "İp askı nedir, yüz anatomisi neden önce değerlendirilir, cerrahi seçenekle nasıl karıştırılmamalıdır? Bilgilendirme.",
    service: "ip askı",
    educationalPath: "/yazilar/sivi-yuz-germe-hacim-vermeden-sikilasma/",
    educationalLabel: "Sıvı Yüz Germe: Hacim Vermeden Sıkılaşma",
    intent:
      "İp askı, cerrahi yüz germenin eşdeğeri değildir ve öyle sunulamaz.",
    what: [
      "Doku kalitesi, sarkma derecesi ve yüz ağırlığı adaylığı belirler.",
      "Asimetri, palpe edilebilirlik ve enfeksiyon riski saklanmaz.",
      "Hacim eksiği ip ile çözülmez.",
    ],
    choose: [
      "Anatomi, malzeme ve olası düzeltme anlatılmayan ortamda işlem konuşulmamalıdır.",
      "Sosyal olay öncesi acele, şişlik ve oturma payını siler.",
    ],
    notFor: [
      "İnce veya ağır hasarlı doku, aktif enfeksiyon ve gerçekçi olmayan germe beklentisi planı durdurabilir.",
      "Belirgin sarkmada cerrahi seçenek saklanarak ip öne çıkarılmaz.",
    ],
    faqs: [
      {
        question: "İp askı ameliyatsız germe midir?",
        answer: "Cerrahi germenin yerine geçmez. Kıyas yanıltıcıdır.",
      },
      {
        question: "Yalova'da kalıcı mıdır?",
        answer: "Kalıcılık vaat edilmez. Doku ve yaşam biçimi süreci etkiler.",
      },
      {
        question: "Aynı gün işe dönülür mü?",
        answer: "Kişiye göre değişir. Şişlik ve hassasiyet payı bırakılır.",
      },
    ],
    sources: [commonSources.aadAging, commonSources.ttbEstetik, commonSources.ttbEtik],
    seedTitles: ["Doku ve Ağırlık", "Cerrahi Kıyas", "İzlem Payı"],
    beats: [
      "Yüz ağırlığı ve asimetri yok sayılırsa sonuç hayal kırıklığı üretir.",
      "Enfeksiyon ve görünürlük riski işlem günü anlatılır.",
      "Dolgu veya botulinum toksini uygulaması ihtiyacı gizlenmez.",
      "Tören takvimi acele ettirmez.",
      "Feribot dönüşü yüzüstü uyku ve eğilmeyi etkileyebilir.",
      "Malzeme adı reklam değildir.",
      "Red etik görevidir.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-fibromiyalji-tedavisi-yapan-yerler",
    title: "Fibromiyalji Desteği: Bilgilendirme ve SSS",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/fibromiyalji",
    clinicAnchor: "Yalova fibromiyalji bütüncül destek yaklaşımı",
    keywords: [
      "fibromiyalji desteği",
      "Yalova'da fibromiyalji",
      "fibromiyalji Yalova",
    ],
    description:
      "Fibromiyalji desteği nedir, ayırıcı değerlendirme neden önce gelir, tamamlayıcı katman nerede durur? Bilgilendirme.",
    service: "fibromiyalji desteği",
    educationalPath: "/yazilar/fibromiyalji-ile-yasam/",
    educationalLabel: "Fibromiyalji ile Yaşam: Bütüncül Yaklaşım",
    intent:
      "Tek kapı «tedavi merkezi» dayatması yoktur. Önce örüntü ve diğer nedenlerin süzülmesi gelir.",
    what: [
      "Tek kan testi fibromiyaljiyi kanıtlamaz.",
      "Uyku, hareket ve tahammül izlenir; iyileşme vaadi kurulmaz.",
      "GETAT katmanı zorunlu omurga değildir.",
    ],
    choose: [
      "Kırmızı bayrak — ateş, kilo kaybı, eklem şişliği, nöroloji — stresse yorulup bekletilmez.",
      "Romatoloji veya ilgili branş izlemi varsa tamamlayıcı yöntem onu iptal etmez.",
    ],
    notFor: [
      "İlerleyici nöroloji veya inflamatuvar tablo şüphesi bütüncül randevuya bırakılmaz.",
      "İlaç kesme vaadi veren yer süzülmelidir.",
    ],
    faqs: [
      {
        question: "Fibromiyalji desteği nerede konuşulur?",
        answer:
          "Tanı ve izlem ilgili hekimlik alanındadır. Bütüncül ortam destek katmanı olabilir.",
      },
      {
        question: "Hacamat veya akupunktur zorunlu mudur?",
        answer: "Zorunlu değildir. Uygunluk ayrı süzgeçtir.",
      },
      {
        question: "Aynı gün işlem olur mu?",
        answer:
          "Uzun öykü ve işlem yorgunluğu artırabilir. Plan sığmalıdır.",
      },
    ],
    sources: [
      commonSources.niceFibromyalgia,
      commonSources.ttbEtik,
      commonSources.saglikBakanligiTanitim,
    ],
    seedTitles: ["Ayırıcı Sabır", "Günlük Ritim", "Destek Sınırı"],
    beats: [
      "Benzer tablo yapan hastalıklar evde ayrılmaz.",
      "Enerji planı her gün aynı yoğunluğu dayatmaz.",
      "Fizik tedavi varsa ikame edilmez.",
      "Termal konfor tedavi iddiası taşımaz.",
      "Çınarcık'tan gelen kişide aynı gün yük artabilir.",
      "Paket vaadi yoktur.",
      "Kamu izlemi saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-kilo-verme-destegi-alan-yerler",
    title: "Kilo Verme Desteği Nedir? Süreç ve Bilgilendirme",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/kilo-verme-destegi",
    clinicAnchor: "Yalova kilo yönetimi desteği hakkında bilgi",
    keywords: [
      "kilo verme desteği",
      "Yalova'da kilo yönetimi",
      "kilo verme Yalova",
    ],
    description:
      "Kilo verme desteği nedir, enerji dengesi ve ilaç güvenliği neden önce gelir? Bilgilendirme, sonuç sözü yoktur.",
    service: "kilo yönetimi desteği",
    educationalPath: "/yazilar/kilo-yonetiminde-ozon-hacamat-destegi/",
    educationalLabel: "Kilo Yönetiminde Ozon ve Hacamat Desteği",
    intent:
      "Ozon veya hacamat kilo desteğinin ana yöntemi değildir. Tartı sözü verilmez.",
    what: [
      "Omurga; uyku, beslenme, kas koruyan hareket ve varsa endokrin-ilaç süzgecidir.",
      "Toksin ve yağ eritme sloganı tıbbi anlatı değildir.",
      "Yeme bozukluğu şüphesi işleme değil uygun değerlendirmeye gider.",
    ],
    choose: [
      "İlaç kesme veya «haftada belirli kilo» sözü veren anlatı süzülmelidir.",
      "Diyabet veya tansiyon ilacı olan kişide plan ilgili hekimle koordine edilir.",
    ],
    notFor: [
      "Kontrolsüz metabolik tablo ve gebelik eşiği yükseltir.",
      "Hızlı sonuç dayatması güvenlikle çelişir.",
    ],
    faqs: [
      {
        question: "Hacamat kilo desteğinin ana yöntemi midir?",
        answer:
          "Hacamat kilo yönetiminin ana yöntemi değildir. Slogan tıbbi anlatı değildir.",
      },
      {
        question: "Ozon uygulaması kilo desteğinin yerine geçer mi?",
        answer: "Sistemik iddia kurulmaz. Önce neden ve enerji dengesi konuşulur.",
      },
      {
        question: "Paket seans var mıdır?",
        answer: "Paket ve tartı sözü bu yazıda yoktur.",
      },
    ],
    sources: [
      commonSources.whoObesity,
      commonSources.ttbEtik,
      commonSources.saglikBakanligiTanitim,
    ],
    seedTitles: ["Enerji Omurgası", "Slogan Süzgeci", "İlaç Koordinasyonu"],
    beats: [
      "Tartı tek izlem aracı olmayabilir.",
      "Hacamat ve ozon zorunlu adım değildir.",
      "İlaç onaysız kesilmez.",
      "Günübirlik yoğun uygulama ve uzun dönüş önerilmeyebilir.",
      "Termal terleme kilo yönetimi değildir.",
      "Yeme bozukluğu yönlendirilir.",
      "Sonuç vaadi yoktur.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-kronik-yorgunluk-destegi-alan-yerler",
    title: "Kronik Yorgunluk Desteği: Süreç ve SSS",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/kronik-yorgunluk-sendromu",
    clinicAnchor: "Yalova kronik yorgunluk yönetimi yaklaşımı",
    keywords: [
      "kronik yorgunluk desteği",
      "Yalova'da kronik yorgunluk",
      "kronik yorgunluk Yalova",
    ],
    description:
      "Kronik yorgunluk desteği nedir, ayırıcı değerlendirme ve acil ayrımı neden önce gelir? Bilgilendirme ve SSS.",
    service: "kronik yorgunluk desteği",
    educationalPath: "/yazilar/kronik-yorgunluk-nedenleri-yonetimi/",
    educationalLabel: "Kronik Yorgunluk Sendromu: Nedenleri ve Yönetimi",
    intent:
      "İsim yapıştırmak tetkikin yerini tutmaz. Akupunktur ilk seçenek olamaz.",
    what: [
      "Anemi, tiroit, uyku apnesi, duygu durum, enfeksiyon sonrası süreç ve ilaç etkisi ayrılır.",
      "Ani nefes darlığı, göğüs ağrısı veya bayılma acile aittir.",
      "Seans sayısı baştan kilitlenmez.",
    ],
    choose: [
      "Öykü ve tetkik istemeden «yorgunluk paketi» sunan yer süzülmelidir.",
      "İş-bakım-yol yükü Yalova-İstanbul hattında uzuyorsa plan gerçek güne sığmalıdır.",
    ],
    notFor: [
      "İlerleyici güçsüzlük ve bilinç değişikliği randevulu kapıya bırakılmaz.",
      "İlaç kesme vaadi uygun değildir.",
    ],
    faqs: [
      {
        question: "Yalova'da kronik yorgunluk nereye başvurulur?",
        answer:
          "Önce olası tıbbi nedenler ilgili hekimlikte süzülür. Destek katmanı sonradır.",
      },
      {
        question: "Akupunktur yeterli midir?",
        answer: "İlk seçenek değildir. Kanıt ve adaylık ayrıdır.",
      },
      {
        question: "Aynı gün tetkik ve işlem olur mu?",
        answer: "Her zaman uygun olmayabilir. Sıra güvenliktedir.",
      },
    ],
    sources: [
      commonSources.nihAcupuncture,
      commonSources.ttbEtik,
      commonSources.saglikBakanligiTanitim,
    ],
    seedTitles: ["İsmi Yapıştırmamak", "Acil Ayrımı", "Sığan Plan"],
    beats: [
      "Kestirme ve kafein bazı kişilerde yükü artırır.",
      "Laboratuvar ertelenerek yöntem seçilmez.",
      "Göğüs ve nefes acile aittir.",
      "Feribot günü uzun öyküyü bozabilir.",
      "İşlev izlenir, mucize dil yoktur.",
      "İlaç omurgası bozulmaz.",
      "İkinci görüş saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-bel-fitigi-destegi-alan-yerler",
    title: "Bel Fıtığı Desteği: Kimlere Uygulanır ve SSS",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/bel-fitiklari-omurga-sagligi",
    clinicAnchor: "Yalova bel ve omurga sağlığı destek yaklaşımı",
    keywords: [
      "bel fıtığı desteği",
      "Yalova'da bel fıtığı",
      "bel fıtığı Yalova",
    ],
    description:
      "Bel fıtığı desteği nedir, kırmızı bayrak ve görüntüleme neden önce gelir? Bilgilendirme ve SSS.",
    service: "bel ve omurga desteği",
    educationalPath: "/yazilar/bel-fitiklarinda-tamamlayici-tip/",
    educationalLabel: "Bel Fıtıklarında Tamamlayıcı Tıp Yaklaşımları",
    intent:
      "Kuvvet kaybı, idrar kaçırma veya eyer uyuşması tamamlayıcı tıp değil acil uzmanlık konusudur.",
    what: [
      "Her bel ağrısı fıtık değildir.",
      "Aynı MR farklı yakınma üretebilir.",
      "Hacamat veya akupunktur fizik tedavi ve cerrahi seçeneğin yerine geçmez.",
    ],
    choose: [
      "Kırmızı bayrak sormayan «bel paketi» süzülmelidir.",
      "Uzun oturuş — feribot, ofis — randevu ve dönüş planını etkiler.",
    ],
    notFor: [
      "İlerleyici nöroloji randevulu GETAT kapısına bırakılmaz.",
      "Ameliyatsız sonuç sözü uygun değildir.",
    ],
    faqs: [
      {
        question: "Yalova'da bel fıtığı nereye gidilir?",
        answer:
          "Kırmızı bayrakta acil ve ilgili uzmanlık. Destek katmanı ayrı süzgeçtir.",
      },
      {
        question: "Hacamat bel fıtığı desteğinin yerine geçer mi?",
        answer: "Çeker iddiası yoktur. Destek diye anılması zorunluluk değildir.",
      },
      {
        question: "MR yeterli midir?",
        answer: "Tek kesit karar vermez. Yakınma ve muayene birlikte okunur.",
      },
    ],
    sources: [
      commonSources.ttbEtik,
      commonSources.saglikBakanligiGetat,
      commonSources.saglikBakanligiTanitim,
    ],
    seedTitles: ["Kırmızı Bayrak", "Görüntü ve Yakınma", "Yol ve Oturma"],
    beats: [
      "Kalça ve kas kaynaklı ağrı ayrı süzgeç ister.",
      "Enjeksiyon veya cerrahi saklanmaz.",
      "Ağrı dalgalanması tek başarı kanıtı değildir.",
      "Feribot oturuşu planı bozabilir.",
      "Termal su konfordur, fıtık tedavisi değildir.",
      "Paket yoktur.",
      "112 saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-diyabet-destegi-alan-yerler",
    title: "Diyabet Yönetimi Desteği: Bilgilendirme ve SSS",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/diyabet-yonetimi-destegi",
    clinicAnchor: "Yalova diyabet yönetimi desteği hakkında bilgi",
    keywords: [
      "diyabet yönetimi desteği",
      "Yalova'da diyabet yönetimi",
      "diyabet Yalova",
    ],
    description:
      "Diyabet yönetimi desteği nedir, ilaç ve ölçüm neden omurgada kalır? Bilgilendirme ve SSS.",
    service: "diyabet yönetimi desteği",
    educationalPath: "/yazilar/diyabet-hipertansiyon-butuncul-destek/",
    educationalLabel: "Diyabet ve Hipertansiyonda Bütüncül Destek",
    intent:
      "İnsülin veya oral ilaç «doğalla değiştirilir» denmez. Destek, endokrin izleminin rakibi değildir.",
    what: [
      "Uyku, tuz, hareket ve ölçüm günlüğü konuşulabilir.",
      "Ozon veya hacamat metabolik kontrolün ana yöntemi değildir.",
      "Hipoglisemi belirtileri işlem günü ayrıca konuşulur.",
    ],
    choose: [
      "İlaç kesme vaadi veren yer elenir.",
      "Açlık ve uzun yol aynı güne yığılırsa risk artar.",
    ],
    notFor: [
      "Kontrolsüz tablo, ağır böbrek veya gebelik eşiği yükseltir.",
      "Acil hipoglisemi veya bilinç değişikliği 112'ye aittir.",
    ],
    faqs: [
      {
        question: "Yalova'da diyabet için GETAT yeterli midir?",
        answer: "Değildir. İlaç ve ilgili hekim omurgadır.",
      },
      {
        question: "Hacamat kan şekeri takibinin yerine geçer mi?",
        answer: "Böyle bir vaat yoktur. Ölçüm ve ilaç saklanır.",
      },
      {
        question: "Aile hekimi devre dışı mı kalır?",
        answer: "Hayır. Kronik izlem omurgası saklıdır.",
      },
    ],
    sources: [
      commonSources.cdcDiabetes,
      commonSources.ttbEtik,
      commonSources.saglikBakanligiTanitim,
    ],
    seedTitles: ["İlaç Omurgası", "Ölçüm Günlüğü", "Yol ve Açlık"],
    beats: [
      "Ezbere «iyi gidiyorum» ölçümün yerini tutmaz.",
      "Bitkisel ürün de ilaçtır gibi paylaşılır.",
      "Ozon otomatik eklenmez.",
      "Feribot ve öğün saati planlanır.",
      "Endokrin randevusu ertelenmez.",
      "Paket vaadi yoktur.",
      "Acil kapısı saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-hipertansiyon-destegi-alan-yerler",
    title: "Hipertansiyon Desteği: Süreç ve Bilgilendirme",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/hipertansiyon-destegi",
    clinicAnchor: "Yalova hipertansiyon desteği hakkında bilgi",
    keywords: [
      "hipertansiyon desteği",
      "Yalova'da tansiyon",
      "hipertansiyon Yalova",
    ],
    description:
      "Hipertansiyon desteği nedir, ilaç güvenliği ve yaşam biçimi neden önce gelir? Bilgilendirme.",
    service: "hipertansiyon desteği",
    educationalPath: "/yazilar/diyabet-hipertansiyon-butuncul-destek/",
    educationalLabel: "Diyabet ve Hipertansiyonda Bütüncül Destek",
    intent:
      "Tansiyon ilacı hekim onayı olmadan bırakılmaz. Destek risk etkenlerini konuşur, ilacı ikame etmez.",
    what: [
      "Tuz, uyku, hareket ve ölçüm tekniği konuşulabilir.",
      "Ani baş ağrısı, göğüs, nefes veya bilinç değişikliği aciledir.",
      "Termal sıcaklık hekime danışılmadan artırılmamalıdır.",
    ],
    choose: [
      "İlacı kesseniz de olur diyen yer elenir.",
      "Ölçüm aleti tekniği ve ev kaydı yoksa plan zayıf kalır.",
    ],
    notFor: [
      "Kontrolsüz kriz tablosu randevulu kapıya bırakılmaz.",
      "Gebelik hipertansiyonu ilgili uzmanlığa aittir.",
    ],
    faqs: [
      {
        question: "Yalova'da tansiyon için hacamat olur mu?",
        answer:
          "Uygunluk ayrıdır ve zorunlu değildir. İlaç omurgası bozulmaz.",
      },
      {
        question: "Termal su tansiyon takibinin yerine geçer mi?",
        answer: "Konfor iddiası tedavi değildir. Eşik kişiye göre yükselir.",
      },
      {
        question: "İlaç doğal yöntemle kesilir mi?",
        answer: "Kesilmez. Onaysız değişiklik uygun değildir.",
      },
    ],
    sources: [
      commonSources.cdcDiabetes,
      commonSources.ttbEtik,
      commonSources.kulturTermal,
    ],
    seedTitles: ["Ölçüm Tekniği", "Sıcak ve Yol", "İlaç Saklanır"],
    beats: [
      "Tek yüksek değer kriz değildir; kriz de evde bekletilmez.",
      "Hacamat kanama ve ilaç süzgeci ister.",
      "Feribot stresi ölçümü etkileyebilir.",
      "Kardiyoloji izlemi saklıdır.",
      "Tuz sohbeti reçete değildir.",
      "Paket yoktur.",
      "112 saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-varis-destegi-alan-yerler",
    title: "Varis Desteği: Kimlere Uygulanır, Süreç ve SSS",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/varis-tedavisi-destegi",
    clinicAnchor: "Yalova varis desteği hakkında bilgi",
    keywords: [
      "varis desteği",
      "Yalova'da varis",
      "varis Yalova",
    ],
    description:
      "Varis desteği nedir, dolaşım değerlendirmesi neden önce gelir, sülük nerede durur? Bilgilendirme ve SSS.",
    service: "varis desteği",
    educationalPath: "/yazilar/varis-hemoroid-suluk-tedavisinin-yeri/",
    educationalLabel: "Varis ve Hemoroid: Sülük Tedavisinin Yeri",
    intent:
      "Tek taraflı ani şişlik, kızarıklık veya nefes darlığı sülük bekletmez; acil değerlendirme ister.",
    what: [
      "Dolaşım muayenesi ve gerektiğinde ilgili uzmanlık önce gelir.",
      "Tıbbi sülük her variste uygun değildir.",
      "Cerrahi veya girişimsel seçenek saklanmaz.",
    ],
    choose: [
      "Kırmızı bayrak sormadan sülük öneren yer elenir.",
      "Uzun yol ve sıcak termal program dolaşımı zorlayabilir.",
    ],
    notFor: [
      "Anemi, kanama, enfeksiyon ve bazı ilaçlar sülüğü durdurur.",
      "Evde sülük önerilmez.",
    ],
    faqs: [
      {
        question: "Sülük uygulaması varis takibinin yerine geçer mi?",
        answer: "Yerine geçtiği söylenmez. Uygunluk hekime aittir.",
      },
      {
        question: "Hangi hekime gidilir?",
        answer:
          "Dolaşım ve ilgili uzmanlık önce. Destek katmanı sonradır.",
      },
      {
        question: "Aynı gün işlem olur mu?",
        answer: "Yol ve şişlik payı bırakılmadan dayatılmaz.",
      },
    ],
    sources: [
      commonSources.saglikBakanligiGetat,
      commonSources.ttbEtik,
      commonSources.whoTraditional,
    ],
    seedTitles: ["Dolaşım Önce", "Sülük Sınırı", "Yol ve Sıcak"],
    beats: [
      "Nefes darlığı aciledir.",
      "Hijyen ve kaynak güvenliği evden ayrılır.",
      "Kompresyon veya girişim saklanmaz.",
      "Feribot oturuşu planı etkiler.",
      "Termal sıcaklık hekime danışılır.",
      "Paket vaadi yoktur.",
      "İkinci görüş saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-hemoroid-destegi-alan-yerler",
    title: "Hemoroid Desteği Nedir? Öncesi Bilinmesi Gerekenler",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    clinicPath: "/hizmetler/hemoroid-tedavisi-destegi",
    clinicAnchor: "Yalova hemoroid desteği hakkında bilgi",
    keywords: [
      "hemoroid desteği",
      "Yalova'da hemoroid",
      "hemoroid Yalova",
    ],
    description:
      "Hemoroid desteği nedir, muayene ve kanama uyarısı neden önce gelir? Bilgilendirme.",
    service: "hemoroid desteği",
    educationalPath: "/yazilar/varis-hemoroid-suluk-tedavisinin-yeri/",
    educationalLabel: "Varis ve Hemoroid: Sülük Tedavisinin Yeri",
    intent:
      "Kanama, kansızlık ve bağırsak alışkanlığı değişimi ilgili hekimlik alanına aittir.",
    what: [
      "Sülük her hemoroid için uygun değildir.",
      "Cerrahi veya girişimsel seçenek saklanarak «doğal yöntem yeter» denmez.",
      "Ev uygulaması önerilmez.",
    ],
    choose: [
      "Muayene etmeden işlem öneren yer süzülmelidir.",
      "Anemi ve kanama öyküsü paylaşılmadan plan kurulmaz.",
    ],
    notFor: [
      "Bol kanama, baş dönmesi veya siyah gaita bekletilmez.",
      "Gebelik özel değerlendirme ister.",
    ],
    faqs: [
      {
        question: "Sülük uygulaması hemoroid desteğinin yerine geçer mi?",
        answer:
          "Yerine geçtiği söylenmez. Uygunluk ve yönlendirme hekime aittir.",
      },
      {
        question: "Hangi bölüme gidilir?",
        answer:
          "İlgili cerrahi veya gastroenterolojik değerlendirme geciktirilmez.",
      },
      {
        question: "Aynı gün sülük olur mu?",
        answer: "Muayene ve dışlama olmadan olmaz.",
      },
    ],
    sources: [
      commonSources.saglikBakanligiGetat,
      commonSources.ttbEtik,
      commonSources.saglikBakanligiTanitim,
    ],
    seedTitles: ["Kanama Uyarısı", "Yönlendirme", "Hijyen"],
    beats: [
      "Alışkanlık değişimi kanser tarama kapısını kapatmaz.",
      "Sülük kaynak ve atık hekimlik ortamına aittir.",
      "Ağrı dalgalanması tek kanıt değildir.",
      "Uzun oturuş ve yol planı etkiler.",
      "İlaç listesi kanamayı değiştirir.",
      "Paket yoktur.",
      "Acil saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-suluk-tedavisi-yapan-yerler",
    title: "Tıbbi Sülük Uygulaması: Süreç ve Bilgilendirme",
    pillarSlug: "getat",
    category: "getat",
    clinicPath: "/hizmetler/suluk-tedavisi",
    clinicAnchor: "Yalova tıbbi sülük uygulaması hakkında bilgi",
    keywords: [
      "tıbbi sülük uygulaması",
      "Yalova'da sülük",
      "sülük tedavisi Yalova",
    ],
    description:
      "Tıbbi sülük uygulaması nedir, kaynak güvenliği ve yetki neden sorulur? Bilgilendirme, ev uygulaması yoktur.",
    service: "tıbbi sülük",
    educationalPath: "/yazilar/suluk-tedavisi-modern-yorumu/",
    educationalLabel: "Sülük Tedavisi: Modern Yorumu",
    intent:
      "Modern yorum romantize edilmiş iyileşme anlatısı değil; kaynak, saklama, tek hasta ve atık yönetiminin yorumudur.",
    what: [
      "Tarihsel iz, her dolaşım şikâyetinde ilk tercih demek değildir.",
      "Enfeksiyon ve uzamış kanama yok sayılamaz.",
      "Evde sülük tarifi yoktur.",
    ],
    choose: [
      "Kaynak ve hijyen sorulmayan yer elenir.",
      "Varis veya hemoroidde kırmızı bayrak acile aittir.",
    ],
    notFor: [
      "Anemi, kanama, enfeksiyon, gebelik ve bağışıklık baskılanması planı durdurabilir.",
      "Belirsiz başka kent dizisi üzerine ekleme yapılmayabilir.",
    ],
    faqs: [
      {
        question: "Tıbbi sülük uygulaması evde yapılır mı?",
        answer:
          "Yetkili hekimlik ortamında. Ev ve yetkisiz ortam önerilmez.",
      },
      {
        question: "Her varise sülük uygulanır mı?",
        answer: "Hayır. Uygunluk ve acil ayrımı önce gelir.",
      },
      {
        question: "Kaynak önemli midir?",
        answer: "Evet. Modern yorumun omurgası kaynaktır.",
      },
    ],
    sources: [
      commonSources.saglikBakanligiGetat,
      commonSources.ttbEtik,
      commonSources.whoTraditional,
    ],
    seedTitles: ["Kaynak", "Kanama ve Enfeksiyon", "Ev Dışı"],
    beats: [
      "Tek hasta ve atık yönetimi evden ayrılır.",
      "Cerrahi bağlam saklanarak iyileşme vaadi satılmaz.",
      "Erken uyarı işlem günü anlatılır.",
      "Yol ve sıcak program dolaşımı etkiler.",
      "Hemoroid kesişimi ilgili yazıdadır.",
      "Paket yoktur.",
      "112 saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-akupunktur-yapan-yerler",
    title: "Akupunktur Nedir? Uygulama Öncesi Bilinmesi Gerekenler",
    pillarSlug: "getat",
    category: "getat",
    clinicPath: "/hizmetler/akupunktur",
    clinicAnchor: "Yalova akupunktur yaklaşımı hakkında bilgi",
    keywords: [
      "akupunktur bilgilendirme",
      "Yalova'da akupunktur",
      "akupunktur Yalova",
    ],
    description:
      "Akupunktur nedir, iğne güvenliği ve ilaç ilişkisi neden sorulur? Uygulama öncesi bilgilendirme.",
    service: "akupunktur",
    educationalPath: "/yazilar/akupunktur-hangi-durumlarda-tercih-edilir/",
    educationalLabel: "Akupunktur Hangi Durumlarda Tercih Edilir?",
    intent:
      "Kanıt tanıya göre değişir. On seans paket dili yoktur.",
    what: [
      "Bazı ağrı ve bulantı başlıklarında literatür daha yoğundur; başka belirtilerde seyrektir.",
      "İğne fobisi, kanama bozukluğu ve enfeksiyon planı değiştirir.",
      "Nokta haritası evde uygulanmak üzere verilmez.",
    ],
    choose: [
      "Sterilite ve hekim yetkisi sorulmalıdır.",
      "İlacı keseriz vaadi elenir.",
    ],
    notFor: [
      "Gebelik özel değerlendirme ister; genel evet-hayır kurulmaz.",
      "İlerleyici nöroloji veya acil tablo randevuya bırakılmaz.",
    ],
    faqs: [
      {
        question: "Yalova'da akupunktur kim yapar?",
        answer:
          "Yetkili hekimlik çerçevesinde konuşulur. Sıralı isim listesi yoktur.",
      },
      {
        question: "Kaç seans gerekir?",
        answer: "Sabit paket yoktur. Yanıt ve işlev izlenir.",
      },
      {
        question: "İlaç yerine geçer mi?",
        answer: "Geçmez. Kesişim ilgili hekimle konuşulur.",
      },
    ],
    sources: [
      commonSources.nihAcupuncture,
      commonSources.saglikBakanligiGetat,
      commonSources.ttbEtik,
    ],
    seedTitles: ["Tanıya Göre Kanıt", "Sterilite", "İlaçla Yan Yana"],
    beats: [
      "Kanıtın varlığı o kişinin aday olduğu anlamına gelmez.",
      "Anatomi ve sterilite temeldir.",
      "Fibromiyalji veya yorgunlukta ilk seçenek olmayabilir.",
      "Feribot günü uzun seans yorabilir.",
      "On seans dayatması yoktur.",
      "Nokta haritası ev içindir diye verilmez.",
      "İkinci görüş saklıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
  {
    slug: "yalovada-ozon-tedavisi-yapan-yerler",
    title: "Ozon Uygulaması: Kimlere Uygulanır, Süreç ve SSS",
    pillarSlug: "getat",
    category: "getat",
    clinicPath: "/hizmetler/ozon-tedavisi",
    clinicAnchor: "Yalova ozon uygulaması hakkında bilgi",
    keywords: [
      "ozon uygulaması bilgilendirme",
      "Yalova'da ozon",
      "ozon tedavisi Yalova",
    ],
    description:
      "Ozon uygulaması nedir, uygulama yolları neden karıştırılmaz, kimlerde ertelenir? Bilgilendirme ve SSS.",
    service: "ozon uygulaması",
    educationalPath: "/yazilar/ozon-tedavisinin-kullanim-alanlari/",
    educationalLabel: "Ozon Tedavisinin Kullanım Alanları",
    intent:
      "Farklı yollar farklı risk taşır. Ev tipi ozon anlatıları önerilmez.",
    what: [
      "Sistemik iddia ile yerel destek karıştırılmamalıdır.",
      "Belirli enzim eksikliği, kontrolsüz tiroit, gebelik ve ağır anemi planı durdurabilir.",
      "Hacamatla otomatik kombinasyon yoktur.",
    ],
    choose: [
      "Cihaz bakımı ve uygulayıcı yetkisi sorulmalıdır.",
      "Kilo veya yorgunluk tek başına gerekçe olmayabilir.",
    ],
    notFor: [
      "Nefes, göğüs veya alerji benzeri bulgu beklenmez; iletişim kurulur.",
      "Ev cihazı bu rehberin dışındadır.",
    ],
    faqs: [
      {
        question: "Ozon uygulaması ev tipi cihazla yapılır mı?",
        answer:
          "Yetkili hekimlik ve uygun cihazda. Ev tipi anlatı önerilmez.",
      },
      {
        question: "Ozon uygulaması kilo desteğinin yerine geçer mi?",
        answer: "Ana yöntem değildir. Önce neden konuşulur.",
      },
      {
        question: "Hacamat ile aynı gün olur mu?",
        answer: "Otomatik birleştirme yoktur. Yük hekime kalır.",
      },
    ],
    sources: [
      commonSources.saglikBakanligiGetat,
      commonSources.ttbEtik,
      commonSources.whoTraditional,
    ],
    seedTitles: ["Yolları Ayırmak", "Cihaz ve Yetki", "Ev Dışı"],
    beats: [
      "Reçete bu yazıda yoktur; soru listesi vardır.",
      "Enzim ve tiroit süzgeci atlanmaz.",
      "Kilo sloganı elenir.",
      "Feribot günü sistemik yük dayatılmayabilir.",
      "Nefes bulgusunda beklenmez.",
      "Paket yoktur.",
      "Onam anlaşılır olmalıdır.",
      "Bu içerik Uzm. Dr. Yaşar Murat Çokay tarafından hazırlanmıştır.",
    ],
  },
];

/** Yayınlanmaz. Eski sluglar `legacy-redirects` ile 301 olur. */
export const clusters = specs.map(localCluster);

export const localPlaceSeeds: LocalPlaceSeed[] = specs.map((spec) => ({
  slug: spec.slug,
  kind: "cluster",
  titles: spec.seedTitles,
  beats: spec.beats,
}));

export const localPlaceClinicLinks = Object.fromEntries(
  specs.map((spec) => [
    spec.slug,
    {
      url: `https://www.uzmdrmuratcokay.com.tr${spec.clinicPath}`,
      anchor: spec.clinicAnchor,
    },
  ]),
) as Record<string, { url: string; anchor: string }>;

const movedSlug: Record<string, string> = {
  "yalovada-dolgu-yapan-yerler": "dogal-gorunumlu-dolgu-uygulamalari",
  "yalovada-sivi-yuz-germe-yapan-yerler": "sivi-yuz-germe-hacim-vermeden-sikilasma",
  "yalovada-leke-tedavisi-yapan-yerler": "yuz-lekeleri-matlik-bilimsel-yaklasimlar",
  "yalovada-sac-dokulmesi-tedavisi-yapan-yerler": "sac-dokulmesinde-mezoterapi-prp",
  "yalovada-mezoterapi-yapan-yerler": "sac-dokulmesinde-mezoterapi-prp",
  "yalovada-lazer-yapan-yerler": "lazer-uygulamasi-oncesi-bilgiler",
  "yalovada-ip-aski-yapan-yerler": "ip-aski-uygulamasi-oncesi-bilgiler",
  "yalovada-fibromiyalji-tedavisi-yapan-yerler": "fibromiyalji-ile-yasam",
  "yalovada-kilo-verme-destegi-alan-yerler": "kilo-yonetiminde-ozon-hacamat-destegi",
  "yalovada-kronik-yorgunluk-destegi-alan-yerler": "kronik-yorgunluk-nedenleri-yonetimi",
  "yalovada-bel-fitigi-destegi-alan-yerler": "bel-fitiklarinda-tamamlayici-tip",
  "yalovada-diyabet-destegi-alan-yerler": "diyabet-hipertansiyon-butuncul-destek",
  "yalovada-hipertansiyon-destegi-alan-yerler": "diyabet-hipertansiyon-butuncul-destek",
  "yalovada-varis-destegi-alan-yerler": "varis-hemoroid-suluk-tedavisinin-yeri",
  "yalovada-hemoroid-destegi-alan-yerler": "varis-hemoroid-suluk-tedavisinin-yeri",
  "yalovada-suluk-tedavisi-yapan-yerler": "suluk-tedavisi-modern-yorumu",
  "yalovada-akupunktur-yapan-yerler": "akupunktur-hangi-durumlarda-tercih-edilir",
  "yalovada-ozon-tedavisi-yapan-yerler": "ozon-tedavisinin-kullanim-alanlari",
};

export const localPlaceKeywordRules = specs.flatMap((spec) => {
  const slug = movedSlug[spec.slug] ?? spec.slug;
  return [
    { term: spec.keywords[0], url: `/yazilar/${slug}/` },
    { term: spec.keywords[1], url: `/yazilar/${slug}/` },
  ];
});
