import type { ClusterContent, ExternalSource } from "./types";

const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";

const kaynak = {
  ha: {
    title: "Hyaluronic acid: A key molecule in skin aging",
    publisher: "Dermato-Endocrinology / PMID 23467280",
    url: "https://pubmed.ncbi.nlm.nih.gov/23467280/",
  },
  fda: {
    title: "Dermal Fillers (Soft Tissue Fillers)",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers",
  },
  melasma: {
    title: "Interventions for melasma",
    publisher: "Cochrane / DOI 10.1002/14651858.CD003583.pub2",
    url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003583.pub2/full",
  },
  aad: {
    title: "Melasma: diagnosis and treatment",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
  },
} satisfies Record<string, ExternalSource>;

function sayfa(
  input: Omit<ClusterContent, "pillarSlug" | "category" | "lastUpdated">,
): ClusterContent {
  return { ...input, pillarSlug: "medikal-estetik", category: "estetik", lastUpdated: "2026-12-04" };
}

export const clusters: ClusterContent[] = [
  sayfa({
    slug: "sivi-yuz-germe-kimlere-uygulanmaz",
    metaTitle: "Sıvı Yüz Germe Kimlere Uygulanmaz?",
    title: "Sıvı Yüz Germe Kimlere Uygulanmaz?",
    description:
      "Sıvı yüz germe cerrahi germe değildir. Enfeksiyon, alerji ve cerrahi deri fazlasında uygulanmaz. Hacim vaadi yoktur.",
    keywords: ["sıvı yüz germe kimlere uygulanmaz", "sıvı yüz germe sonrası", "sıvı yüz germe yan etkileri"],
    introduction: [
      "Sıvı yüz germe, derinin kesilip gerildiği cerrahi işlemin adı değildir. Çoğu planda dolgu maddeleriyle seçilmiş destek veya cilt kalitesi konuşulur. Hacim eksikliği varken yalnızca sıkılaşma istemek yanlış araç olabilir.",
      "Kimlere uygulanmayacağı, dolgunun dışlama kapılarıyla örtüşür. Fark, beklentinin cerrahi sonuçla karıştırılmasıdır. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz",
      howPerformed: "Yüz analizi sonrasında uygun bulunan maddeler hekim tarafından planlanır. Cerrahi kesi bu işlemin tanımı değildir.",
      preparation: "Cerrahi beklenti, eski dolgu, enfeksiyon ve alerji işlemden önce ayrılır.",
      contraindication: "Aktif enfeksiyon, ağır alerji, gebelik ve cerrahi deri fazlasında ilk seçenek yapılmaz.",
      followup: "Ödem inmeden ek madde konuşulmaz. Damar uyarısı aynı gün bildirilir.",
    },
    sections: [
      {
        id: "cerrahi",
        title: "Neden cerrahi germenin yerine konmaz?",
        paragraphs: [
          "Cerrahi germe, deri ve altındaki desteğin yer değiştirmesidir. Sıvı yüz germe adı bu kesiyi çağrıştırmamalıdır. PMID 23467280 hyalüronik asidin ciltteki su tutma rolünü anlatır; bir iğnenin yılların yerçekimini sildiğini göstermez.",
          "Belirgin gıdı veya ileri deri fazlası varsa sıvı ile gerilmiş görünüm hedeflenmez. O talep plastik cerrahi görüşmesine ait olabilir. Yönlendirmek, işlemi küçümsemek değildir.",
        ],
      },
      {
        id: "beklenti",
        title: "Hangi beklenti işlemi durdurur?",
        paragraphs: [
          "Filtreli fotoğraftaki çene hattı tıbbi hedef olamaz. Hiç kırışıklık kalmasın veya yüz yirmi yıl öncesine dönsün cümleleri, bu işlemin ölçtüğü şey değildir. Beklenti düzeltilmeden madde verilmez.",
          "Her seferinde daha fazla hacim isteyen yüzde şiş bir görünüm birikebilir. Durmak, o noktada doğru tıbbi karardır. İkna turu açılmaz.",
        ],
      },
      {
        id: "ortak",
        title: "Dolgu ile ortak dışlama kapıları nelerdir?",
        paragraphs: [
          "Aktif enfeksiyon, madde alerjisi, kontrolsüz kanama, gebelik, emzirme ve bilinmeyen eski kalıcı dolgu bu işlemi de durdurur. FDA dolgu uyarıları, sıvı yüz germe adı altındaki enjeksiyon için de geçerlidir. İsim değişince damar riski kaybolmaz.",
          "Göz altı ve burun, tüm yüze ince katman cümlesiyle geçilemez. Her bölgenin damar komşuluğu ayrı okunur. Uygulanmayan bölge, talep edilince açılmaz.",
        ],
      },
      {
        id: "kimlere",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Cerrahi deri fazlası olan, aktif enfeksiyonu bulunan, gebe veya emziren, ağır alerjisi olan kişilere uygulanmaz. Çocuklarda estetik amaçlı sıvı yüz germe konuşulmaz. Beden algısı işlemle değişmeyecek kadar katıysa hekim reddeder.",
          "Aynı hafta derin peeling, cilt altı lazer veya ip ile üst üste bindirmek adaylığı büyütmez. İyileşme pencereleri çakışır. Takvim ayrılır.",
        ],
      },
      {
        id: "yan",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Ödem, morarma, asimetri, nodül, enfeksiyon ve damarsal olay dolgu maddelerinin bilinen riskleridir. Sıvı yüz germe adıyla bölündüklerinde bu riskler silinmez. Görme ile ilgili nadir uyarılar FDA metninde durur. Oran yazılmaz.",
          "Aşırı düzgün veya şiş bir görünüm de istenmeyen bir sonuç olabilir. Geri dönüş, maddenin cinsine göre mümkün olabilir veya olmayabilir. Bu, işlem öncesi söylenir. Evde eritme yoktur.",
        ],
      },
      {
        id: "yer",
        title: "Adaylık nerede ayrılır?",
        paragraphs: [
          `${adres} adresinde durağan ve gülen yüz birlikte incelenir. Uzm. Dr. Yaşar Murat Çokay, sıvı yüz germe adını cerrahi vaade çevirmez. Uygun bulunmayan kişiye başka bir iğne eklenmez.`,
          "Koru beldesinden gelen kişi sahil yolunun yaz yoğunluğunu işlem çıkışına eklememelidir. Ödemliyken uzun sıcak yol konforu düşürür. Saat, güvenliğin parçasıdır, sonucun parçası değildir.",
          "Sıvı yüz germe adı, az dolgu ve az ip karışımı değildir. Aynı gün iki araç kullanmak, ödemin hangi maddeden geldiğini ayırt etmeyi zorlaştırır. Cerrahi bekleyen gıdı, iğne ile ertelenmez. Ürün kutusu ve eski işlem yılı olmadan adaylık yarım kalır. Gebelikte rutin aralık yoktur. Damar solukluğu evde izlenmez. Muayenehane Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. Filtreli fotoğraf hedef değildir. Ret, pazarlık değildir. İkinci görüş hakkı saklıdır.",
          "Cerrahi gıdı, sıvı ile kapatılmaz. Eski kalıcı dolgunun adı bilinmiyorsa yeni madde ertelenir. Gebelik ve emzirme rutin aralık değildir. Aynı gün lazer eklenmez. Damar ağrısı ve solukluk aynı gün sorulur. Kayıt Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. Telefonla adaylık kilitlenmez. Ret, eksik hizmet değildir.",
        ],
      },
    ],
    sources: [kaynak.ha, kaynak.fda],
    faqs: [
      { question: "Sıvı yüz germe cerrahi midir?", answer: "Hayır. Cerrahi germe ile aynı işlem değildir. Deri fazlası cerrahi gerektiriyorsa bu ad onu karşılamaz." },
      { question: "Herkesin yüzü sıkılaşır mı?", answer: "Hayır. Hacim kaybı, deri fazlası ve cilt kalitesi farklı plan ister. Sıkılaşma vaadi kurulmaz." },
      { question: "Gebelikte yapılır mı?", answer: "Estetik amaçlı sıvı yüz germe gebelik ve emzirmede rutin bir seçenek olarak sunulmaz." },
      { question: "Eski kalıcı dolgu varken yapılır mı?", answer: "Ürün bilinmiyorsa genellikle ertelenir. Yeni madde eski reaksiyonu karıştırabilir." },
      { question: "Aynı gün lazer eklenir mi?", answer: "Eklenmez. İyileşme pencereleri çakışacağı için takvim ayrılır." },
      { question: "Damar riski isim değişince biter mi?", answer: "Bitmez. Enjeksiyon içeren planda damar riski durur. Ağrı ve renk değişikliği aynı gün sorulur." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/sivi-yuz-germe`, title: "Sıvı Yüz Germe" },
      { href: `${blog}/yazilar/dolgu-kimlere-uygulanmaz/`, title: "Dolgu Uygulaması Kimlere Uygulanmaz?" },
      { href: `${clinic}/bolgeler/koru`, title: "Koru Beldesinden Yalova Merkez'e Yol Nasıl Planlanır?" },
    ],
  }),
  sayfa({
    slug: "leke-uygulamasi-sonrasi",
    metaTitle: "Leke Uygulaması Sonrası Dikkat | Yalova",
    title: "Leke Görünümüne Yönelik Uygulama Sonrası Nelere Dikkat Edilir?",
    description:
      "Leke uygulaması sonrası güneş ve kabuk bakımı belirleyicidir. Melazma yineleyebilir. Silinme vaadi yoktur.",
    keywords: ["leke uygulaması sonrası", "leke tedavisi sonrası güneş", "melazma sonrası bakım"],
    introduction: [
      "Leke görünümüne yönelik peeling, lazer veya leke açıcı üründen sonra cilt, işlem gününden daha savunmasızdır. Melazmada asıl sınav genellikle işlem anı değil, sonraki güneş aylarıdır.",
      "Cochrane derlemesi, melazma müdahalelerinde yinelemenin yaygın olduğunu kaydeder. Bu sayfa lekeyi sileceğini söylemez. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/NoninvasiveProcedure",
      bodyLocation: "Yüz cildi",
      preparation: "Lekenin türü ayrılmadan işlem konuşulmaz.",
      followup: "Kabuk yolunmaz, direkt güneşten kaçınılır, listedeki ürün dışında ekleme yapılmaz.",
      contraindication: "Şüpheli lezyon, aktif enfeksiyon, taze bronzlaşma ve gebelikte birçok uygulama ertelenir.",
    },
    sections: [
      {
        id: "tur",
        title: "Sonrası bakım neden lekenin türüne bağlıdır?",
        paragraphs: [
          "Güneş lekesi, melazma, iltihap sonrası leke ve deri kanseri kuşkusu taşıyan bir leke aynı kremi kaldırmaz. Amerikan Dermatoloji Akademisi, melazmada tanının ve güneş korunmasının parçası olduğunu anlatır. Yanlış lekeye peeling, koyulaşma veya tanı gecikmesi üretebilir.",
          "Yüzeysel soyma ile daha derin uygulama aynı gün kabuk bağlamaz. Size söylenen süre, forumdaki bir haftalık şablonla değiştirilmez.",
        ],
      },
      {
        id: "gunes",
        title: "Güneş neden lekeyi geri getirebilir?",
        paragraphs: [
          "Melazma; hormon, ısı ve ultraviyole ile alevlenebilir. İşlem pigmenti geçici olarak açsa bile korunmasız yaz, lekeyi daha belirgin bırakabilir. Cochrane derlemesi kalıcı silme iddiasını tek bir yönteme bağlar şekilde yazmaz.",
          "Koruma; gölge, şapka ve hekimin uygun gördüğü üründür. Açık yara üzerine market kremi sürülmez. Araç camı da doz alır. Yalova sahilinde öğleden sonra yansıması kısa yürüyüşü hafife aldırabilir.",
        ],
      },
      {
        id: "kabuk",
        title: "Kabuk ve kızarıklık nasıl izlenir?",
        paragraphs: [
          "Kızarıklık saatler veya günler sürebilir. Kabuk oluştuysa kendi düşmesi beklenir. Koparmak iltihap sonrası yeni leke üretebilir. Kaşıntı tırnakla çözülmez.",
          "Sınırı keskin, hızla büyüyen veya kanayan alan işlem kabuğu değildir. Böyle bir lezyon bekletilmez. Leke protokolü, şüpheli lezyonu erteleme gerekçesi olamaz.",
        ],
      },
      {
        id: "kimlere",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Tanısı konmamış şüpheli leke, aktif enfeksiyon, taze bronzlaşma ve gebelikte birçok soyma ve lazer ertelenir. İzotretinoin gibi bazı ilaçların yakın kullanım dönemi de erteleme nedenidir. İlaç, leke randevusunda kesilmez.",
          "Kolay leke bırakan veya keloid öykülü ciltte derin uygulama konuşulmayabilir. Açık ten protokolü koyu tene kopyalanmaz. Ten, enerji ve asit seçimini değiştirir.",
        ],
      },
      {
        id: "yan",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Kızarıklık, yanma, kabuk, geçici veya kalıcı koyulaşma, açılma, uçuk ve seyrek iz bildirilen etkilerdir. Melazmada işlem sonrası koyulaşma güneşle ilişkilendirilir. Oran yazılmaz.",
          "Şiddetli ağrı, yaygın kabarcık veya irin beklenen soyulma değildir. Aynı gün haber verilir. İkinci asit katmanı evde eklenmez.",
        ],
      },
      {
        id: "izlem",
        title: "İzlem nerede konuşulur?",
        paragraphs: [
          `${adres} adresinde lekenin türü, ilaçlar ve yaz planı aynı masada durur. Uzm. Dr. Yaşar Murat Çokay, düğünden üç gün önce derin uygulama önermez. Korunamayacak bir tatil varsa tarih kayar.`,
          "Esenköy'ün yaz nüfusu, sahilde geçirilecek günü büyütür. İşlem tam bu pencereye denk geliyorsa ertelemek leke fizyolojisine uymaktır, başarısızlık değildir.",
          "Melazma, güneş lekesi ve şüpheli lezyon aynı kabuk takvimini paylaşmaz. Koyu tende açık ten protokolü kopyalanmaz. İzotretinoin kesme kararı leke randevusunda verilmez. Deniz, tuz ve kum açık cilde eklenmez. Gece flaşı izlem fotoğrafı değildir. Yaygın kabarcık aynı gün sorulur. İkinci asit katmanı evde eklenmez. Kayıt Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. Yaz düğünü derin uygulamanın gerekçesi olmaz.",
          "Fotoğraf filtresiz ve makyajsız gün ışığında çekilir. Gece flaşı lekeyi yanlış gösterir. Şüpheli sınır değişirse protokol durur. Kabuk koparılmaz. Güneş ürünü açık yaranın üzerine gelişigüzel sürülmez. Kayıt Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. Koruma süresi telefonla ezberletilmez.",
        ],
      },
    ],
    sources: [kaynak.melasma, kaynak.aad],
    faqs: [
      { question: "Leke işlemi kalıcı silme sağlar mı?", answer: "Böyle bir vaat kurulmaz. Melazmada yineleme yaygındır. Güneş korunması işlemden bağımsız sürer." },
      { question: "Kabuk koparılır mı?", answer: "Koparılmaz. Zorlamak iltihap sonrası yeni lekeye yol açabilir." },
      { question: "İşlemden sonra deniz olur mu?", answer: "Kabuk ve açık cilt varken deniz, havuz ve dik güneş ertelenir." },
      { question: "Her lekeye aynı bakım mı yapılır?", answer: "Hayır. Melazma, güneş lekesi ve şüpheli lezyon aynı izlemi paylaşmaz." },
      { question: "Gebelikte leke uygulaması olur mu?", answer: "Birçok soyma ve lazer gebelikte ertelenir. Karar yüz yüze verilir." },
      { question: "Koyulaşma olursa evde asit eklenir mi?", answer: "Eklenmez. Koyulaşma hekime sorulur. Yeni bir katman riski büyütebilir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/yuzde-matlik-kirisiklik-leke-tedavisi`, title: "Yüzde Matlık, Kırışıklık ve Leke Tedavisi" },
      { href: `${blog}/yazilar/lazer-sonrasi-gunes/`, title: "Lazer Uygulaması Sonrası Güneşten Nasıl Korunulur?" },
      { href: `${clinic}/bolgeler/esenkoy`, title: "Esenköy'den Yalova Merkez'e Nasıl Gidilir?" },
    ],
  }),
];
