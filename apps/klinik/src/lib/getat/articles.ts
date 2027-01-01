export type GetatArticle = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  updated: string;
  keywords: readonly string[];
  introduction: readonly string[];
  sections: readonly { id: string; title: string; paragraphs: readonly string[] }[];
  faqs: readonly { question: string; answer: string }[];
  sources: readonly { title: string; publisher: string; url: string }[];
  procedure?: {
    procedureType?: string;
    bodyLocation?: string;
    howPerformed?: string;
    preparation?: string;
    followup?: string;
    contraindication?: string;
  };
  outgoing: readonly { href: string; title: string }[];
};

const updated = "2026-12-04";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";
const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";

const getat = {
  title: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği",
  publisher: "T.C. Resmî Gazete, 27.10.2014, sayı 29158",
  url: "https://www.resmigazete.gov.tr/eskiler/2014/10/20141027-3.htm",
};
const cupping = {
  title: "Cupping",
  publisher: "National Center for Complementary and Integrative Health",
  url: "https://www.nccih.nih.gov/health/cupping",
};
const acu = {
  title: "Acupuncture: Effectiveness and Safety",
  publisher: "National Center for Complementary and Integrative Health",
  url: "https://www.nccih.nih.gov/health/acupuncture-effectiveness-and-safety",
};
const nice = {
  title: "Chronic pain (primary and secondary) in over 16s: assessment of all chronic pain and management of chronic primary pain",
  publisher: "NICE NG193",
  url: "https://www.nice.org.uk/guidance/ng193",
};

import { getatMore } from "./more";

const getatBase: readonly GetatArticle[] = [
  {
    slug: "kuru-yas-hacamat-farki",
    title: "Kuru Hacamat ile Yaş Hacamat Arasındaki Fark Nedir?",
    metaTitle: "Kuru ve Yaş Hacamat Farkı | Yalova | Dr. Çokay",
    description:
      "Kuru hacamat ile yaş hacamat arasındaki fark nedir? Kuru kupa cildi delmez, yaş kupa deriyi çizip kan alır. Hijyen ve risk farkları, hekim değerlendirmesi.",
    updated,
    keywords: ["kuru hacamat", "yaş hacamat nedir", "kuru hacamat kimlere uygulanmaz"],
    introduction: [
      "Kuru hacamat, cilt üzerinde kupa ile emme oluşturur ve deriyi delmez. Yaş hacamat ise derinin yüzeyini çizerek o emmeyle az miktarda kan alınmasını içerir. İkisi aynı işlem değildir; risk, iz ve kimlere uygulanmayacağı da aynı listede durmaz.",
      "NCCIH, kuru ve yaş kupa ayrımını kamu metninde tutar ve kanıtın çoğunun düşük nitelikte olduğunu söyler. Türkiye'de her iki uygulama da GETAT yönetmeliği çerçevesinde, sertifikalı hekim tarafından ve yetkili sağlık kuruluşunda konuşulur.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Sırt, omuz veya hekimin seçtiği cilt bölgesi",
      howPerformed:
        "Yetkili sağlık kuruluşunda, hekim değerlendirmesi ve rıza sonrasında uygulanır. Evde kupa anlatılmaz.",
      preparation: "Kan sulandırıcılar, anemi, gebelik ve cilt enfeksiyonu işlemden önce sorulur.",
      followup: "Yaş kupadan sonra pansuman ve kanla temas eden malzemenin tek kullanımlığı konuşulur.",
      contraindication:
        "Kanama eğilimi, ileri anemi, aktif cilt enfeksiyonu ve gebelikte yaş kupa ertelenir.",
    },
    sections: [
      {
        id: "tanim",
        title: "Kuru kupa ile yaş kupa neyi farklı yapar?",
        paragraphs: [
          "Kuru kupada cam, plastik veya benzeri bir kap cilde yapıştırılır ve içeride negatif basınç oluşturulur. Deri kabarır, kızarır ve işlem bitince kap çıkar. Deri bütünlüğü, çizik olmadığı sürece bozulmaz. İz, genellikle günler içinde solan bir halka şeklinde kalabilir.",
          "Yaş kupada aynı emmeden önce deri yüzeysel olarak çizilir ve kaba az miktarda kan dolar. NCCIH bu ayrımı wet cupping ve dry cupping diye yazar. Kan çıktığı için malzeme, eldiven ve atık yönetimi kuru kupadan daha sıkı konuşulur. Ev tipi ortak kap, hepatit bulaşı açısından ayrıca tehlikelidir.",
        ],
      },
      {
        id: "kanit",
        title: "Ağrı için kanıt nereye kadar gider?",
        paragraphs: [
          "NCCIH, kupanın ağrıyı azaltabileceğine dair bazı araştırmalar olduğunu, fakat kanıtın güçlü olmadığını yazar. Başka durumlar için yüksek nitelikli araştırma yetersizdir. Bu cümle, kuru veya yaş kupanın bir hastalığı bitirdiği anlamına gelmez.",
          "Geleneksel yaygınlık, modern kanıtın yerine geçmez. Bel ağrısı, migren veya yorgunluk için kupa istenmesi, o yakınmanın nedenini araştırmadan kupa günü açmaz. Kırmızı bayrak varsa önce ilgili branş konuşulur.",
        ],
      },
      {
        id: "hijyen",
        title: "Hijyen neden yaş kupada daha belirgindir?",
        paragraphs: [
          "Yaş kupada kap kana temas eder. Aynı kabın steril edilmeden başka kişide kullanılması, hepatit B ve C gibi kan yoluyla bulaşan enfeksiyon riski taşır. NCCIH bu uyarıyı kuru kupada kazara kan bulaşması için de tutar. Tek kullanımlık malzeme ve kayıt, yönetmeliğin ruhuna uyar.",
          "Kuru kupada da cilt bütünlüğü bozulabilir; emme kabarcık veya sıyrık yaparsa o malzeme de kana temas etmiş sayılır. 'Kuru olduğu için ortak kap olur' cümlesi güvenli değildir. Atık, ev çöpüne gelişigüzel atılmaz.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "İleri anemi, kanama bozukluğu, kan sulandırıcı kullanım, gebelik, aktif cilt enfeksiyonu ve ağır bağışıklık baskılanması yaş kupa için durdurma başlıklarıdır. NCCIH, tekrarlayan yaş kupanın kan kaybıyla anemi yapabildiğini ve saçlı deride nadir kafaiçi kanama bildirildiğini yazar. Liste muayenede uzar.",
          "Çocuklarda ve ateşli enfeksiyonda kupa bu sayfanın konusu değildir. Egzama veya sedefin olduğu ciltte kupa lezyonu kötüleştirebilir. Talep, o cildi açmaz. Gebelikte kuru kupa da rutin bir seçenek olarak sunulmaz.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "NCCIH; geçici iz, kalıcı renk değişikliği, yara izi, yanık, enfeksiyon ve egzama veya sedefin alevlenmesini sayar. Yaş kupada bunlara kanama ve tekrarında anemi eklenir. Oran bu sayfada yazılmaz. Hiçbiri olmaz diye kapatılmaz.",
          "İz, kötü muamele iziyle karışabileceği için sağlık çalışanına işlemin söylenmesi gerekir. Yayılan kızarıklık, ateş veya beklenmeyen halsizlik pansumanla geçiştirilmez. Aynı gün haber verilir.",
        ],
      },
      {
        id: "yer",
        title: "Ayrım nerede konuşulur?",
        paragraphs: [
          `${adres} adresindeki muayenede kuru ile yaş kupa, kan sayımı ve ilaç listesi birlikte okunur. Uzm. Dr. Yaşar Murat Çokay, istenen adı otomatik uygulamaya çevirmez. Yönetmelik, uygulamayı sertifikalı tabip ve yetkili ünite ile sınırlar.`,
          "Çınarcık'tan gelen kişi, yaş kupa günü uzun sıcak yola ve havuza bağlanmamalıdır. Pansuman ıslanırsa enfeksiyon konuşması değişir. İz solmadan hamam programı ertelenir. Bu not bir sonuç vaadi değildir.",
          "Kuru kupa da masum bir masaj değildir. Emme yanığı, kabarcık ve ortak kap riski durur. Yaş kupa ise kanama ve anemi başlığını ayrıca açar. İkisi aynı randevuda üst üste bindirilmek zorunda değildir. Karar, Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresinde, randevu ile ve yüz yüze verilir. Telefonla kuru veya yaş seçimi kilitlenmez. Egzama ve sedef olan ciltte kupa lezyonu kötüleştirebilir. Saçlı deride yaş kupa, nadir kafaiçi kanama uyarısı nedeniyle gelişigüzel seçilmez. Ortak kap, kuru kupada da kazara kan bulaşırsa risk taşır. Anemi ve kan sulandırıcı gizlenmez. Çocuk ve ateşli enfeksiyon bu sayfanın uygulama önerisi değildir.",
        ],
      },
    ],
    sources: [cupping, getat, nice],
    faqs: [
      { question: "Kuru hacamat deriyi keser mi?", answer: "Hayır. Kuru kupada deri delinmez; emme ile kabarma olur. Çizik, yaş kupanın parçasıdır." },
      { question: "Yaş hacamat toksin atar mı?", answer: "Toksin atma iddiası bilimsel bir anlatı değildir. Yaş kupa az miktarda kan alır ve kan kaybı riski taşır." },
      { question: "Aynı kap başka kişide kullanılır mı?", answer: "Kanla temas eden kap steril edilmeden paylaşılmaz. Ortak kap, kan yoluyla bulaşan enfeksiyon riski taşır." },
      { question: "Kimlerde yaş kupa ertelenir?", answer: "Anemi, kanama bozukluğu, kan sulandırıcı, gebelik ve aktif cilt enfeksiyonunda ertelenir. Karar muayeneye aittir." },
      { question: "İz kalır mı?", answer: "Halka şeklinde geçici iz görülebilir. Kalıcı renk değişikliği ve yara da bildirilmiştir. İz, sonuç ölçütü değildir." },
      { question: "Evde uygulanır mı?", answer: "Hayır. Yetki, hijyen ve kayıt hekimlik ortamına aittir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/hacamat`, title: "Yalova hacamat: hacamat nedir ve uygulama süreci" },
      { href: `${clinic}/getat/hacamat-sonrasi-dikkat`, title: "Hacamat Sonrası Nelere Dikkat Edilir?" },
      { href: `${blog}/yazilar/hacamat-nedir-bilimsel-perspektif/`, title: "Hacamat Nedir? Bilimsel Perspektif" },
    ],
  },
  {
    slug: "hacamat-sonrasi-dikkat",
    title: "Hacamat Sonrası Nelere Dikkat Edilir?",
    metaTitle: "Hacamat Sonrası Dikkat Edilecekler | Yalova",
    description:
      "Hacamat sonrası iz, pansuman, duş ve yorgunluk kişiden kişiye değişir. Ateş veya yayılan kızarıklık beklenmeden bildirilir.",
    updated,
    keywords: ["hacamat sonrası", "hacamat sonrası duş", "hacamat sonrası iz"],
    introduction: [
      "Hacamat sonrası ilk iş, izin ne anlama geldiğini ve pansumanın ne zaman ıslanabileceğini bilmektir. Kuru kupada halka şeklinde kızarıklık, yaş kupada çizik ve küçük bir kabuk görülebilir. İkisi aynı bakım cümlesini paylaşmaz.",
      "NCCIH, izin sağlık çalışanı tarafından kötü muamele izi sanılmaması için açıklanması gerektiğini yazar. Bu sayfa evde ikinci bir seans tarifi vermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Uygulama yapılan cilt",
      followup: "Pansuman, duş ve havuz işlem türüne göre söylenir. Ateş veya yayılan kızarıklık aynı gün bildirilir.",
      preparation: "Kan sulandırıcı ve anemi, işlem gününden önce bilinir; sonrası bakım bunu değiştirmez.",
      contraindication: "Aktif enfeksiyon, gebelik ve kanama eğiliminde işlem yapılmadığı için sonrası bakım da açılmaz.",
    },
    sections: [
      {
        id: "iz",
        title: "İz ne kadar süre görünebilir?",
        paragraphs: [
          "Kuru kupanın halka izi çoğu kişide günler içinde solar. Bazılarında renk değişikliği daha uzun kalabilir. NCCIH kalıcı renk değişikliği ve yara izini olası etkiler arasında sayar. İz, işlemin işe yaradığının kanıtı değildir.",
          "Yaş kupada çizik kabuk bağlayabilir. Kabuk koparılmaz. Kabuğu oymak yeni bir leke veya enfeksiyon kapısı açar. İz, başka bir hekime giderken söylenmelidir; aksi halde travma izi sanılabilir.",
        ],
      },
      {
        id: "dus",
        title: "Duş, havuz ve hamam ne zaman konuşulur?",
        paragraphs: [
          "Yaş kupadan sonra pansuman ıslanmamalıdır. Duşun zamanı, çizik kapanmadan söylenir ve bu sayfa herkese aynı saati yazmaz. Havuz, deniz ve hamam, yara kapanmadan ertelenir. Ortak su, taze çizik için ek risk taşır.",
          "Kuru kupada deri bütünlüğü bozulmadıysa duş daha erken konuşulabilir. Kabarcık oluştuysa o bölge de yara sayılır. Termal tesisindeki sıcak su, taze iz olan güne eklenmez. Isı, kızarıklığı daha belirgin gösterebilir.",
        ],
      },
      {
        id: "yorgunluk",
        title: "Yorgunluk ve baş dönmesi ne anlama gelir?",
        paragraphs: [
          "İşlem sonrası halsizlik, açlık, uzun yol veya yaş kupadaki kan kaybıyla ilişkili olabilir. Her halsizlik normal diye geçilmez. Tekrarlayan yaş kupa anemi yapabilir. Baş dönmesi, nefes darlığı veya bayılma hissi olursa yatıp beklenmez.",
          "Aynı gün ağır spor ve uzun süre ayakta kalmak konforu düşürür. Bu, daha iyi sonuç için bir kural değil, tansiyon ve yara bakımı için bir ertelemedir. İlaçlar işlem çıkışında bırakılmaz.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Sonrası bakım, uygun olmayan kişiye işlemi güvenli yapmaz. Anemi, kanama bozukluğu, gebelik, aktif enfeksiyon ve ağır bağışıklık baskılanması daha işlem konuşulurken dışlanır. Çocuklarda kupa bu metnin önerisi değildir.",
          "Kan sulandırıcı kullanıp bunu gizleyen kişide yaş kupa sonrası sızıntı uzayabilir. İlaç, kupa randevusu için kesilmez. İlgili hekim olmadan doz değişmez.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Kızarıklık, kabarcık, yanık, enfeksiyon, kalıcı renk değişikliği ve yaş kupada kanama veya tekrarında anemi bildirilmiştir. Saçlı deride uygulama sonrası nadir kafaiçi kanama uyarısı NCCIH metnindedir. Saçlı deri bu nedenle gelişigüzel seçilmez.",
          "Yayılan kızarıklık, ateş, kötü koku veya artan ağrı pansumanın normal halı değildir. Aynı gün haber verilir. Evde ikinci kupa, izi 'tamamlamak' için yapılmaz.",
        ],
      },
      {
        id: "cikis",
        title: "Çıkış notu nerede verilir?",
        paragraphs: [
          `${adres} adresinde işlem yapıldıysa pansuman saati ve hangi bulgunun aranacağı çıkışta yazılır. Uzm. Dr. Yaşar Murat Çokay, kuru ile yaş kupanın bakımını aynı kâğıda kopyalamaz. Yazılı not, komşu tavsiyesinin önündedir.`,
          "Çınarcık veya Termal dönüşünde pansumanın terlememesi için oturuş ve sırt çantası konuşulur. Sırt bölgesine bant yapışıkken dar koltuk ve uzun yol tahriş edebilir. Bu, lojistik bir nottur.",
          "İz solmadan havuz ve hamam ertelenir. Kabuk koparılmaz. Ateş, yayılan kızarıklık veya beklenmeyen halsizlik olursa yol bitmeden haber verilir. Kan sulandırıcı çıkışta da kesilmez. Kayıt muayenehanededir. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır ve bakım telefonla ezberletilmez. Kabarcık oluştuysa kuru kupa da yara sayılır ve havuz ertelenir. Tekrarlayan yaş kupa kan sayımını düşürebilir. İz, kötü muamele sanılmasın diye başka hekime söylenir. Evde ikinci kupa yapılmaz. Sırt çantası taze pansumanı tahriş edebilir. Halsizlik bayılma ile birleşirse yol tamamlanmaz.",
          "Yaş kupa sonrası sızıntı uzarsa pansuman sık değiştirilir diye evde tahmin yürütülmez. Kan sulandırıcı kullanılıyorsa sızıntı daha uzun sürebilir ve ilaç yine kesilmez. Kuru kupanın halkası morarabilir; morluk hızla yayılır veya kabarcık açılırsa haber verilir. Sırt bölgesine yapılan uygulamada dar araç koltuğu bandı oynatabilir. Çınarcık dönüşü, pansumanın kuru kalacağı bir saat seçilerek planlanır. Hamam, iz solmadan Termal programına eklenmez. İkinci seans, iz duruyor diye otomatik açılmaz. Pansumanın ne zaman değişeceği çıkış kâğıdındadır. Komşu tavsiyesi o kâğıdın önüne geçmez. Yayılan kızarıklık, ateş veya kötü koku olursa Çınarcık yolu bitmeden aranır. Kabuk koparılmaz. Ortak havuz taze çizikte ertelenir. İlaç çıkışta da bırakılmaz.",
        ],
      },
    ],
    sources: [cupping, getat],
    faqs: [
      { question: "Hacamat izi hemen geçer mi?", answer: "Genellikle hayır. Halka günler içinde solabilir; bazılarında renk daha uzun kalır. İz, başarının ölçütü değildir." },
      { question: "Aynı gün duş alınır mı?", answer: "Yaş kupada pansuman ıslanmadan duş konuşulmaz. Saat, çıkışta işlem türüne göre söylenir." },
      { question: "Havuz ve hamam serbest midir?", answer: "Taze çizik veya kabarcık varken ertelenir. Ortak sıcak su ek risk taşır." },
      { question: "Halsizlik normal midir?", answer: "Yol ve açlık halsizlik yapabilir. Bayılma, nefes darlığı veya tekrarlayan yaş kupada artan halsizlik beklenmez." },
      { question: "İlaçlar çıkışta bırakılır mı?", answer: "Bırakılmaz. Kan sulandırıcılar hekime sorulmadan kesilmez." },
      { question: "Evde ikinci seans yapılır mı?", answer: "Hayır. Evde kupa önerilmez. İz, yeni bir seansın gerekçesi değildir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/hacamat`, title: "Yalova hacamat: kimlere yapılmaz ve hekim değerlendirmesi" },
      { href: `${clinic}/getat/kuru-yas-hacamat-farki`, title: "Kuru Hacamat ile Yaş Hacamat Arasındaki Fark Nedir?" },
      { href: `${clinic}/bolgeler/cinarcik`, title: "Çınarcık'ta Medikal Estetik ve Bütüncül Sağlık Hizmeti" },
    ],
  },
  {
    slug: "akupunktur-etkisi-ne-kadar-surer",
    title: "Akupunkturun Etkisi Ne Kadar Sürer?",
    metaTitle: "Akupunkturun Etkisi Ne Kadar Sürer?",
    description:
      "Akupunkturda etki süresi tanıya ve kişiye göre değişir. Ağrı çalışmalarında yarar bir yıla kadar izlenmiş olabilir. Süre vaadi yoktur.",
    updated,
    keywords: ["akupunktur etkisi ne kadar sürer", "akupunktur seansı ne kadar sürer", "akupunktur kaç seans"],
    introduction: [
      "Akupunkturun etkisi, iğnenin ciltte kaldığı dakikayla ölçülmez. Bazı ağrı çalışmalarında yarar, uygulama bittikten sonra aylar boyunca izlenmiştir; bu, her yakınmada ve her kişide aynı sürenin görüleceği anlamına gelmez.",
      "NCCIH, seçilmiş ağrılarda akupunkturun işe yarayabileceğini, etkisinin bir kısmının ise beklenti ve ilişki gibi özgül olmayan etkenlere bağlı olabileceğini yazar. Süre bu yüzden vaade çevrilmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Hekimin seçtiği deri noktaları",
      howPerformed:
        "İnce iğneler, hekim tarafından, tek kullanımlık malzeme ile uygulanır. Evde iğne anlatılmaz.",
      preparation: "Kan sulandırıcı, gebelik, kalp pili ve enfeksiyon seans sayısından önce sorulur.",
      followup: "Seans aralığı yanıt ve tahammüle göre konuşulur. Sabit kür yoktur.",
      contraindication: "İğne yerinde enfeksiyon, bazı kanama bozuklukları ve kontrolsüz gebelik durumunda plan ertelenir.",
    },
    sections: [
      {
        id: "calisma",
        title: "Çalışmalar süreyi nasıl anlatır?",
        paragraphs: [
          "NCCIH, ağrılı durumlarda yirmi çalışmanın verisini anarken, boyun ağrısı dışında kalan bazı tablolarda yararın uygulama bittikten sonra bir yıla kadar sürdüğünün görülebildiğini yazar. Bu cümle bir söz değildir. Boyun ağrısında aynı süre bulunmamıştır.",
          "Gerçek iğne ile sham iğne arasındaki fark, hiç uygulama yapmamaya göre daha küçük olabilir. NCCIH bunu özgül olmayan etki olarak tartışır. Okur, 'bir yıl sürer' cümlesini broşürdeki ay sayısına çevirmemelidir.",
        ],
      },
      {
        id: "seans",
        title: "Bir seans ne kadar sürer, kaç seans konuşulur?",
        paragraphs: [
          "İğnenin ciltte kalma süresi ile toplam ziyaret sayısı farklı sorulardır. Birincisi o günün konforu, ikincisi izlem planıdır. İkisi de tanının ne olduğuna bağlıdır. Baş ağrısı, diz ağrısı ve uyku yakınması aynı şemayı paylaşmaz.",
          "NICE NG193, kronik primer ağrıda akupunkturu konuşulabilecek seçenekler arasında anar; seans paketini kilitlemez. Türkiye'de uygulama GETAT yönetmeliğindeki yetki ve ünite koşullarına bağlıdır. Sayı, yüz yüze yanıt okunarak değişir.",
        ],
      },
      {
        id: "azalma",
        title: "Etki azalınca ne olur?",
        paragraphs: [
          "Yakınmanın geri gelmesi, yöntemin sahte olduğu anlamına gelmeyebilir; ağrı tabloları dalgalanır. Geri geliş, otomatik yeni paket de açmaz. Önce ilacın, uykunun ve kırmızı bayrakların değişip değişmediği sorulur.",
          "Erken seansta 'hiç geçmedi' diye ek iğne istemek, süreyi kısaltmaz. Bazı çalışmalarda fark, seri ilerledikçe konuşulur. Yine de seri, işe yaramayan bir yaklaşıma aylarca devam etmek için gerekçe değildir.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "İğne yerinde enfeksiyon, kontrolsüz kanama bozukluğu ve bazı deri hastalıklarında o bölgeye iğne ertelenir. Gebelikte belirli noktalar ayrıca konuşulur; bu sayfa gebe için uygunluk ilan etmez. Elektroakupunktur, kalp pili olan kişide ayrıca sorulur.",
          "Akut göğüs ağrısı, ani güç kaybı, yüksek ateş veya bilinç değişikliği akupunktur günü değildir. Önce acil değerlendirme gelir. Çocuklarda plan, erişkin çalışmalarından kopyalanmaz.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "NCCIH, doğru uygulandığında ciddi komplikasyonun seyrek olduğunu, steril olmayan iğne veya yanlış derinlikte pnömotoraks, enfeksiyon ve organ yaralanması bildirildiğini yazar. Morarma ve uygulama yerinde ağrı daha sık anlatılır. Oran bu sayfada yoktur.",
          "Nefes darlığı, batıcı göğüs ağrısı veya iğneden sonra artan şişlik beklenen bir sızı değildir. Aynı gün acil yardım istenir. İğne yerinde kalan metal evde çıkarılmaya çalışılmaz.",
        ],
      },
      {
        id: "konus",
        title: "Süre nerede konuşulur?",
        paragraphs: [
          `${adres} adresinde yakınmanın adı, ilaçlar ve önceki seriler birlikte okunur. Uzm. Dr. Yaşar Murat Çokay ay sözü vermez. NICE ve NCCIH metinleri kişiye özel takvim değildir.`,
          "Çınarcık'tan gelen kişi, aynı güne hem uzun yol hem uzun bir ilk seans sıkıştırmamalıdır. Açlık ve yol, bayılma hissini artırabilir. Aralık, yanıt görüldükçe konuşulur.",
          "Bir yıllık izlem cümlesi boyun ağrısına otomatik taşınmaz. Sham karşılaştırmasında fark küçülebilir. Seans sayısı tanıya göre değişir ve peşin kilitlenmez. Elektroakupunktur, pil varlığında ayrıca sorulur. Kayıt Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. İğnenin ciltte kaldığı dakika ile ziyaret sayısı aynı soru değildir. Baş ağrısı, diz ve uyku aynı şemayı paylaşmaz. Erken seansta ek iğne istemek süreyi kısaltmaz. Steril olmayan iğne enfeksiyon riski taşır. Aç ve uzun yol bayılma hissini artırabilir.",
          "NICE kılavuzu kronik ağrıda akupunkturu konuşulabilecek seçenekler arasında anar, seans sayısını kilitlemez. NCCIH metnindeki bir yıllık gözlem boyun ağrısına taşınmaz. Sham iğne ile fark küçülebilir; bu, sürenin kişide ölçüleceği anlamına gelir, broşür ayı anlamına gelmez. Gebelikte nokta seçimi ayrıca konuşulur. Kalp pili elektroakupunkturu değiştirir. Çınarcık yolunda aynı gün uzun ilk seans sıkıştırılmaz. Aralık, yakınma dalgalanırsa yeniden okunur. İlk seansta hiç geçmedi diye aynı gün ek iğne yapılmaz. Boyun ağrısı, bir yıllık gözlem cümlesinin dışında bırakılmıştır. Uyku ve diz ağrısı aynı takvimi paylaşmaz. İğne çıktıktan sonraki saat tek ölçüt değildir. Süre telefonla kilitlenmez.",
        ],
      },
    ],
    sources: [acu, nice, getat],
    faqs: [
      { question: "Akupunktur kalıcı mıdır?", answer: "Hayır. Bazı ağrı çalışmalarında yarar aylar sürebilir; her tabloda ve her kişide aynı süre görülmez." },
      { question: "Herkese aynı seans sayısı mı yazılır?", answer: "Yazılmaz. Tanı, yanıt ve tahammül sayısı değiştirir. Paket kilidi yoktur." },
      { question: "Etki iğne çıkar çıkmaz mı ölçülür?", answer: "Hayır. İlk saatler tek karar ölçütü değildir. Dalgalı seyir, hemen ek seans gerekçesi yapılmaz." },
      { question: "Boyun ağrısında bir yıl sürer mi?", answer: "NCCIH, bir yıla kadar süren yarar gözlemini boyun ağrısı için ayrıca doğrulamaz. Süre vaadi kurulmaz." },
      { question: "Kimlerde ertelenir?", answer: "İğne yerinde enfeksiyon, kontrolsüz kanama ve acil tablolarda ertelenir. Gebelikte uygunluk ayrıca konuşulur." },
      { question: "Evde iğne yapılır mı?", answer: "Hayır. Steril olmayan iğne enfeksiyon ve organ yaralanması riski taşır." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/akupunktur`, title: "Akupunktur Nedir?" },
      { href: `${clinic}/getat/akupunktur-kimlere-uygulanmaz`, title: "Akupunktur Kimlere Uygulanmaz?" },
      { href: `${blog}/rehberler/getat/`, title: "Geleneksel ve Tamamlayıcı Tıp Rehberi" },
    ],
  },
  {
    slug: "akupunktur-kimlere-uygulanmaz",
    title: "Akupunktur Kimlere Uygulanmaz?",
    metaTitle: "Akupunktur Kimlere Uygulanmaz? | Yalova",
    description:
      "Akupunktur; enfeksiyon, kontrolsüz kanama ve acil tabloda ertelenir. Steril olmayan iğne ciddi risk taşır. Uygunluk muayeneye aittir.",
    updated,
    keywords: ["akupunktur kimlere uygulanmaz", "akupunktur yan etkileri", "akupunktur kan sulandırıcı"],
    introduction: [
      "Akupunktur, her ağrıyan kişiye yapılan nötr bir iğne değildir. Steril olmayan malzeme enfeksiyon, yanlış derinlik ise akciğer veya başka organ yaralanması bildirmiştir. Aday seçimi bu yüzden seans sayısından önce gelir.",
      "NCCIH, ciddi komplikasyonun eğitimli uygulamada seyrek olduğunu, yine de sıfır olmadığını yazar. GETAT yönetmeliği uygulamayı sertifikalı tabip ve yetkili ünite ile sınırlar.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Deri",
      howPerformed: "Tek kullanımlık iğne, hekim tarafından uygulanır. Evde ve ortak iğne ile yapılmaz.",
      preparation: "Kan sulandırıcı, gebelik, kalp pili ve cilt enfeksiyonu sorulur.",
      contraindication:
        "Aktif enfeksiyon, kontrolsüz kanama bozukluğu ve acil tabloda akupunktur ertelenir.",
      followup: "Nefes darlığı veya batıcı göğüs ağrısı aynı gün acil değerlendirilir.",
    },
    sections: [
      {
        id: "enfeksiyon",
        title: "Enfeksiyon ve steril olmayan iğne neden durdurur?",
        paragraphs: [
          "İğne yerinde açık yara, yayılan cilt enfeksiyonu veya ateş varken o bölgeye iğne girilmez. NCCIH, steril olmayan iğneyle enfeksiyon bildirildiğini yazar. Ortak iğne bu sayfanın dışında kalır.",
          "Bağışıklığı baskılayan ilaç kullanan kişide eşik yükselir. İlacın adı söylenmeden risk konuşulmuş sayılmaz. İlaç, akupunktur randevusu için bırakılmaz.",
        ],
      },
      {
        id: "kanama",
        title: "Kanama eğilimi ve kan sulandırıcı nasıl okunur?",
        paragraphs: [
          "Hemofili, trombosit düşüklüğü veya yeni başlanmış pıhtı önleyici, morarma ve kanama riskini değiştirir. İlaç gizlenmez ve kesilmez. İlgili branş notu olmadan iğne günü açılmayabilir.",
          "Kan sulandırıcı kullanmak herkesi otomatik dışlamaz; doz, ilaç ve yakınma birlikte okunur. Karar yüz yüzedir. Bu sayfa 'kullanıyorsa asla' veya 'kullanıyorsa sorun yok' demez.",
        ],
      },
      {
        id: "acil",
        title: "Hangi tablo akupunktur günü değildir?",
        paragraphs: [
          "Göğüs ağrısı, ani kol veya bacak güçsüzlüğü, konuşma bozukluğu, yüksek ateş, nefes darlığı ve bilinç değişikliği acil servis konusudur. Bu belirtiler iğne ile bekletilmez.",
          "NICE NG193, kronik ağrının değerlendirilmesini ve kırmızı bayrakların ayrılmasını ister. Akupunktur, o ayrım yapılmadan ilk kapı değildir. Kanser ağrısı veya enfeksiyon kaynaklı ağrı, tamamlayıcı başlıkla kapatılmaz.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Kontrolsüz kanama bozukluğu, iğne yerinde enfeksiyon, paylaşılan iğne talebi ve acil nörolojik veya kalp tablosu uygulanmayacak durumlardır. Gebelikte bazı noktalar ayrıca konuşulur; bu metin gebe için serbestlik ilan etmez. Elektroakupunktur, kalp pili olan kişide ayrıca değerlendirilir.",
          "Çocuklarda erişkin nokta şeması kopyalanmaz. Ağır bağışıklık baskılanmasında sterilite eşiği yükselir. Gerçekçi olmayan 'tek seansta bitsin' beklentisi de işlemi durdurabilir.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Morarma, uygulama yerinde ağrı, baş dönmesi ve seyrek olarak enfeksiyon, pnömotoraks veya organ yaralanması bildirilmiştir. NCCIH bu ciddi tabloları yanlış uygulama ve steril olmayan malzemeyle ilişkilendirir. Eğitimli ortamda seyrek olması, sıfır olduğu anlamına gelmez.",
          "İğneden sonra nefes alırken batma veya artan nefes darlığı beklenmez. Aynı gün acil değerlendirme gerekir. Baş dönmesi, açlık ve uzun yolla da karışabilir; yine de görmezden gelinmez.",
        ],
      },
      {
        id: "muayene",
        title: "Uygunluk nerede ayrılır?",
        paragraphs: [
          `${adres} adresinde ilaç kutusu, gebelik durumu ve önceki iğne tepkisi sorulur. Uzm. Dr. Yaşar Murat Çokay, uygulanmayacak bölgeyi de uygulanabilecek nokta kadar açık söyler. Ret, ikna turu değildir.`,
          "Termal kaplıca programı, taze iğne gününe eklenmez. Sıcak su ve havuz, iğne yeri kapanmadan ertelenebilir. Çınarcık yolunda bayılma hissi olursa araç kullanılmaz.",
          "Kalp pili varsa elektroakupunktur ayrıca sorulur. Gebelikte nokta seçimi erişkin şemasından kopyalanmaz. Acil göğüs ağrısı veya ani güç kaybı iğne ile bekletilmez. Kan sulandırıcı gizlenmez ve kesilmez. Kayıt Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir. Paylaşılan iğne kabul edilmez. Bağışıklığı baskılayan ilaç akupunktur için bırakılmaz. Çocukta erişkin nokta şeması kopyalanmaz. İğneden sonra nefes alırken batma olursa aynı gün acil değerlendirme gerekir. Termal havuzu taze iğne gününe eklenmez.",
          "Kontrolsüz kanama bozukluğu ve iğne yerindeki enfeksiyon o günü kapatır. Göğüs ağrısı, ani güç kaybı ve yüksek ateş iğne odasında bekletilmez. Steril olmayan malzeme enfeksiyon ve organ yaralanması bildirmiştir. Morarma sık anlatılır, pnömotoraks seyrektir ama nefes darlığı aynı gün sorulur. Bağışıklık baskılayıcı ilaç gizlenmez. Çocuk planı erişkin noktalarından kopyalanmaz. Uygun olmayan talep reddedilir ve bu ret eksik hizmet değildir. Hemofili ve trombosit düşüklüğü iğne gününü kendiliğinden açmaz. Gebelikte serbest nokta listesi bu sayfada yoktur. Paylaşılan iğne enfeksiyon riski taşır. Nefes darlığı aynı gün acil servise gider. Kalp pili elektroakupunkturu ayrıca değiştirir. Karar yüz yüze verilir. İğne yerindeki açık yara o bölgeyi kapatır. Ateş varken plan ertelenir. Bağışıklık baskılayıcı ilacın adı dosyada durur. Çocuk için erişkin şeması yazılmaz. Ani konuşma bozukluğu veya kol güçsüzlüğü iğne ile bekletilmez. Morarma tek başına panik nedeni değildir; nefes alırken batma ise beklenmez. Muayenehane kaydı randevusuz uygunluk vermez.",
        ],
      },
    ],
    sources: [acu, nice, getat],
    faqs: [
      { question: "Kan sulandırıcı varken akupunktur olur mu?", answer: "Olabilir de olmayabilir de. İlaç söylenir, kesilmez. Karar muayene ve ilgili branş notuna bağlıdır." },
      { question: "Gebelikte uygulanır mı?", answer: "Bu sayfa gebelikte serbestlik ilan etmez. Bazı noktalar ayrıca konuşulur. Karar yüz yüzedir." },
      { question: "Göğüs ağrısında iğne beklenir mi?", answer: "Hayır. Göğüs ağrısı, ani güç kaybı ve nefes darlığı acil değerlendirme gerektirir." },
      { question: "Ortak iğne kullanılır mı?", answer: "Hayır. Tek kullanımlık steril iğne esastır. Ortak iğne enfeksiyon riski taşır." },
      { question: "Kalp pili engel midir?", answer: "Elektroakupunktur pil varlığında ayrıca değerlendirilir. Klasik iğne ile karıştırılmaz." },
      { question: "Ciddi yan etki hiç görülür mü?", answer: "Seyrektir fakat sıfır değildir. Enfeksiyon ve pnömotoraks bildirilmiştir. Nefes darlığı aynı gün sorulur." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/akupunktur`, title: "Akupunktur Nedir?" },
      { href: `${clinic}/getat/akupunktur-etkisi-ne-kadar-surer`, title: "Akupunkturun Etkisi Ne Kadar Sürer?" },
      { href: `${blog}/yazilar/akupunktur-hangi-durumlarda-tercih-edilir/`, title: "Akupunktur Hangi Durumlarda Tercih Edilir?" },
    ],
  },
];

export const getatArticles: readonly GetatArticle[] = [...getatBase, ...getatMore];

export function getGetatArticle(slug: string) {
  return getatArticles.find((article) => article.slug === slug);
}
