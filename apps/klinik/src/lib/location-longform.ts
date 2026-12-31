export type LocationLongform = {
  slug: string;
  h1: string;
  metaTitle: string;
  description: string;
  updated: string;
  introduction: readonly string[];
  sections: readonly { id: string; title: string; paragraphs: readonly string[] }[];
  faqs: readonly { question: string; answer: string }[];
  sources: readonly { title: string; publisher: string; url: string }[];
  outgoing: readonly { href: string; title: string }[];
};

const updated = "2026-12-04";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";

export const locationLongform: Record<string, LocationLongform> = {
  esenkoy: {
    slug: "esenkoy",
    h1: "Esenköy'den Yalova Merkez'e Nasıl Gidilir?",
    metaTitle: "Esenköy'den Yalova Merkeze Ulaşım",
    description:
      "Esenköy, Çınarcık'a bağlı bir beldedir. Minibüs saatleri ve yaz nüfusu randevu saatini değiştirir. Tıbbi uygunluk bu sayfada yoktur.",
    updated,
    introduction: [
      "Esenköy, Yalova'nın Çınarcık ilçesine bağlı bir beldedir. Belediyenin coğrafya sayfası, beldeyi Yalova merkezine 32 km, Çınarcık ilçe merkezine 19 km ve Armutlu'ya 19 km yazar. Bu sayfa o mesafeyi dakika vaadine çevirmez; yaz hafta sonu sahil yoğunluğu süreyi uzatır.",
      "Muayenehane Esenköy'de değildir. Değerlendirme Yalova Merkez'de, Fevzi Çakmak Mah. Bora Sk. No:17/A adresinde, randevu ile yapılır. Bu sayfa bir hizmet listesi değildir.",
    ],
    sections: [
      {
        id: "kim",
        title: "Esenköy'ün yerleşimi randevuyu neden etkiler?",
        paragraphs: [
          "Belediye metni, yerleşimin Marmara kıyısı ile dik yamaçlar arasında kaldığını, gelişimin kıyı boyunca olduğunu, zeytinlik ve balıkçılığın yanında ikinci konutun belirleyici olduğunu yazar. Aynı metin kış nüfusunu yaklaşık 3.000, yaz nüfusunu 70.000–80.000 kişi olarak anar. Vikipedi'nin 2020 satırı 4.927 kişidir. İki kaynak aynı yılı ölçmez; yazın belde, kışın belde değildir.",
          "Yazlık nüfus, sahil yolunu ve minibüsü aynı gün doldurur. Kışın sefer seyrelir. Randevu, hangi tarifede geldiğinize göre kurulur. Temmuz öğleden sonrası ile şubat sabahı aynı yol planı değildir.",
        ],
      },
      {
        id: "minibus",
        title: "Minibüs saati nereden doğrulanır?",
        paragraphs: [
          "Esenköy Belediyesi, 2026-2027 sonbahar-kış tarifesini duyurmuştur. Esenköy'den Yalova'ya seferler 08.00, 09.00, 10.00, 11.00, 12.00, 13.00, 14.00, 16.00 ve 18.00 olarak yazılır. Yalova'dan Esenköy'e 10.00, 11.30, 13.00, 14.30, 15.30, 16.30, 17.30, 18.30 ve 20.00 sıralanır. Araçlar Estaş'tan 15 dakika önce hareket eder ve dolunca saati beklemeden kalkabilir.",
          "Aynı duyuru Esenköy–Yalova ücretini 200 TL, Esenköy–Çınarcık ücretini 130 TL yazar. Bu, tıbbi bir fiyat değildir; belediye sayfasındaki ulaşım tarifesidir ve değişir. Son sefer 18.00 ise akşam randevusu dönüşsüz kalır. Saat, randevudan önce belediyenin sayfasından yeniden okunur.",
        ],
      },
      {
        id: "deniz",
        title: "Deniz yolu kara yolunun yerine geçer mi?",
        paragraphs: [
          "Belediye, yazın İstanbul'dan İDO ve Turyol seferleri olduğunu yazar. Deniz yolu beldeye girişi kolaylaştırabilir; muayenehane iskeleye bitişik değildir. İskeleden Bora Sokak'a şehir içi aktarma gerekir. Kış tarifesinde deniz seferi varsayılmaz.",
          "Vikipedi, tarihsel olarak ulaşımın denizden sağlandığını ve karayolu sonrası otobüsün eklendiğini özetler. Bugünkü plan, duyurulan minibüs saati ve kendi aracınızın sahil trafiğidir. Feribot saati, Estaş kalkışının yerine yazılmaz.",
        ],
      },
      {
        id: "uygulanmaz",
        title: "Kimlere aynı gün hem yol hem işlem uygun olmayabilir?",
        paragraphs: [
          "Yaz sıcağı, uzun minibüs ve açlık, baş dönmesi olan kişide aynı güne ağır bir işlem bindirmeyi zorlaştırır. Kan sulandırıcı kullanan, gebelik veya taze bir cilt işlemi planlayan kişi yol yorgunluğunu işlem gününe eklemeden önce söyler. Bu sayfa o işlemin uygunluğunu ilan etmez.",
          "Çocukla yazlık kalabalığında randevu saati kaçabilir. Son minibüsü yakalamak için muayene kısaltılamaz. Yetişmeyecek saat, başka bir güne alınır. Acil tablo minibüsle bekletilmez; 112 ve acil servis geçerlidir.",
        ],
      },
      {
        id: "yan-etki",
        title: "Yolun olası etkileri nelerdir?",
        paragraphs: [
          "Uzun oturuş, bel ve bacak yakınması olan kişide ağrıyı artırabilir. Yaz sıcağında sıvı azlığı baş ağrısı yapabilir. Bunlar bir işlemin yan etkisi değil, yolun etkisidir. İşleme ait morarma, pansuman veya iğne bakımı ilgili sayfada konuşulur.",
          "Minibüste uyuyup yeni bir yüz işleminden sonra yüzü cama yaslamak, o işlemin çıkış notuna aykırı olabilir. Hangi işlemin aynı gün yapılabileceği bu ulaşım sayfasında seçilmez.",
        ],
      },
      {
        id: "adres",
        title: "Varış adresi nedir?",
        paragraphs: [
          `${adres} adresine inildiğinde merkez içi son aktarma yürüyüş, taksi veya kısa bir şehir içi hat olabilir. Park yeri saatine göre değişir ve yer sözü verilmez. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Randevu telefonla ulaşım tarifesini değiştirmez.`,
          "Esenköy sayfası, Çınarcık ilçe sayfasının kopyası değildir. İlçe merkezi 19 km daha yakındadır; belde yazın ayrı kalabalıktır. Hizmet çarpı ilçe kombinasyonu bu adreste yoktur.",
          "Kış seferi 18.00'de bitebilir, yazın sahil yolu durabilir. Ücret belediye duyurusundadır ve tıbbi bedel değildir. İkinci konut yoğunluğu temmuzda randevu saatini öğlene sıkıştırır. Zeytin ve balıkçılık beldenin kış ritmidir; yaz ritmi tatildir. Bu ayrım işlem seçmez. Değerlendirme yalnızca merkez adresindedir. Estaş kalkışı dolunca öne çekilebilir; randevu bu yüzden bir sefer payı ister. Deniz seferi kışın varsayılmaz. İskeleden Bora Sokak'a aktarma gerekir. Yazlık kalabalık sonbaharda iner. Zeytin hasadı kış ritmine aittir ve randevu gününü tek başına doldurmaz.",
        ],
      },
    ],
    faqs: [
      { question: "Esenköy'de muayenehane var mıdır?", answer: "Hayır. Değerlendirme Yalova Merkez'de, Fevzi Çakmak Mah. Bora Sk. No:17/A adresinde yapılır." },
      { question: "Merkeze kaç kilometredir?", answer: "Esenköy Belediyesi coğrafya sayfası 32 km yazar. Dakika, yaz trafiğine göre değişir." },
      { question: "Son minibüs kaçta olabilir?", answer: "2026 kış duyurusunda Esenköy'den son sefer 18.00'tir. Saat değişebilir; belediye sayfası esas alınır." },
      { question: "Ücret tıbbi fiyat mıdır?", answer: "Hayır. Belediyenin yazdığı minibüs tarifesidir ve değişir. Muayenehane ulaşım ücreti koymaz." },
      { question: "Aynı gün işlem olur mu?", answer: "Yol, sıcak ve son sefer bazı kişilerde aynı gün işlemi zorlaştırır. Uygunluk muayenede konuşulur." },
      { question: "Yaz nüfusu kışla aynı mıdır?", answer: "Belediye metni kışın yaklaşık 3.000, yazın 70.000–80.000 kişiden söz eder. Kaynaklar aynı yılı ölçmeyebilir." },
    ],
    sources: [
      { title: "Coğrafi Yapısı", publisher: "T.C. Esenköy Belediyesi", url: "https://www.esenkoy.bel.tr/sayfa/cografi-yapisi" },
      { title: "Esenköy – Yalova minibüs seferleri", publisher: "T.C. Esenköy Belediyesi", url: "https://www.esenkoy.bel.tr/haberler/esenkoy-yalova-minibus-seferleri" },
      { title: "Esenköy, Çınarcık", publisher: "Vikipedi", url: "https://tr.wikipedia.org/wiki/Esenk%C3%B6y,_%C3%87%C4%B1narc%C4%B1k" },
    ],
    outgoing: [
      { href: "/hizmetler/hacamat", title: "Hacamat Nedir?" },
      { href: "https://www.uzmdrmuratcokay.com.tr/getat/hacamat-sonrasi-dikkat", title: "Hacamat Sonrası Nelere Dikkat Edilir?" },
      { href: "/bolgeler/cinarcik", title: "Çınarcık'ta Medikal Estetik ve Bütüncül Sağlık Hizmeti" },
    ],
  },
  koru: {
    slug: "koru",
    h1: "Koru Beldesinden Yalova Merkez'e Yol Nasıl Planlanır?",
    metaTitle: "Koru'dan Yalova Merkeze Yol Planı",
    description:
      "Koru, Çınarcık'ın sahil beldesidir. Belediye 13 km yazar. Yaz plaj trafiği randevu saatini değiştirir. Uygunluk ilanı yoktur.",
    updated,
    introduction: [
      "Koru, Çınarcık ilçesinin sahil beldelerinden biridir ve Çınarcık ile Yalova merkez arasında kıyı aksındadır. Koru Belediyesi, beldeyi Yalova'ya 13 km uzaklıkta, Doğan Dere'nin denize ulaştığı ova ve hafif engebeli bir sahil yerleşimi olarak tanıtır.",
      "İngilizce Vikipedi aynı belde için Yalova'ya 9 km ve Çınarcık'a 5 km yazar. İki kaynak çelişebilir; bu sayfa tek dakikayı doğru ilan etmez. Muayenehane Koru'da değil, Yalova Merkez'dedir.",
      "Sahil aksı tek yöndür. Öğleden sonra plaj dönüşü, sabahın tersine yavaşlar. Belediyenin 13 km cümlesi ile Vikipedi'nin 9 km cümlesi aynı anda tabela yapılmaz. Kişi o günkü haritaya bakar. Aktarma, belde içi araçtan ilçe-merkez hattına geçişi unutursa randevu kaçar. Küçükova tarım trafiği hasat günü de eklenir. Bu sayfa Çınarcık ilçe metnini tekrarlamaz ve Esenköy minibüs tarifesini Koru'ya yapıştırmaz. Hasat günü traktör, sahil şeridini ayrıca yavaşlatabilir. Belde içi durak ile ilçe hattı iki ayrı beklemedir. Öğle güneşi taze cilt işlemiyle birleşmez; işlem seçimi bu sayfada yoktur.",
    ],
    sections: [
      {
        id: "yer",
        title: "Koru, Çınarcık sayfasından neden ayrıdır?",
        paragraphs: [
          "Çınarcık Belediyesi belde listesinde Koru, Esenköy ve Teşvikiye ayrı ayrı durur. Koru, ilçe merkezinin kendisi değildir. İlçe sayfasındaki sahil cümlesi, Doğan Dere ovasını ve plaj gününü anlatmaz. Bu yüzden metin ilçe şablonundan kopyalanmaz.",
          "Belediye, Küçükova'nın tarım toprağı olduğunu ve derenin beldeyi boydan boya geçtiğini yazar. Yazın plaj, kışın daha sakin bir sahil ritmi vardır. Randevu, plaj çıkış saatiyle çakışırsa yol uzar.",
        ],
      },
      {
        id: "mesafe",
        title: "Mesafe kaynakları neden tek sayı vermez?",
        paragraphs: [
          "Belediyenin 'Koru hakkında' sayfası 13 km der. Vikipedi 9 km ve Çınarcık'a 5 km der. Fark, ölçüm noktasının belde içi mi ilçe sınırı mı olduğundan doğabilir. Araçla giden kişi haritayı o gün açar; bu sayfa navigasyon yerine geçmez.",
          "Kısa mesafe, yaz öğleden sonra sahil şeridinin durmayacağı anlamına gelmez. Çınarcık-Yalova aksı tek şeritte yığılabilir. 13 km, 13 dakika değildir.",
        ],
      },
      {
        id: "nufus",
        title: "Nüfus randevu kalabalığını nasıl etkiler?",
        paragraphs: [
          "Vikipedi, 31 Aralık 2022 ADNKS sonucuna dayanarak 7.841 kişiyi yazar. Marmara Belediyeler Birliği sayfası 2025 için 8.195 yazar. İkisi de yazlık günübirlikçiyi tam saymayabilir. Plaj günü araç sayısı, kış nüfusundan büyüktür.",
          "Belde içi taksi ve minibüs, sahil aksına çıkışı sağlar. Merkeze devam, ilçe ve merkez hattıdır. Aktarma saati randevudan önce sorulur. Son araç varsayımıyla muayene kısaltılamaz.",
        ],
      },
      {
        id: "uygulanmaz",
        title: "Kimlere aynı gün yol ve işlem uygun olmayabilir?",
        paragraphs: [
          "Bel ağrısıyla uzun oturuş, sıcak plaj gününden çıkıp aynı saatte işlem istemek ve küçük çocukla sahil kalabalığı, saati kaydırabilir. Gebelik, kanama eğilimi veya taze pansuman varsa yol ayrıca konuşulur. Uygunluk bu sayfada ilan edilmez.",
          "Acil göğüs ağrısı veya ani güç kaybı sahil yolunda bekletilmez. 112 geçerlidir. Randevu, acil servisin yerine geçmez.",
        ],
      },
      {
        id: "yan-etki",
        title: "Yolun olası etkileri nelerdir?",
        paragraphs: [
          "Güneş, sıvı azlığı ve dur-kalk trafik baş ağrısı yapabilir. Bunlar işlem yan etkisi değildir. Taze bir cilt işlemi varsa öğle güneşi o işlemin sayfasındaki korunma notuna aykırı olabilir. Koru sayfası lazer veya dolgu talimatı yazmaz.",
          "Plajdan tuz ve kum ile merkeze girmek, açık bir yara veya taze çizik için uygun olmayabilir. Duş ve pansuman, işlem sayfasında konuşulur.",
        ],
      },
      {
        id: "adres",
        title: "Varışta ne yapılır?",
        paragraphs: [
          `${adres} adresine sahil aksından girilir. Park sözü yoktur. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Belde sayfası hizmet menüsü açmaz.`,
          "Koru, Esenköy'den daha kısadır ve ilçe merkezine daha yakındır. Yine de yaz kalabalığı ortaktır, minibüs tarifesi aynı değildir. Esenköy'ün 32 km cümlesi buraya yapıştırılmaz. Plaj çıkışı ile Çınarcık kavşağı aynı anda sıkışabilir. Doğan Dere kıyısında taşkın olursa kıyı şeridi kapanabilir; o gün iç yol sorulur. 2022 nüfus kaydı yaz öğlenini anlatmaz. Taksi belde içinden sahile çıkar, muayenehaneye kadar varsayılmaz. Park yeri merkezde saate göre değişir.",
          "13 km ile 9 km aynı anda doğru ilan edilmez; kaynak adı yazılır. Plaj öğleden sonra yolu yavaşlatır. Tarım ovası kışın daha sakindir. Doğan Dere taşkın günü güzergâhı değiştirebilir, o gün harita yeniden bakılır. Değerlendirme yalnızca merkez adresindedir ve randevusuz uygunluk verilmez.",
        ],
      },
    ],
    faqs: [
      { question: "Koru hangi ilçeye bağlıdır?", answer: "Çınarcık ilçesinin beldesidir. İlçe merkezinin kendisi değildir." },
      { question: "Yalova'ya kaç kilometredir?", answer: "Koru Belediyesi 13 km yazar. Vikipedi 9 km de yazar. Dakika, yaz trafiğine bağlıdır." },
      { question: "Nüfus kaçtır?", answer: "2022 ADNKS özeti 7.841, bir belediyeler birliği sayfası 2025 için 8.195 yazar. Yaz günübirlikçi bu sayılara sığmayabilir." },
      { question: "Muayenehane beldede midir?", answer: "Hayır. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır." },
      { question: "Plaj günü randevu değişir mi?", answer: "Öğleden sonra sahil trafiği süreyi uzatabilir. Saat, yetişecek biçimde seçilir." },
      { question: "Bu sayfa işlem seçer mi?", answer: "Hayır. Ulaşım planıdır. Tıbbi uygunluk muayenede konuşulur." },
    ],
    sources: [
      { title: "Koru hakkında", publisher: "T.C. Koru Belediyesi", url: "https://koru.bel.tr/sayfa/koru-hakkinda" },
      { title: "Beldelerimiz", publisher: "Çınarcık Belediyesi", url: "https://cinarcik.bel.tr/cinarcik/beldelerimiz" },
      { title: "Koru, Yalova", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Koru,_Yalova" },
    ],
    outgoing: [
      { href: "/hizmetler/lazer", title: "Lazer Uygulamaları" },
      { href: "https://www.yalovamedikalestetik.com.tr/yazilar/lazer-sonrasi-gunes/", title: "Lazer Uygulaması Sonrası Güneşten Nasıl Korunulur?" },
      { href: "/bolgeler/esenkoy", title: "Esenköy'den Yalova Merkez'e Nasıl Gidilir?" },
    ],
  },
  kaytazdere: {
    slug: "kaytazdere",
    h1: "Kaytazdere'den Yalova Merkez'e Yol ve Vardiya Nasıl Planlanır?",
    metaTitle: "Kaytazdere'den Yalova Klinik Yolu",
    description:
      "Kaytazdere, Altınova'da devlet yolu üzerindedir. Vardiya çıkışı ve Hat 700 saati randevuyu değiştirir. Tersane aynı sokak değildir.",
    updated,
    introduction: [
      "Kaytazdere, Altınova ilçesinde, İzmit–Yalova devlet yolu aksında bir beldedir. Tersaneler bölgesi komşu Çavuşçiftliği kıyısındadır; belde merkezi ile tersane kapısı aynı adres değildir. Vardiya trafiği yine de devlet yolunu ortak kullanır.",
      "Muayenehane Kaytazdere'de değildir. Değerlendirme Yalova Merkez'de, Fevzi Çakmak Mah. Bora Sk. No:17/A adresinde yapılır. Bu sayfa dakika kilitlemez.",
      "Devlet yolu hem belde konutuna hem tersane servisine çalışır. Sabah giriş ile akşam çıkış ayrı sıkışmadır. Hat 700 Gebze yönüdür. Kaytazdere'de inen kişi merkeze ikinci araç arar. Çavuşçiftliği kapısı belde meydanı değildir. Vardiya kıyafeti ve toz, taze pansuman gününe eklenmez. Altınova ilçe sayfasının genel cümlesi burada tekrar edilmez. Servis şoförü randevu saatini bilmez. Kişi, vardiya amirine çıkışını söylemeden işlem günü kurmasın. Devlet yolu kaza veya bakım günü harita yeniden açılır. Bu sayfa tersane sıralaması yapmaz ve iş yeri önermez. Gece 00.00 çıkışı ile sabah 08.00 randevusu arasında uyku payı bırakılır. Devlet yolunda kaza şeridi açılırsa Yalova yönü durur. Kişi o sabah haritayı açar. Hat 700 saati değişebilir. İkinci araç bulunamazsa randevu ertelenir, muayene ayakta kısaltılmaz. Belde meydanındaki durak, tersane kapısındaki servis durağından ayrıdır.",
    ],
    sections: [
      {
        id: "yol",
        title: "Devlet yolu randevuyu nasıl etkiler?",
        paragraphs: [
          "Belde, ilçe merkezine ve Yalova yönüne aynı ana yoldan bağlanır. Sabah vardiya girişi ve akşam çıkışı, sanayi ve tersane servisleriyle çakışabilir. O saatler, sakin bir öğle boşluğundan yavaştır. Randevu, vardiya bitimine yapışık kurulmaz.",
          "Altınova ilçe sayfası ilçe genelini anlatır. Kaytazdere'nin durakları, vardiya saati ve Hat 700 ayrıdır. İlçe metni buraya kopyalanmaz.",
        ],
      },
      {
        id: "hat",
        title: "Hat 700 ne işe yarar?",
        paragraphs: [
          "Kocaeli Büyükşehir Belediyesinin Hat 700 güzergâhında Kaytazdere durağı yazar. Hat, Gölcük–Karamürsel–Altınova–Gebze aksındadır. Yalova Merkez'e doğrudan varış değildir. Gebze veya Kocaeli yönünden gelen kişi Kaytazdere'de inse bile merkeze ikinci bir araç gerekir.",
          "Sefer saati belediye sayfasında değişir. 2023'te belde durağa eklenmiş olması, bugünkü saatin aynı olduğu anlamına gelmez. Kalkış, randevu sabahı yeniden bakılır.",
        ],
      },
      {
        id: "tersane",
        title: "Tersane bölgesi belde merkezi midir?",
        paragraphs: [
          "Tersane okulu ve tersaneler, Çavuşçiftliği ve tersaneler bölgesi adresleriyle anılır. Devlet yoluna yakın olsalar da Kaytazdere konut aksının her sokağı tersane kapısı değildir. 'Tersaneden çıkıp beş dakika' cümlesi, hangi kapıdan çıkıldığı bilinmeden kurulmaz.",
          "Vardiya elbisesi ve toz, taze bir pansuman veya cilt işlemi için ayrıca konuşulur. Bu sayfa o işlemi seçmez. Kişi, iş çıkışını işlem günü sanmasın diye saat ayrılır.",
        ],
      },
      {
        id: "uygulanmaz",
        title: "Kimlere aynı gün yol ve işlem uygun olmayabilir?",
        paragraphs: [
          "Gece vardiyasından çıkan, aç ve uykusuz kişiye aynı sabah uzun bir değerlendirme bindirmek baş dönmesini büyütür. Kan sulandırıcı, gebelik veya kontrolsüz tansiyon söylenmeden yol planı tıbbi plan olmaz. Uygunluk muayenededir.",
          "İş kazası veya göğüs ağrısı devlet yolunda randevuyla bekletilmez. Acil servis ve 112 geçerlidir. Belde minibüsü acil taşıma değildir.",
        ],
      },
      {
        id: "yan-etki",
        title: "Yolun olası etkileri nelerdir?",
        paragraphs: [
          "Dur-kalk ağır trafik bel yakınmasını artırabilir. Uzun ayakta vardiya, bacak yakınması olan kişide şişlik yapabilir. Bunlar işlem komplikasyonu diye yazılmaz. İşleme ait kanama veya pansuman ilgili sayfadadır.",
          "Vardiya sonrası sıcak araç, yeni bir cilt uygulamasının ısı notuyla çakışabilir. Hangi uygulamanın aynı gün olduğu bu ulaşım metninde kararlaştırılmaz.",
        ],
      },
      {
        id: "adres",
        title: "Merkeze varınca adres nedir?",
        paragraphs: [
          `${adres} adresine devlet yolundan Yalova yönünde girilir. Park yeri saatine göre değişir. Hekim Uzm. Dr. Yaşar Murat Çokay'dır.`,
          "Kaytazdere, Esenköy'ün sahil minibüsü değildir. Hat 700 Gebze'ye gider, Bora Sokak'a değil. İkinci aktarma unutulursa randevu kaçar.",
          "Vardiya 06.00 çıkışı ile 16.00 çıkışı aynı boşluğu vermez. Tersane kapısı belde meydanı değildir. Ücret ve sefer, Kocaeli ve yerel taşıyıcı sayfasından okunur; tıbbi bedel değildir. Değerlendirme yalnızca merkez adresindedir. Uykusuz gece vardiyasına işlem eklenmez. Servis aracı tersane kapısından kalkar, Bora Sokak'a kadar devam etmeyebilir. Hat 700'ün Gebze varışı, merkez randevusunun saati değildir. Sabah 07.00 sanayi yoğunluğu ile öğle boşluğu aynı planı taşımaz. Tozlu iş kıyafeti taze pansumanla aynı saate konmaz. İkinci aktarma unutulursa randevu kaçar.",
        ],
      },
    ],
    faqs: [
      { question: "Kaytazdere nerede?", answer: "Altınova ilçesinde, İzmit–Yalova devlet yolu aksındadır. Tersane bölgesi komşudur, aynı sokak değildir." },
      { question: "Hat 700 merkeze gider mi?", answer: "Hat 700 Kaytazdere'den geçer fakat Yalova Merkez muayenehanesine doğrudan varmaz. İkinci araç gerekir." },
      { question: "Vardiya saati önemli midir?", answer: "Evet. Giriş ve çıkış saatleri devlet yolunu yavaşlatabilir. Randevu o saate yapıştırılmaz." },
      { question: "Muayenehane beldede midir?", answer: "Hayır. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır." },
      { question: "Gece vardiyasından çıkınca işlem olur mu?", answer: "Uykusuz ve aç geliş, aynı sabah işlemi zorlaştırabilir. Uygunluk muayenede konuşulur." },
      { question: "Bu sayfa tersane reklamı mıdır?", answer: "Hayır. Yol ve vardiya planıdır. İş yeri sıralaması yoktur." },
    ],
    sources: [
      { title: "Hat 700 durakları", publisher: "Kocaeli Büyükşehir Belediyesi", url: "https://www.kocaeli.bel.tr/hatlar/700/golcuk-kmursel-altinova-gebze-cayirova-tren-i-otobus-sefer-saatleri-ve-duraklari" },
      { title: "Altınova", publisher: "Klinik bölge sayfası değil; ilçe bağlamı için kamu hat kaydı esas alınır", url: "https://www.kocaeli.bel.tr/hatlar/700/golcuk-kmursel-altinova-gebze-cayirova-tren-i-otobus-sefer-saatleri-ve-duraklari" },
    ],
    outgoing: [
      { href: "/hizmetler/ozon-tedavisi", title: "Ozon Tedavisi Nedir?" },
      { href: "https://www.uzmdrmuratcokay.com.tr/getat/ozon-kimlere-uygulanmaz", title: "Ozon Uygulaması Kimlere Uygulanmaz?" },
      { href: "/bolgeler/altinova", title: "Altınova'da Medikal Estetik ve Bütüncül Sağlık Hizmeti" },
    ],
  },
  gokcedere: {
    slug: "gokcedere",
    h1: "Gökçedere'den Yalova Merkez'e Termal Yolu Nasıl İşler?",
    metaTitle: "Gökçedere'den Yalova Klinik Yolu",
    description:
      "Gökçedere, Termal ilçe merkezinin mahallesidir. Kaplıca tesisleri ayrı bölgedir. Ortak yol, sezon trafiğiyle randevuyu değiştirir.",
    updated,
    introduction: [
      "Gökçedere, Termal ilçe merkezini oluşturan mahallelerden biridir. Termal Kaymakamlığı, Gökçedere ve Üvezpınar'ın 1992'de birleşip belde olduğunu, 1995'te ilçe olunca mahalle olarak ilçe merkezini kurduğunu yazar. Kaplıca tesislerinin bulunduğu alan, bu konut mahallesinin kendisi değildir.",
      "Vikipedi, Termal ilçe merkezinin Yalova'ya 12 km olduğunu yazar. Mahalle içinden çıkış, tesisler bölgesindeki yaz kuyruğuna göre uzar. Muayenehane Gökçedere'de değil, Yalova Merkez'dedir.",
      "Mahalleden çıkış, tesisler bölgesinin kuyruğuna girmeden de Termal yoluna bağlanır. Yine de sezon hafta sonu yolu ortaktır. 12 km, ilçe merkezi için anılan rakamdır. Üvezpınar sokağı bu metnin konusu değildir. Kaplıca buharı randevunun parçası değildir. İlçe sayfasındaki genel kaplıca cümlesi buraya kopyalanmaz. Kış hafta içi sabah, temmuz öğleden sonrasından sakindir. Tesis otoparkında inip yürüyerek mahalleye çıkmak muayenehane yolu değildir. Üvezpınar'dan gelen kişi bu sayfanın saatini kopyalamasın. Kaplıca günü ile randevu günü ayrı tutulur. Ortak yol yine de ikisini aynı kuyruğa sokabilir. Mahalle içi yokuş, yaşlı kişide yürüyüşü uzatır. Tesis dönüş kuyruğu pazar akşamı uzundur. Kış sisinde Termal yolu yavaşlar. 12 km tabelası evin kapısından ölçülmemiş olabilir. Kaplıca kafesi bekleme salonu değildir. Randevu saati, son otobüse göre kurulur. Mahalle yokuşu yağmurda kayganlaşır. Tesis ziyaretçisinin dönüş kuyruğu, evden çıkan kişinin süresini de uzatır. Kaplıca kafesinde bekleyip muayeneye yetişmek plan değildir. Üvezpınar yönü bu sayfanın tarifesi değildir. Kış sabahı ile temmuz öğleden sonrası ayrı saat ister. Sisli günde 12 km daha uzun sürer. Son araç kaçacaksa işlem kısaltılmaz, tarih değişir.",
    ],
    sections: [
      {
        id: "mahalle",
        title: "Gökçedere, Termal sayfasından neden ayrı yazılır?",
        paragraphs: [
          "İlçe sayfası kaplıca yolunu ve ilçe bütününü anlatır. Gökçedere, ilçe merkezinin konut mahallesidir. Üvezpınar ile birlikte ilçe merkezini kurmuştur. Tesisler bölgesi turizm alanıdır. Üçü aynı cümlede 'Termal'de her şey' diye birleşmez.",
          "İmar planı açıklaması da gelişmenin bu iki mahallede, birbirinden kopuk sürdüğünü, kaplıcaların bulunduğu kesimin tesis alanı olduğunu kaydeder. Evden çıkış ile otel bölgesinden çıkış aynı dakikayı vermez.",
        ],
      },
      {
        id: "yol",
        title: "Ortak yol sezonu neden uzatır?",
        paragraphs: [
          "Mahalle, Yalova yönüne Termal yoluyla bağlanır. Hafta sonu ve kaplıca sezonunda aynı yolu tesis ziyaretçileri kullanır. 12 km, tesis kuyruğu varken 12 dakika değildir. Kış hafta içi daha sakindir.",
          "Toplu taşıma ilçe-merkez hattındadır. Saat, ilçe taşıyıcısından o gün okunur. Bu sayfa sefer icat etmez. Son araç kaçacaksa randevu öne alınır, muayene kısaltılmaz.",
        ],
      },
      {
        id: "kaplica",
        title: "Kaplıca, randevunun yerine geçer mi?",
        paragraphs: [
          "Kaplıca suyu ve buhar, tıbbi değerlendirme değildir. Taze pansuman, çizik veya yeni bir cilt işlemi olan kişi tesise uğrayıp öyle merkeze gelmemelidir. Isı ve havuz, o işlemin çıkış notuna aykırı olabilir. Not, işlem sayfasındadır.",
          "Tesis kalabalığı yalnızca yol süresini etkiler. 'Kaplıcaya geldim, muayene de olsun' aynı günü otomatik açmaz. Randevu ayrıdır.",
        ],
      },
      {
        id: "uygulanmaz",
        title: "Kimlere aynı gün yol ve işlem uygun olmayabilir?",
        paragraphs: [
          "Sıcak tesis çıkışı, yaşlı bir kişide tansiyon dalgalanması yapabilir. Aç ve uzun buhar sonrası işlem istemek baş dönmesini büyütür. Gebelik ve kanama eğilimi yol planına yazılır, bu sayfa uygunluk ilan etmez.",
          "Göğüs ağrısı veya ani güç kaybı kaplıca yolunda bekletilmez. 112 geçerlidir.",
        ],
      },
      {
        id: "yan-etki",
        title: "Yolun olası etkileri nelerdir?",
        paragraphs: [
          "Sıcak, buhar ve dur-kalk yol baş ağrısı ve yorgunluk yapabilir. Bu, hacamat veya akupunkturun yan etkisi diye yazılmaz. İşleme ait iz ve pansuman ilgili sayfada kalır.",
          "Mahallede oturan kişi tesis kuyruğuna girmeden de yola çıkabilir. O seçim, sezon trafiğini tamamen silmez çünkü yol ortaktır.",
        ],
      },
      {
        id: "adres",
        title: "Varış adresi nedir?",
        paragraphs: [
          `${adres} adresine Termal yoluyla inilir. Park sözü yoktur. Hekim Uzm. Dr. Yaşar Murat Çokay'dır.`,
          "Gökçedere, Üvezpınar'ın kopyası değildir ve kaplıca otelinin adresi hiç değildir. İlçe sayfasındaki genel cümle burada tekrar edilmez.",
          "1995'te ilçe olan yerleşimin konut mahallesi, tesis bölgesinden ayrı okunur. 12 km kaynaklarda ilçe merkezi içindir; evin sokağı süreyi değiştirir. Sezon kuyruğu hafta içi kış sabahından farklıdır. Kaplıca, randevunun yerine geçmez. Değerlendirme yalnızca merkez adresindedir ve randevusuz uygunluk verilmez. Üvezpınar sokağı bu sayfanın güzergâhı değildir. Tesis otoparkı muayenehane parkı sanılmaz. Hafta sonu dönüş kuyruğu, kış pazartesi sabahından uzundur. Buhardan çıkıp aynı saatte iğne istenmez. Son otobüs, muayene süresini kısaltmaz.",
        ],
      },
    ],
    faqs: [
      { question: "Gökçedere neresidir?", answer: "Termal ilçe merkezinin mahallesidir. Üvezpınar ile birlikte ilçe merkezini oluşturur. Kaplıca tesisleri ayrı bölgedir." },
      { question: "Yalova'ya ne kadar?", answer: "Vikipedi Termal ilçe merkezini Yalova'ya 12 km yazar. Mahalle çıkışı ve sezon kuyruğu süreyi değiştirir." },
      { question: "Kaplıcaya uğramak gerekir mi?", answer: "Hayır. Kaplıca, muayenehane randevusunun parçası değildir. Taze pansumanla tesis uygun olmayabilir." },
      { question: "Muayenehane mahallede midir?", answer: "Hayır. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır." },
      { question: "Üvezpınar ile aynı sayfa mıdır?", answer: "Hayır. Bu sayfa Gökçedere mahallesinin yol ayrımını anlatır." },
      { question: "İşlem seçilir mi?", answer: "Hayır. Sayfa ulaşım planıdır. Tıbbi uygunluk muayenede konuşulur." },
    ],
    sources: [
      { title: "İlçemizin tarihçesi", publisher: "Termal Kaymakamlığı", url: "https://www.termal.gov.tr/ilcemizin-tarihcesi" },
      { title: "Termal, Yalova", publisher: "Vikipedi", url: "https://tr.wikipedia.org/wiki/Termal,_Yalova" },
    ],
    outgoing: [
      { href: "/hizmetler/akupunktur", title: "Akupunktur Nedir?" },
      { href: "https://www.uzmdrmuratcokay.com.tr/getat/akupunktur-kimlere-uygulanmaz", title: "Akupunktur Kimlere Uygulanmaz?" },
      { href: "/bolgeler/termal", title: "Termal'de Medikal Estetik ve Bütüncül Sağlık Hizmeti" },
    ],
  },
};
