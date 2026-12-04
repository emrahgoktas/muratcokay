import type { GetatArticle } from "./getat-yazilari";

const updated = "2026-12-04";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";
const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";
const nis = "https://www.yalovabutunculsaglik.com.tr";

const getat = {
  title: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği",
  publisher: "T.C. Resmî Gazete, 27.10.2014, sayı 29158",
  url: "https://www.resmigazete.gov.tr/eskiler/2014/10/20141027-3.htm",
};
const ozone = {
  title: "The Potential Toxicity of Ozone: Side Effects and Contraindications of Ozonetherapy",
  publisher: "PMC7498876",
  url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7498876/",
};

export const getatMore: readonly GetatArticle[] = [
  {
    slug: "ozon-kimlere-uygulanmaz",
    title: "Ozon Uygulaması Kimlere Uygulanmaz?",
    metaTitle: "Ozon Uygulaması Kimlere Uygulanmaz",
    description:
      "Ozon uygulaması G6PD eksikliği, erken gebelik ve bazı kan tablolarında sınırlanır. Doz ve evde yöntem anlatılmaz.",
    updated,
    keywords: ["ozon uygulaması kimlere uygulanmaz", "ozon tedavisi yan etkileri", "G6PD ozon"],
    introduction: [
      "Ozon uygulaması, solunan kirli havadaki ozonla aynı şey değildir ve her yorgunluk veya enfeksiyon yakınmasına otomatik eklenmez. Kimlere uygulanmayacağı, yöntemin adından önce okunur.",
      "Bocci'nin derlemesi, G6PD eksikliği, erken gebelik, kontrolsüz hipertiroidi, trombosit düşüklüğü, ciddi dolaşım bozukluğu ve ACE inhibitörü kullanan kişilerde sınır veya erteleme başlıklarını tartışır. Bu sayfa doz, hız veya evde karışım vermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Hekimin seçtiği uygulama yolu",
      howPerformed:
        "Yetkili sağlık kuruluşunda, hekim değerlendirmesi ve rıza sonrasında uygulanır. Evde ozon üretimi anlatılmaz.",
      preparation: "G6PD, gebelik, tiroit, kan sayımı ve tansiyon ilaçları sorulur.",
      contraindication:
        "G6PD eksikliği, erken gebelik, kontrolsüz hipertiroidi ve ciddi dolaşım bozukluğunda sistemik ozon ertelenir.",
      followup: "Nefes darlığı, göğüs ağrısı veya beklenmeyen kanama aynı gün bildirilir.",
    },
    sections: [
      {
        id: "g6pd",
        title: "G6PD eksikliği neden ayrı sorulur?",
        paragraphs: [
          "G6PD, hücrenin yükseltgen yükü dengelemesine yardım eden bir enzimdir. Eksikliğinde, bakla yenmesiyle görülen türden bir parçalanma riski konuşulur. Bocci, belirgin G6PD eksikliğini ozon için sınırlayan durumlar arasında yazar. Enzym düzeyi bilinmiyorsa bu sayfa 'yoktur' demez; hekim isterse bakılır.",
          "Ailede bakla hassasiyeti veya açıklanamayan kan parçalanması öyküsü gizlenmez. Test sonucu gelmeden sistemik uygulama açılmaz. Bu, herkese test dayatmak değil, riski olan kişide acele etmemektir.",
        ],
      },
      {
        id: "gebelik",
        title: "Gebelik ve tiroit neden erteler?",
        paragraphs: [
          "Derleme, özellikle erken gebelikte olası mutajen kaygısı nedeniyle uygulamayı sınırlar. Kaygı kanıtı kesin bir zarar ölçümü değildir; yine de bu dönem rutin bir ozon aralığı olarak sunulmaz. Emzirme de ayrıca konuşulur.",
          "Kontrolsüz hipertiroidi ve ciddi kalp-dolaşım dengesizliği aynı listede durur. Tiroit ilacı veya çarpıntı gizlenmez. 'Yorgunluğum var, ozon iyi gelir' cümlesi tiroit ayrımının yerine geçmez.",
        ],
      },
      {
        id: "ilac",
        title: "ACE inhibitörü ve kan tablosu neyi değiştirir?",
        paragraphs: [
          "Bocci, ACE inhibitörü kullanan kişilerde dikkat başlığı açar. İlacın adı, tansiyon kutusundan okunur. İlaç ozon randevusu için bırakılmaz. İlgili hekim olmadan doz değişmez.",
          "Trombosit düşüklüğü ve aktif kanama, sistemik uygulamayı erteletebilir. Kan sayımı eskiyse ve yakın zamanda kanama olduysa önce o tablo netleşir. Ozon, kan sulandırıcının yerine konmaz.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Bilinen belirgin G6PD eksikliği, erken gebelik, kontrolsüz hipertiroidi, ciddi dolaşım bozukluğu ve aktif kanama bu sayfanın durdurma başlıklarıdır. Liste muayenede uzar. Çocuklarda ozon bu metnin önerisi değildir.",
          "Solunum yoluyla ozon gazı koklamak, tıbbi uygulama değildir ve bu sayfada anlatılmaz. Ev tipi jeneratör, yetkili ünitenin yerine geçmez. GETAT yönetmeliği uygulamayı sertifikalı tabip ve kayıtlı ünite ile sınırlar.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Derleme, yanlış koşullarda oksidatif yük, damar yolu uygulamalarında tansiyon değişikliği ve plastik malzeme kaynaklı alerji tartışmasını içerir. Nefes darlığı, göğüs ağrısı, yaygın döküntü veya beklenmeyen kanama aynı gün sorulur. Oran yazılmaz.",
          "Hafif baş dönmesi, açlık ve uzun yolla da karışabilir. Yine de bayılma hissi görmezden gelinmez. İşlem bitince araç kullanıp kullanmayacağınız çıkışta söylenir. Bu sayfa evde düzeltme tarifi vermez.",
        ],
      },
      {
        id: "yer",
        title: "Uygunluk nerede konuşulur?",
        paragraphs: [
          `${adres} adresinde ilaç listesi, gebelik ve eski kan sonuçları masaya gelir. Uzm. Dr. Yaşar Murat Çokay doz vaadi vermez. Uygulanmayacak kişiye deneme seansı açılmaz.`,
          "Çınarcık'tan gelen kişi, aç ve uykusuz uzun yoldan inip aynı saatte sistemik uygulama istememelidir. Yol, baş dönmesini büyütür. Tarih ikiye bölünebilir.",
          "G6PD öyküsü, erken gebelik ve kontrolsüz tiroit telefonla geçiştirilmez. ACE inhibitörü kesilmez. Ev tipi cihaz anlatılmaz. Solunan ozon, damar yolu uygulamasıyla aynı işlem değildir. Kayıt Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. Nefes darlığı olursa yol bitmeden acil yardım istenir. Çocuk planı bu sayfadan kopyalanmaz. Ret, eksik hizmet değildir. Bakla hassasiyeti olan ailede enzim sorulmadan sistemik yol açılmaz. Tiroit ilacı ve çarpıntı gizlenmez. Trombosit düşüklüğü kan sayımıyla konuşulur. ACE inhibitörü estetik veya yorgunluk randevusu için kesilmez. Soluma, maske ve oda gazı bu metinde yöntem değildir. Ev jeneratörü yetkili ünitenin yerine geçmez. Baş dönmesi uzun yolla karışabilir; bayılma yine de beklenmez. Çınarcık dönüşünde araç kullanmak çıkış notuna bağlıdır. Uygulanmayacak kişiye deneme seansı yazılmaz. Kontrolsüz hipertiroidi yorgunluk sanılıp ozonla geçiştirilmez. Aktif kanama dururken sistemik yol açılmaz. Plastik malzeme alerjisi öyküsü söylenir. Yaygın döküntü aynı gün sorulur. Muayenehane kaydı randevusuz uygunluk vermez. Enzim sonucu beklenirken acele sistemik uygulama açılmaz. Emzirme de erken gebelik gibi ayrıca konuşulur. Ciddi dolaşım dengesizliği yorgunluk paketinin içine yazılmaz. Kan sayımı eskiyse ve yeni kanama olduysa önce o tablo netleşir. Ozon, kan sulandırıcının yerine konmaz.",
        ],
      },
    ],
    sources: [ozone, getat],
    faqs: [
      { question: "G6PD eksikliğinde ozon uygulanır mı?", answer: "Belirgin eksiklikte sistemik uygulama ertelenir. Öykü varsa sonuç bilinmeden acele edilmez." },
      { question: "Erken gebelikte rutin midir?", answer: "Hayır. Erken gebelik bu sayfada rutin bir uygulama aralığı değildir." },
      { question: "Tansiyon ilacı bırakılır mı?", answer: "Bırakılmaz. ACE inhibitörü dahil ilaçlar hekime sorulmadan kesilmez." },
      { question: "Evde ozon cihazı kullanılır mı?", answer: "Hayır. Ev tipi üretim ve soluma bu sayfada anlatılmaz. Uygulama yetkili ünitededir." },
      { question: "Her yorgunluğa eklenir mi?", answer: "Hayır. Tiroit, kan sayımı ve dolaşım önce ayrılır. Ozon bu ayrımın yerine geçmez." },
      { question: "Nefes darlığı olursa beklenir mi?", answer: "Beklenmez. Göğüs ağrısı, yaygın döküntü veya nefes darlığı aynı gün acil değerlendirilir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/ozon-tedavisi`, title: "Ozon Tedavisi Nedir?" },
      { href: `${nis}/yazilar/ozon-uygulama-yollari/`, title: "Ozon Uygulama Yolları Birbirinin Yerine Geçer mi?" },
      { href: `${blog}/yazilar/ozon-tedavisinin-kullanim-alanlari/`, title: "Ozon Tedavisinin Kullanım Alanları" },
    ],
  },
  {
    slug: "ozon-uygulama-yollari",
    title: "Ozon Uygulama Yolları Birbirinin Yerine Geçer mi?",
    metaTitle: "Ozon Uygulama Yolları",
    description:
      "Majör otohemoterapi, yerel uygulama ve yağ aynı işlem değildir. Yollar birbirinin yerine konmaz. Doz anlatılmaz.",
    updated,
    keywords: ["ozon uygulama yolları", "majör otohemoterapi nedir", "ozon tedavisi nasıl yapılır"],
    introduction: [
      "Ozonun damar yolu çevresinde konuşulan majör otohemoterapi, cilde veya ekleme yönelik yerel uygulamalar ve ozonlanmış yağ aynı işlem değildir. Birinin adı, diğerinin yerine yazılmaz.",
      "Bu sayfa yolların neden karıştırılmaması gerektiğini anlatır. Karışım oranı, hacim veya evde üretim adımı yoktur. Seçim, hekim muayenesi ve GETAT çerçevesi dışında yapılamaz.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Seçilen yola göre değişir",
      howPerformed:
        "Yol, hekim tarafından yetkili ortamda seçilir. Evde gaz üretimi ve soluma anlatılmaz.",
      preparation: "Yol seçilmeden G6PD, gebelik, ilaç ve kanama öyküsü sorulur.",
      contraindication: "Sistemik yol, G6PD eksikliği ve erken gebelikte rutin açılmaz.",
      followup: "Yola göre pansuman veya gözlem değişir. Nefes darlığı aynı gün sorulur.",
    },
    sections: [
      {
        id: "yollar",
        title: "Başlıca yollar neden aynı cümlede birleşmez?",
        paragraphs: [
          "Majör otohemoterapi, kişinin kanının kontrollü bir ortamda ozonla temas ettirilip geri verilmesi olarak konuşulan sistemik bir yoldur. Ayrıntı ve parametre bu sayfada yoktur. Yerel uygulama, bir eklem veya yumuşak doku bölgesine yöneliktir. Yağ ise cilt üzerine sürülen bir ürün konuşmasıdır. Üçü aynı kanıta, aynı riske ve aynı adaya sahip değildir.",
          "Bir yolun adı diğerini meşrulaştırmaz. 'Yağ sürdüm, sistemik de olur' veya 'sistemik oldum, eklem şart' cümleleri bu sayfada kurulmaz. Yol, yakınmanın ne olduğuna ve dışlama listesine göre seçilir ya da hiç seçilmez.",
        ],
      },
      {
        id: "soluma",
        title: "Soluma neden tıbbi yol sayılmaz?",
        paragraphs: [
          "Ortam havasındaki ozon, solunum yolu için tahriş edici bir gaz olarak bilinir. Tıbbi çerçevenin solutma tarifiyle karıştırılması yanlıştır. Bu sayfa burun, maske veya oda içi soluma anlatmaz.",
          "Ev tipi jeneratör reklamı da bu metnin dışındadır. Cihaz satın almak, GETAT ünitesindeki kayıtlı uygulamanın yerine geçmez. Yetki, sertifikalı tabiptedir.",
        ],
      },
      {
        id: "karistirma",
        title: "Yollar hangi hatalarla karışır?",
        paragraphs: [
          "Sosyal medyada yağ, lavman, kulak ve damar aynı videoda sıralanabilir. Bu sıralama bir protokol değildir. Her yolun enfeksiyon, kanama ve oksidatif yük profili farklıdır. Birinin tolere edilmesi diğerinin güvenli olduğu anlamına gelmez.",
          "Başka bir ilde yapılan belirsiz bir yolun üzerine yeni bir yol eklenmeyebilir. Kayıt yoksa önce ne yapıldığı netleşir. Netleşmeyen işlem, ikinci işlemin gerekçesi olamaz.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Sistemik yol için G6PD eksikliği, erken gebelik, kontrolsüz hipertiroidi, ciddi dolaşım bozukluğu ve aktif kanama durdurma başlıklarıdır. Yerel yol, o bölgede enfeksiyon veya kontrolsüz kanama varsa açılmaz. Yağ, açık ve enfekte yaranın üzerine gelişigüzel sürülmez.",
          "Çocuk, gebe ve ağır bağışıklığı baskılanmış kişide eşik yüksektir. ACE inhibitörü kesilmeden ve söylenmeden sistemik yol konuşulmuş sayılmaz. Liste muayenede değişir.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Yola göre morarma, ağrı, tansiyon değişikliği, alerji, enfeksiyon ve nefes darlığı konuşulabilir. Bocci derlemesi sistemik uygulamada oksidatif yük ve yanlış koşul riskini tartışır. Hiçbir yol için görülmez denmez.",
          "Göğüs ağrısı, yaygın döküntü veya bayılma aynı gün acil değerlendirilir. Yağ sürülmüş ciltte yayılan kızarıklık da beklenmez. Evde gaz kaçağı veya soluma ile düzeltme denenmez.",
        ],
      },
      {
        id: "secim",
        title: "Yol seçimi nerede biter?",
        paragraphs: [
          `${adres} adresinde yakınma, eski işlem kaydı ve ilaçlar okunur. Uzm. Dr. Yaşar Murat Çokay üç yolu aynı pakete koymaz. Seçilmeyen yol da bir karardır.`,
          "Termal günü, sistemik uygulama çıkışına eklenmez. Uzun yol ve açlık baş dönmesini büyütür. Çıkışta araç kullanımı ayrıca söylenir.",
          "Majör otohemoterapi, yerel enjeksiyon ve yağ aynı rıza metnini paylaşmaz. Soluma tıbbi yol diye anlatılmaz. Doz, hacim ve ev karışımı bu sayfada yoktur. G6PD ve gebelik sistemik yolu kendiliğinden açmaz. Kayıt Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. Nefes darlığı olursa acil yardım, yol tarifinden önce gelir. Yağ, eklem ve majör otohemoterapi aynı videoda sıralansa da aynı rızayı taşımaz. Kayıtsız eski işlemin üzerine yeni yol eklenmeyebilir. Yerel yol, bölgede enfeksiyon varsa açılmaz. Yağ, açık enfekte yaranın üstüne gelişigüzel sürülmez. Erken gebelik sistemik yolu rutin yapmaz. Doz, hacim ve karışım oranı yazılmaz. Termal sıcak su, sistemik çıkışın parçası değildir. Seçilmeyen yol da geçerli bir karardır. Kulak, lavman ve damar aynı cümlede protokol olmaz. Ortam ozonu solunum için tahriş edici bir gaz olarak bilinir. Çocuk ve ağır bağışıklık baskılanması eşiği yükseltir. Çıkışta nefes darlığı olursa Termal yolu beklenmez. Hekim yolun adını yakınmadan önce seçmez. Açık yara üzerine yağ sürülerek enfeksiyon kapatılmaz. Eski belirsiz işlem, yeni yolun gerekçesi olamaz. Araç kullanımı çıkışta ayrıca söylenir. Üç yol aynı pakete konmaz. Seçilmeyen yol da kayıtta durur. Parametre ve ev karışımı konuşulmaz.",
        ],
      },
    ],
    sources: [ozone, getat],
    faqs: [
      { question: "Yağ ile damar yolu aynı işlem midir?", answer: "Hayır. Yağ, yerel uygulama ve majör otohemoterapi birbirinin yerine geçmez." },
      { question: "Ozon solunur mu?", answer: "Bu sayfa soluma anlatmaz. Ortam ozonu solunum için tahriş edici bir gaz olarak bilinir." },
      { question: "Evde cihaz kurulur mu?", answer: "Hayır. Ev tipi üretim, yetkili ünitenin yerine geçmez." },
      { question: "Her yol herkese açık mıdır?", answer: "Hayır. G6PD eksikliği, erken gebelik ve aktif kanama sistemik yolu erteler. Yerel yolda enfeksiyon da durdurur." },
      { question: "Eski işlem bilinmiyorsa yenisi eklenir mi?", answer: "Kayıt yoksa önce ne yapıldığı netleşir. Belirsiz işlemin üzerine yeni yol eklenmeyebilir." },
      { question: "Doz bu sayfada var mıdır?", answer: "Yoktur. Hacim, süre ve karışım oranı yazılmaz. Seçim muayeneye aittir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/ozon-tedavisi`, title: "Ozon Tedavisi Nedir?" },
      { href: `${nis}/yazilar/ozon-kimlere-uygulanmaz/`, title: "Ozon Uygulaması Kimlere Uygulanmaz?" },
      { href: `${blog}/rehberler/getat/`, title: "Geleneksel ve Tamamlayıcı Tıp Rehberi" },
    ],
  },
];
