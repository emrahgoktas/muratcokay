import type { ClusterContent, ExternalSource } from "./types";

const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";

const kaynak = {
  aadLaser: {
    title: "Laser treatment overview",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/younger-looking/lasers-lights-overview",
  },
  photo: {
    title:
      "Selective photothermolysis: precise microsurgery by selective absorption of pulsed radiation",
    publisher: "Science / PMID 6836297",
    url: "https://pubmed.ncbi.nlm.nih.gov/6836297/",
  },
  thread: {
    title: "Thread-lift sutures: still in the lift? A systematic review",
    publisher: "Plastic and Reconstructive Surgery / PMID 29369995",
    url: "https://pubmed.ncbi.nlm.nih.gov/29369995/",
  },
  prp: {
    title:
      "A review of platelet-rich plasma: history, biology, mechanism of action, and classification",
    publisher: "Skin Appendage Disorders / PMID 29457014",
    url: "https://pubmed.ncbi.nlm.nih.gov/29457014/",
  },
  cochraneHair: {
    title: "Interventions for female pattern hair loss",
    publisher: "Cochrane / DOI 10.1002/14651858.CD007628.pub4",
    url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD007628.pub4/full",
  },
  melasma: {
    title: "Interventions for melasma",
    publisher: "Cochrane / DOI 10.1002/14651858.CD003583.pub2",
    url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003583.pub2/full",
  },
  tanitim: {
    title: "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği",
    publisher: "T.C. Resmî Gazete, 12.11.2025",
    url: "https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-3.htm",
  },
} satisfies Record<string, ExternalSource>;

function sayfa(
  input: Omit<ClusterContent, "pillarSlug" | "category" | "lastUpdated">,
): ClusterContent {
  return {
    ...input,
    pillarSlug: "medikal-estetik",
    category: "estetik",
    lastUpdated: "2026-12-04",
  };
}

const ortak = {
  href: `${clinic}/bolgeler/cinarcik`,
  title: "Çınarcık'ta Medikal Estetik ve Bütüncül Sağlık Hizmeti",
};

export const clusters: ClusterContent[] = [
  sayfa({
    slug: "cilt-alti-lazer-sonrasi",
    metaTitle: "Cilt Altı Lazer Sonrası Bakım | Yalova",
    title: "Cilt Altı Lazer Uygulaması Sonrası Nelere Dikkat Edilir?",
    description:
      "Cilt altı lazer, yüzeysel lazerden farklıdır. Sonrası şişlik, ısı ve güneş konuşulur. Cihaz markası tanıtılmaz.",
    keywords: ["cilt altı lazer sonrası", "subdermal lazer sonrası", "cilt altı lazer kimlere uygulanmaz"],
    introduction: [
      "Cilt altı, yani subdermal lazer, ışığın cilt yüzeyine tutulduğu uygulamadan farklıdır; enerji daha derindeki dokuya yönelir. Bu fark sonrası bakımı da değiştirir: yüzeyde kabuk beklenmeyebilir, buna karşılık şişlik, hassasiyet ve morarma görülebilir.",
      "Bu sayfa bir cihaz markasını anmaz ve satış dili kullanmaz. Jenerik ad cilt altı lazer uygulamasıdır. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz ve çene altı cilt altı dokusu",
      howPerformed:
        "Hekim değerlendirmesi ve rıza sonrasında, yetkili ortamda cilt altına yönlendirilen lazer enerjisiyle uygulanır. Evde cihaz kullanımı anlatılmaz.",
      preparation: "Bronzlaşma, ışığa duyarlı ilaç, pıhtılaşma ve bölgedeki dolgu veya ip sorulur.",
      followup: "Şişlik, baskı ve güneş ayrı konuşulur. Artan ağrı veya ateş aynı gün bildirilir.",
      contraindication: "Aktif enfeksiyon, gebelik, kontrolsüz kanama eğilimi ve taze bronzlaşmada işlem ertelenir.",
    },
    sections: [
      {
        id: "fark",
        title: "Yüzeysel lazerden sonrası neden farklıdır?",
        paragraphs: [
          "Seçici fototermoliz, Anderson ve Parrish tarafından 1983'te, dalga boyunun hedefe göre seçilmesi olarak tarif edilmiştir. Yüzeysel leke lazeri ile cilt altı uygulama aynı hedefi paylaşmaz. Birinde epidermis ısınır; diğerinde deri altı planı konuşulur. Kabuk beklenmesi bu yüzden yanlış bir şablon olabilir.",
          "Kabuk beklenmemesi, hiçbir iz kalmayacağı anlamına gelmez. Giriş yerleri, geçici hassasiyet ve ödem görülebilir. Giriş yerini oymak, asit sürmek veya aynı hafta peeling eklemek bariyeri ikinci kez bozar. Amerikan Dermatoloji Akademisi, lazer sonrası bakımı hekim talimatına bağlar.",
        ],
      },
      {
        id: "sislik",
        title: "Şişlik ve morarma nasıl izlenir?",
        paragraphs: [
          "Çene altı ve yanak, ödem tutan gevşek planlardır. İlk günlerde yüz daha dolgun görünebilir. Bu dolgunluk, hedeflenen sıkılığın kendisi diye kıyaslanmaz. Asimetri, yatış ve lenf akımıyla da değişir. Ayna, üçüncü günden önce karar ölçütü yapılmaz.",
          "Hızla büyüyen, sıcak ve zonklayan bir şişlik basit ödemden ayrılır. Ateş, kötü koku veya artan kızarıklık enfeksiyon kuşkusudur. Böyle bir tabloda evde antibiyotik başlanmaz; hekim veya acil servis devreye girer. 112, ani ve ağır tabloda geçerlidir.",
        ],
      },
      {
        id: "isi",
        title: "Isı, spor ve yüzüstü yatış neden ertelenir?",
        paragraphs: [
          "Sauna, hamam, Termal'deki sıcak su ve yoğun koşu, taze dokuda ödemi artırabilir. Yüzüstü uyku ve sert yastık çene hattına baskı yapar. Bu kısıtların kaç gün süreceği işlem derinliğine göre söylenir; bu sayfa gün sayısı kilitlemez.",
          "Güneş, cilt altı işlemde de ayrı bir başlıktır. Giriş yerleri leke bırakacak kadar hassas olabilir. Şapka ve gölge, işlem içerideydi diye güneşi yok saymaktan daha güvenli bir başlangıçtır. Öğle saatinde sahile inmek çıkış planının parçası olmamalıdır.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Gebelik, uygulama bölgesinde enfeksiyon, kontrolsüz pıhtılaşma bozukluğu, taze bronzlaşma ve bazı ışığa duyarlı ilaçlar işlemi erteler. Keloid öyküsü ve bölgede enjekte edilmiş bilinmeyen madde de durdurma nedenidir. Liste muayenede kişiselleşir.",
          "Cilt altı lazer, cerrahi germe veya yağ almanın eşdeğeri olarak anlatılmaz. Belirgin deri fazlası olan yüzde yalnızca enerji konuşmak beklentiyi baştan yanlış kurar. Uygun olmayan talep reddedilir. Çocuklarda estetik amaçlı cilt altı lazer konuşulmaz.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Ödem, morarma, giriş yerinde kabuk, geçici his değişikliği, leke ve seyrek olarak yanık veya enfeksiyon bildirilebilecek etkilerdir. Sinir komşuluğunda geçici güçsüzlük veya his kaybı da sorgulanır. Hiçbiri için görülmez denmez ve oran yazılmaz.",
          "Asimetrik çökme veya sert bant hissi, masajla çözülecek bir kıvrım değildir. Masaj, size şema olarak verilmediyse yapılmaz. Erken ve sert ovuşturma morarmayı büyütebilir. Ağrı kesiciyi kendiniz seçmeyin; bazı ilaçlar kanamayı artırır.",
        ],
      },
      {
        id: "plan",
        title: "Değerlendirme nerede yapılır?",
        paragraphs: [
          `${adres} adresinde cilt kalınlığı, sarkma ile hacim kaybının ayrımı ve ilaç listesi birlikte okunur. Uzm. Dr. Yaşar Murat Çokay, cihaz markası üzerinden değil, işlemin sınırı üzerinden konuşur. Aynı gün dolgu veya ip eklenmesi otomatik paket değildir.`,
          "Çınarcık sahilinden çıkış, öğle güneşine denk gelmemelidir. Randevu sabah saatine çekilebilir; bu bir sonuç iddiası değil, ultraviyole ve yol yorgunluğunu ayırmaktır. Yaz düğünü ile işlem aynı haftaya sıkışıyorsa tarih ertelenir. İkinci görüş hakkı saklıdır.",
          "Giriş yerleri kapanmadan havuz, deniz ve hamam ertelenir. Sıkı atkı ve yüzükoyun uyku çene hattına baskı yapar. Şişlik üçüncü günde de duruyorsa bu, kalıcı sıkılık diye fotoğraflanmaz. Ateş veya tek taraflı hızla büyüyen şişlik olursa Çınarcık dönüşü beklenmez. Kayıt, muayenehanedeki dosyada tutulur; telefonla enerji ayarı yapılmaz. Cilt altı uygulama, yüzeydeki leke lazerinin kabuk takvimini kopyalamaz. Ödem inmeden ikinci bir enerji seansı eklenmez. Bölgede eski ip veya bilinmeyen dolgu varsa plan ertelenir, çünkü enerji o maddenin yerini değiştirebilir. His kaybı veya ağız köşesinde beklenmeyen çekilme olursa masajla düzeltilmez. Hekim Uzm. Dr. Yaşar Murat Çokay bu ayrımı muayenede yapar. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır.",
        ],
      },
    ],
    sources: [kaynak.aadLaser, kaynak.photo, kaynak.tanitim],
    faqs: [
      { question: "Cilt altı lazer ile yüzeysel lazer aynı bakım mıdır?", answer: "Hayır. Hedef doku farklıdır. Kabuk beklemek veya beklememek kişiye ve tekniğe göre değişir." },
      { question: "Şişlik hemen iner mi?", answer: "İlk günlerde ödem beklenebilir. Bu ödem, kalıcı sıkılık diye yorumlanmaz." },
      { question: "Hamam ve sauna aynı gün olur mu?", answer: "Genellikle ertelenir. Isı ödemi artırabilir. Süre, işlem çıkışında söylenir." },
      { question: "Güneş tamamen etkisiz midir?", answer: "Hayır. Giriş yerleri leke bırakacak kadar hassas olabilir. Gölge ve koruma konuşulur." },
      { question: "Kimlerde işlem ertelenir?", answer: "Gebelik, aktif enfeksiyon, taze bronzlaşma, kontrolsüz kanama eğilimi ve bazı ışığa duyarlı ilaçlarda ertelenir." },
      { question: "Marka adı üzerinden cihaz seçilir mi?", answer: "Hayır. Bu sayfa ticari cihaz adı kullanmaz. Seçim hekim değerlendirmesine aittir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/cilt-alti-subdermal-lazer`, title: "Cilt Altı (Subdermal) Lazer" },
      { href: `${blog}/yazilar/lazer-sonrasi-gunes/`, title: "Lazer Uygulaması Sonrası Güneşten Nasıl Korunulur?" },
      ortak,
    ],
  }),
  sayfa({
    slug: "ip-aski-etkisi-ne-kadar-surer",
    metaTitle: "İp Askı Etkisi Ne Kadar Sürer? | Yalova Rehberi",
    title: "İp Askı Uygulamasının Etkisi Ne Kadar Sürer?",
    description:
      "İp askı uygulamasının etkisi ne kadar sürer? Kaldırma etkisi geçicidir; süre kişiye ve ipe göre değişir. Eriyen ve erimeyen ip farkı, kimlere uygulanmaz.",
    keywords: ["ip askı etkisi ne kadar sürer", "ip askı sonrası", "eriyen ip askı"],
    introduction: [
      "İp askı uygulamasının kaldırma etkisi geçicidir; süre kişiye, dokuya ve kullanılan ip türüne göre değişir. Eriyen ve erimeyen ipler aynı takvimi paylaşmaz. Sistematik derlemeler kalıcı bir sonuç göstermez. Kimlere uygulanmayacağı muayenede belirlenir; bu metin genel bilgilendirmedir, tanı veya sonuç vaadi değildir.",
      "İp askı uygulamasının mekanik desteği, ipin erimesi ve dokunun verdiği yanıtla birlikte azalır. Sistematik bir derleme, askı dikişlerinin kalıcı bir kaldırma sağladığını göstermemiştir. Bu cümle, hiç etki olmadığı iddiası değil, sürenin vaade çevrilemeyeceği uyarısıdır.",
      "Eriyen ip ile erimeyen ip aynı takvimi paylaşmaz. Hangisinin konuşulacağı, yüz dokusu ve beklenti okunmadan seçilmez. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz ve boyun yumuşak dokusu",
      howPerformed: "Hekim, askı yönünü anatomiye göre planladıktan sonra yetkili ortamda uygular. Evde ip anlatılmaz.",
      preparation: "Kanama eğilimi, keloid ve bölgedeki dolgu kaydı sorulur.",
      followup: "İlk günlerde geniş mimik, yüzüstü yatış ve diş işlemi genellikle kısıtlanır. Süre taahhüdü verilmez.",
      contraindication: "Aktif enfeksiyon, gebelik, kontrolsüz kanama ve belirgin cerrahi gereksinimde ip askı ilk seçenek yapılmaz.",
    },
    sections: [
      {
        id: "derleme",
        title: "Derlemeler süreyi neden kilitlemez?",
        paragraphs: [
          "PMID 29369995 numaralı sistematik derleme, askı dikişlerinin hâlâ kaldırma sağlayıp sağlamadığını sorar. Çalışmaların yöntemi ve izlem süresi birbirinin aynı değildir. Bu nedenle sabit ay söylemi, derlemenin taşıyabileceğinden fazladır.",
          "Kısa izlemde görülen toparlanma, ödem ile mekanik desteğin toplamı olabilir. Ödem inince aynadaki fark azalır. Bu azalma, ipin koptuğu anlamına gelmeyebilir. Ayrımı hekim, hareketli yüz ile yapar. Fotoğraf filtresi karar ölçütü değildir.",
        ],
      },
      {
        id: "ip-turu",
        title: "Eriyen ip ile erimeyen ip aynı mıdır?",
        paragraphs: [
          "Eriyen materyal, vücut tarafından parçalanmak üzere tasarlanır. Parçalanma hızı ipin kimyasına ve kişinin dokusuna bağlıdır. Erimeyen materyal daha uzun kalabilir ve çıkarma ihtiyacı doğurabilir. Uzun kalmak, daha iyi bir sonuç demek değildir.",
          "İpin üzerindeki çentik, dokuya tutunma iddiası taşır. Tutunma her yüzde aynı yönde olmaz. Yüz asimetrisi varsa ip, asimetriyi büyütebilir. İki yana aynı sayıda ip şablonu güvenli bir plan değildir.",
        ],
      },
      {
        id: "sonrasi",
        title: "İlk hafta neden ayrı konuşulur?",
        paragraphs: [
          "Geniş gülümseme, sert çiğneme, yüzüstü uyku ve diş hekiminin uzun süre ağız açtırması, yeni ipin yönünü zorlayabilir. Bu kısıtların süresi ipin yerleştiği plana göre değişir. Ağrı kesiciyi kendiniz seçmeyin; bazı ilaçlar kanamayı artırır.",
          "Giriş yerinden ip ucu görünmesi, artan şişlik veya tek taraflı sinir benzeri ağrı beklenen bir çekilme hissi değildir. İpi kendiniz içeri itmeyin ve kesmeyin. Yerinden oynayan ip, enfeksiyon ve asimetri riskini büyütür.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Çok fazla deri fazlası olan yüzde ip, cerrahi germenin yerine konmaz. Gebelik, aktif enfeksiyon, kontrolsüz kanama, keloid eğilimi ve bölgede bilinmeyen dolgu işlemi erteleme nedenidir. İnce deride çentikler dışarıdan belli olabilir.",
          "Yakın zamanda cildi incelten bir ilaç kullanan kişide zamanlama ayrıca sorulur. Kaynak göstermeden her ilaca rağmen olur denmez. Emin olunmayan ilaç, işlemden önce listelenir. Çocuklarda estetik ip askı konuşulmaz.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Morarma, çekilme hissi, girinti, asimetri, enfeksiyon ve ipin yer değiştirmesi anılan etkilerdir. Sinir dalına yakın planda geçici his değişikliği de sorgulanır. Risk sıfırlanmaz ve yüzde olarak yazılmaz.",
          "Geç dönemde ipin bir ucunun ciltten görünmesi bildirilmiştir. Masajla yedirmek doğru müdahale değildir. Çıkarma kararı, ipin eriyip erimediğine göre değişir. Kendi kendine kesmek enfeksiyon kapısı açar.",
        ],
      },
      {
        id: "konusma",
        title: "Süre konuşması nerede biter?",
        paragraphs: [
          `${adres} adresindeki muayenede ayna, hareket ve deri kalınlığı birlikte okunur. Uzm. Dr. Yaşar Murat Çokay süre sözü vermez; ipin tipi ve yüzün cerrahiye daha yakın olup olmadığı ayrılır. Reddedilen işlem de bir sonuçtur.`,
          "Çınarcık hattında yaz düğünü için aynı hafta ip ve güneş planlanmamalıdır. Morluk ve ödem tören gününe denk gelebilir. Tarih, sosyal takvimden değil doku yanıtından konuşulur. İkinci görüş hakkı saklıdır.",
          "Eriyen ipin takvimi broşürdeki aya eşit olmak zorunda değildir. Ödem indiğinde ayna farkı azalabilir; bu, ipin başarısız olduğu ilanı değildir. Geniş esneme ve diş randevusu ilk günlerde ipin yönünü zorlayabilir. Görünen ip ucu evde içeri itilmez. Kayıt muayenehanededir ve süre telefonla kilitlenmez. Derleme, farklı iplerin izlem sürelerini tek aya indirgemez. Erimeyen materyal daha uzun kaldığı için çıkarma ihtiyacı doğurabilir; uzun kalmak daha iyi bir görünüm vaadi değildir. İnce deride çentik dışarıdan belli olabilir ve bu, işlem günü sürpriz bırakılmamalıdır. Keloid öyküsü olan yüzde ip ilk seçenek yapılmaz. Çınarcık'tan gelen kişi morluk inmeden düğün provasına çıkmamalıdır. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır. Boyun ile orta yüz aynı ip planını paylaşmaz. Çok fazla deri fazlası cerrahi görüşmeye aittir. İp, o görüşmenin yerine yazılmaz. İlk hafta şişlik inmeden ikinci bir askı eklenmez.",
          "Süre sorusu, hangi ipin seçildiğini bilmeden cevaplanmaz. Eriyen ve erimeyen materyal aynı ayı paylaşmaz. Ödem, mekanik destekten ayrı okunur. Görünen uç kesilmez. Diş hekimi randevusu taze iple aynı güne konmaz. Keloid ve enfeksiyon işlemi baştan durdurur. Bu ayrım Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki muayenede yapılır.",
        ],
      },
    ],
    sources: [kaynak.thread, kaynak.tanitim, kaynak.aadLaser],
    faqs: [
      { question: "İp askı kalıcı mıdır?", answer: "Hayır. Mekanik destek zamanla azalır. Sistematik derlemeler kalıcı kaldırma göstermez." },
      { question: "Herkese aynı ay sayısı söylenir mi?", answer: "Söylenmez. İpin materyali, yüz dokusu ve ödem süresi kişiden kişiye değişir." },
      { question: "İp cerrahi germenin yerine geçer mi?", answer: "Geçmez. Belirgin deri fazlasında cerrahi seçenek ayrıca konuşulmalıdır." },
      { question: "İp ucu görünürse ne yapılır?", answer: "Kendiniz itin veya kesmeyin. Görünen uç hekime bildirilir." },
      { question: "Kimlerde ertelenir?", answer: "Gebelik, aktif enfeksiyon, kontrolsüz kanama, keloid eğilimi ve bölgedeki bilinmeyen dolgu işlemi erteleme nedenidir." },
      { question: "Aynı gün diş tedavisi olur mu?", answer: "Uzun süre ağız açtıran diş işlemi ile taze ip aynı güne konmamalıdır." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/ip-aski`, title: "İp Askı" },
      { href: `${blog}/yazilar/sivi-yuz-germe-hacim-vermeden-sikilasma/`, title: "Sıvı Yüz Germe: Hacim Vermeden Sıkılaşma" },
      ortak,
    ],
  }),
  sayfa({
    slug: "lazer-sonrasi-gunes",
    metaTitle: "Lazer Sonrası Güneş Koruma | Yalova",
    title: "Lazer Uygulaması Sonrası Güneşten Nasıl Korunulur?",
    description:
      "Lazer sonrası güneş leke riskini artırabilir. Koruma; gölge, şapka ve hekimin önerdiği ürünle konuşulur.",
    keywords: ["lazer sonrası güneş", "lazer sonrası leke", "lazer kimlere uygulanmaz"],
    introduction: [
      "Lazer veya yoğun ışık sonrası cilt, işlem öncesine göre lekeye daha açıktır. Seçici fototermoliz, enerjinin bir hedefe yöneldiğini anlatır; hedefin çevresindeki cilt yine de iyileşme dönemindedir ve ultraviyole bu dönemi bozabilir.",
      "Korunma, tek bir ürün markasına indirgenmez. Gölge, şapka ve hekimin yazdığı bakım aynı çerçevenin parçalarıdır. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/NoninvasiveProcedure",
      bodyLocation: "Cilt",
      preparation: "Son bronzlaşma, ışığa duyarlı ilaç ve leke eğilimi işlem gününden önce sorulur.",
      followup: "İyileşme bitene kadar direkt güneşten kaçınılır. Kabuk yolunmaz.",
      contraindication: "Taze bronzlaşma, aktif enfeksiyon, gebelik ve bazı ışığa duyarlı ilaçlarda lazer ertelenir.",
    },
    sections: [
      {
        id: "neden",
        title: "Güneş iyileşen cilde neden ayrı etki eder?",
        paragraphs: [
          "PMID 6836297, lazer ışığının seçilen hedef tarafından emilmesini tarif eder. Hedef bir damar veya pigment olsa da çevre epidermis bir süre bariyerini tam tutmayabilir. Bu pencerede ultraviyole, yeni leke için uygun bir zemin yaratabilir. Akademi, lazer sonrası güneş korunmasını kamu anlatımında tutar.",
          "Korunma yalnızca yaz tatiline ait değildir. Yalova'da kışın sahil yansıması ve araç camı da doz alır. Hava kapalı diye ürünü bırakmak zayıf bir varsayımdır. Bulut, ultraviyoleyi sıfırlamaz.",
        ],
      },
      {
        id: "nasil",
        title: "Koruma hangi katmanlardan oluşur?",
        paragraphs: [
          "Birinci katman gölgedir: işlemli bölgeyi öğle güneşine çıkarmamak. İkinci katman fizik örtüdür: geniş kenarlı şapka. Üçüncü katman, hekimin cilt tipinize göre konuştuğu üründür. Ürün adı bu sayfada reklam edilmez. Açık yara üzerine gelişigüzel krem sürülmez.",
          "Kabuk varsa ürün seçimi değişir. Kabuğu koparmak leke ve iz riskini büyütür. Deniz, havuz ve terliyken ovuşturmak bariyeri açar. Termal tesisindeki buhar odası, taze lazer gününe eklenmez.",
        ],
      },
      {
        id: "leke",
        title: "Leke eğilimi olan ciltte ne değişir?",
        paragraphs: [
          "Melazma ve güneş lekesi olan yüzde lazer, lekeyi azaltmak için konuşulmuş olsa bile yanlış zamanlama lekeyi koyulaştırabilir. Cochrane melazma derlemesi, müdahalelerin kalıcı bir silme sağlamadığını ve yinelemenin yaygın olduğunu hatırlatır. Güneş korunması, işlemden bağımsız temel başlıktır.",
          "Koyu ten, açık tene göre farklı bir leke riski taşır. Bu, işlemin yapılamayacağı anlamına gelmez; enerji ve dalga boyu seçiminin daha dikkatli konuşulacağı anlamına gelir. Ten rengi, sosyal medyadaki bir ayara göre seçilmez.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Son günlerde solaryum veya yoğun güneş almış, cildi soyulan kişiye lazer ertelenir. Gebelik, aktif uçuk, açık yara ve bazı ışığa duyarlı ilaçlar da erteleme nedenidir. İlaç listesi eksikse plan kurulmaz.",
          "Keloid öyküsü veya işlem bölgesinde şüpheli bir lezyon varsa önce o lezyonun ne olduğu konuşulur. Leke sanılan bir alanı lazerle silmeye çalışmak tanı geciktirir. Çocuklarda estetik lazer bu sayfanın konusu değildir.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Kızarıklık, kabuk, geçici koyulaşma veya açılma, uçuk tetiklenmesi ve seyrek olarak yanık veya iz bildirilen etkilerdir. Güneş, koyulaşma riskini büyüten dış etkendir. Hepsi herkeste olmaz; hiçbiri imkânsız da değildir. Oran yazılmaz.",
          "Şiddetli ağrı, yaygın kabarcık veya hızla yayılan kızarıklık normal iyileşme diye izlenmez. Aynı gün haber verilir. Evde asit veya başka bir lazer seansı eklenmez.",
        ],
      },
      {
        id: "yalova-gunes",
        title: "Sahil ilçelerinde saat neden önemlidir?",
        paragraphs: [
          `${adres} adresinden çıkış, Çınarcık sahiline öğle güneşiyle devam etmemelidir. Minibüs camı tam koruma sayılmaz. Randevu, gölgeye dönebileceğiniz bir saate konursa leke konuşması daha gerçekçi olur. Bu, lekenin olmayacağı vaadi değildir.`,
          "Uzm. Dr. Yaşar Murat Çokay, işlem türüne göre korunma süresini yüzünüze göre söyler. Komşunun bir haftalık listesi sizin listeniz değildir. Yaz düğünü ile lazer aynı haftaya sıkışıyorsa tarih ertelenir.",
          "Şapka, çene altını da tutacak kadar geniş olmalıdır. Açık kabuk üzerine market ürünü sürülmez. Araçta yan cam doz almaya devam eder. Kapalı hava, sahil yansımasını sıfırlamaz. Koruma ürünü bir aile üyesinden ödünç alınmaz; cilt ve işlem derinliği aynı evde bile değişir. Koyulaşma olursa yeni bir asit katmanı eklenmez, hekime sorulur. Melazmada yineleme yaygındır; işlem, güneşin dik olduğu haftaya konmaz. Solaryumdan yeni çıkmış ciltte lazer ertelenir. Şüpheli, sınırı değişen bir leke peeling ile silinmez. Kabuk koparılmaz. Çınarcık minibüsünün camı tam koruma sayılmaz. Muayenehane Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir ve korunma süresi telefonla ezberletilmez. Işığa duyarlı ilaç kullanılıyorsa liste eksik bırakılmaz. Gebelikte birçok lazer ertelenir. Uçuk aktifken işlem yapılmaz.",
          "Koruma üç katmandır: gölge, şapka ve hekimin söylediği ürün. Marka reklam edilmez. Kabuk koparılmaz. Havuz ve hamam taze kabuk varken ertelenir. Koyulaşma olursa evde asit eklenmez. Şüpheli leke silinmez. Bu çerçeve Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki çıkış notuyla kişiselleşir.",
        ],
      },
    ],
    sources: [kaynak.photo, kaynak.aadLaser, kaynak.melasma, kaynak.tanitim],
    faqs: [
      { question: "Lazerden sonra güneş hemen serbest midir?", answer: "Hayır. İyileşme döneminde direkt güneş lekeyi koyulaştırabilir. Süre, işlem türüne göre söylenir." },
      { question: "Kapalı havada korunmaya gerek var mıdır?", answer: "Evet, bulut ultraviyoleyi sıfırlamaz. Sahil yansıması da doz alır." },
      { question: "Kabuk koparılır mı?", answer: "Koparılmaz. Kabuğu zorlamak leke ve iz riskini artırır." },
      { question: "Bronz tenle lazer yapılır mı?", answer: "Taze bronzlaşmada işlem genellikle ertelenir. Ten rengi, enerji seçimini değiştirir." },
      { question: "Havuz aynı gün olur mu?", answer: "Açık yara veya taze kabuk varken havuz ve hamam ertelenir." },
      { question: "Güneş ürünü her yaranın üzerine sürülür mü?", answer: "Açık yara üzerine gelişigüzel ürün sürülmez. Hangi ürünün ne zaman kullanılacağı çıkışta söylenir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/lazer`, title: "Lazer Uygulamaları" },
      { href: `${blog}/yazilar/cilt-alti-lazer-sonrasi/`, title: "Cilt Altı Lazer Uygulaması Sonrası Nelere Dikkat Edilir?" },
      ortak,
    ],
  }),
  sayfa({
    slug: "sacta-prp-kac-seans",
    metaTitle: "Saçta PRP Uygulaması Kaç Seans Planlanır?",
    title: "Saçta PRP Uygulaması Kaç Seans Planlanır?",
    description:
      "Saçta PRP için standart seans sayısı yoktur. Önce dökülmenin nedeni ayrılır. Sabit kür vaadi kurulmaz.",
    keywords: ["saçta PRP kaç seans", "PRP saç sonrası", "PRP saç kimlere uygulanmaz"],
    introduction: [
      "Saçta plateletten zengin plazma, yani PRP, kişinin kendi kanından ayrılan bir kısmın saçlı deriye verilmesidir. Kaç seans konuşulacağı, dökülmenin nedeni bilinmeden yazılan bir kür sayısı değildir.",
      "PMID 29457014 numaralı derleme, PRP'nin olası etki yollarını sınıflar; herkese aynı seans şeması koymaz. Cochrane saç derlemesi de tek bir enjeksiyon takvimi dayatmaz. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Saçlı deri",
      howPerformed: "Kan alma ve ayırma işleminden sonra, hekim uygun bulursa saçlı deriye uygulanır. Evde kan ürünü hazırlanmaz.",
      preparation: "Demir, tiroit, ilaç ve dökülme öyküsü seans sayısından önce sorulur.",
      followup: "Seans aralığı yanıt ve tahammüle göre konuşulur. Sabit paket yoktur.",
      contraindication: "Trombosit düşüklüğü, aktif saçlı deri enfeksiyonu, bazı kan hastalıkları ve gebelikte ertelenir.",
    },
    sections: [
      {
        id: "neden-once",
        title: "Seans sayısından önce hangi neden ayrılır?",
        paragraphs: [
          "Telogen dökülme, androgenetik incelme, yama şeklinde alanlar, tiroit, demir eksikliği ve bazı ilaçlar aynı fotoğrafta seyrelme diye görünebilir. PRP, demir eksikliğinin yerine konmaz. Eksik bir tetkiki enjeksiyonla kapatmak, nedeni yerinde bırakır.",
          "Cochrane derlemesi, kadın tipi dökülmede incelenen müdahalelerin kanıt düzeyinin başlık başlık değiştiğini gösterir. Bu, PRP'nin hiç konuşulamayacağı anlamına gelmez; seans sayısının bilimde kilitli olmadığı anlamına gelir.",
        ],
      },
      {
        id: "aralik",
        title: "Aralık neden kişide değişir?",
        paragraphs: [
          "Kanın platelet içeriği, saçlı derinin enfeksiyonu ve dökülmenin hızı aynı değildir. Bir kişide birkaç görüşme konuşulurken diğerinde hiç uygulanmaması mümkün olmalıdır. Sayı, satış paketinden değil bulgudan çıkar.",
          "Yanıt, ikinci seanstan önce ayna ile ilan edilmez. Saç döngüsü aylar sürer. Erken fotoğraf, yeni çıkan teli değil ışığı gösterir. İzlem sonuç vaadi taşımaz.",
        ],
      },
      {
        id: "sonrasi",
        title: "Seans günü saçlı deri nasıl korunur?",
        paragraphs: [
          "Aynı gün sert yıkama, havuz, sauna ve boya genellikle ertelenir. Giriş yerleri açıkken kirli tarak ve paylaşılan bone enfeksiyon kapısıdır. Ağrı ve küçük nokta kanamaları görülebilir. Yaygın şişlik, ateş veya akıntı beklenmez.",
          "Aspirin gibi plateleti etkileyen ilaçlar, işlemin mantığını değiştirebilir. İlaç, saç randevusu için gizlenmez ve hekim sormadan kesilmez. Bitkisel ürünler de listeye yazılır.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Trombosit sayısı düşük olan, aktif kafa derisi enfeksiyonu bulunan ve bazı kan hastalıkları olan kişilerde PRP ertelenir. Gebelikte saç için PRP rutin bir seçenek olarak sunulmaz. Kanser tedavisi sırasında dökülme, onkoloji ekibi olmadan eklenmez.",
          "Tamamen kapanmış bir alanda olmayan kökten saç beklemek gerçekçi değildir. Bu ayrım muayenede yapılır. Uygulanmayacak saçlı deri açıkça söylenir. Çocuklarda bu sayfa uygunluk iddiası taşımaz.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Kan alma yerinde morarma, saçlı deride hassasiyet, baş ağrısı ve seyrek enfeksiyon bildirilebilecek etkilerdir. Başkasının kanı kullanılmaz. Cihazın kapalı sistem olup olmadığı işlem öncesi anlatılır.",
          "Bayılma, kan almaya bağlı bir tepki olabilir. Aç ve uykusuz gelmek bu ihtimali artırır. İşlem, acil müdahale imkânı olmayan bir ortamda yapılmaz.",
        ],
      },
      {
        id: "konum",
        title: "Sayı nerede konuşulur?",
        paragraphs: [
          `${adres} adresinde önce dökülmenin öyküsü, sonra gerekirse tetkik, en son uygunsa PRP konuşulur. Uzm. Dr. Yaşar Murat Çokay seans paketini peşin kilitlemez. Uygulanmayacak kişiye bir deneyelim denmez.`,
          "Aynı güne hem uzun tetkik turu hem kan ürünü sıkıştırmak bayılma riskini büyütür. Plan iki zamana bölünebilir. Aralık uzarsa bu, başarısızlık ilanı değildir; saç döngüsü ve laboratuvar bulgusu aralığı açabilir.",
          "Seans sayısı sosyal çevredeki bir kürle eşitlenmez. Demir veya tiroit eksikliği dururken enjeksiyon o eksiği kapatmaz. Başkasının plazması kullanılmaz. Ateş, akıntı veya yaygın şişlik aynı gün sorulur. Kayıt muayenehanededir ve sayı telefonla kilitlenmez. Ertesi günkü ayna, saç döngüsünü göstermez. Cochrane derlemesi tek bir enjeksiyon şeması koymaz. Tamamen kapanmış alanda olmayan kökten saç beklemek gerçekçi değildir ve bu ayrım muayenede söylenir. Aç ve uykusuz gelmek bayılma ihtimalini artırır. Aynı gün boya, havuz ve sauna ertelenir. Gebelikte saç için PRP rutin seçenek olarak sunulmaz. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır. Trombosit düşüklüğü ve aktif kafa derisi enfeksiyonu seansı kapatır. Onkoloji tedavisi sürerken ekleme, o ekibin bilgisi olmadan yapılmaz. Platelet işlevini değiştiren ilaç gizlenmez ve saç randevusu için bırakılmaz. Aralık uzaması başarısızlık ilanı değildir.",
          "Kaç seans sorusu, dökülmenin adı konmadan cevaplanmaz. Demir, tiroit ve ilaç listesi enjeksiyondan önce gelir. Kendi kanı dışında plazma kullanılmaz. Sabit kür satılmaz. Saç döngüsü aylar sürdüğü için ertesi günkü ayna karar ölçütü değildir. Bayılma riski için aç ve uykusuz gelinmez. Değerlendirme Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresinde randevu ile yapılır. Aktif saçlı deri enfeksiyonu ve trombosit düşüklüğü seansı kapatır. Onkoloji tedavisi sürerken ekleme o ekibin bilgisi olmadan yapılmaz.",
        ],
      },
    ],
    sources: [kaynak.prp, kaynak.cochraneHair, kaynak.tanitim],
    faqs: [
      { question: "Saçta PRP için sabit seans sayısı var mıdır?", answer: "Yoktur. Sayı, dökülmenin nedenine ve kişisel yanıta göre konuşulur. Paket kilidi kurulmaz." },
      { question: "Demir eksikliğinde PRP ilk adım mıdır?", answer: "Hayır. Eksik bir neden düzeltilmeden enjeksiyon o nedenin yerine geçmez." },
      { question: "Başkasının plazması kullanılır mı?", answer: "Hayır. PRP, işlemin yapıldığı kişinin kendi kanından hazırlanır." },
      { question: "Aynı gün saç boyanır mı?", answer: "Genellikle ertelenir. Giriş yerleri kapanmadan boya ve havuz konuşulmaz." },
      { question: "Kimlerde ertelenir?", answer: "Trombosit düşüklüğü, aktif saçlı deri enfeksiyonu, bazı kan hastalıkları ve gebelikte ertelenir." },
      { question: "Ertesi gün ayna sonucu gösterir mi?", answer: "Göstermez. Saç döngüsü aylar sürer. Erken fotoğraf sonuç ölçütü değildir." },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/sac-dokulmesi-tedavisi`, title: "Saç Dökülmesi Tedavisi" },
      { href: `${blog}/yazilar/sac-dokulmesinde-mezoterapi-prp/`, title: "Saç Dökülmesinde Mezoterapi ve PRP" },
      { href: `${clinic}/bolgeler/ciftlikkoy`, title: "Çiftlikköy'de Medikal Estetik ve Bütüncül Sağlık Hizmeti" },
    ],
  }),
];
