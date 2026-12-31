import type { ClusterContent, ExternalSource } from "./types";

const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";
const updated = "2026-12-24";

const kaynak = {
  getat: {
    title: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği",
    publisher: "T.C. Sağlık Bakanlığı / mevzuat.gov.tr",
    url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20995&MevzuatTur=7&MevzuatTertip=5",
  },
  tanitim: {
    title: "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği",
    publisher: "T.C. Resmî Gazete, 12.11.2025",
    url: "https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-3.htm",
  },
  cupping: {
    title: "Cupping",
    publisher: "National Center for Complementary and Integrative Health",
    url: "https://www.nccih.nih.gov/health/cupping",
  },
  cuppingReview: {
    title: "Cupping Therapy: An Overview from a Modern Medicine Perspective",
    publisher: "Journal of Acupuncture and Meridian Studies / PMID 29436369",
    url: "https://pubmed.ncbi.nlm.nih.gov/29436369/",
  },
  whoTci: {
    title: "Traditional, Complementary and Integrative Medicine",
    publisher: "World Health Organization",
    url: "https://www.who.int/health-topics/traditional-complementary-and-integrative-medicine",
  },
  whoAcupuncture: {
    title: "WHO benchmarks for the practice of acupuncture",
    publisher: "World Health Organization",
    url: "https://www.who.int/publications/i/item/978-92-4-001688-0",
  },
  whoStrategy: {
    title: "Global traditional medicine strategy 2025–2034",
    publisher: "World Health Organization",
    url: "https://www.who.int/publications/i/item/9789240113176",
  },
  acupuncture: {
    title: "Acupuncture: Effectiveness and Safety",
    publisher: "National Center for Complementary and Integrative Health",
    url: "https://www.nccih.nih.gov/health/acupuncture-effectiveness-and-safety",
  },
  ozoneReview: {
    title:
      "Medical ozone: mechanisms, biological effects and clinical evidence—a narrative review",
    publisher: "Frontiers in Medicine / PMID 42292274",
    url: "https://pubmed.ncbi.nlm.nih.gov/42292274/",
  },
  ozoneUmbrella: {
    title:
      "Effectiveness and Safety of Ozone Therapy in Humans: An Umbrella Review of Systematic Reviews with Meta-Analyses of Randomized Clinical Trials",
    publisher: "Medical Sciences / PMID 42346828",
    url: "https://pubmed.ncbi.nlm.nih.gov/42346828/",
  },
  ozoneSafety: {
    title: "The Potential Toxicity of Ozone: Side Effects and Contraindications of Ozonetherapy",
    publisher: "PMC7498876",
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7498876/",
  },
  nindsMecfs: {
    title: "ME/CFS (Myalgic Encephalomyelitis/Chronic Fatigue Syndrome)",
    publisher: "National Institute of Neurological Disorders and Stroke",
    url: "https://www.ninds.nih.gov/health-information/disorders/mecfs-myalgic-encephalomyelitischronic-fatigue-syndrome",
  },
  fibro: {
    title: "Fibromyalgia: In Depth",
    publisher: "National Center for Complementary and Integrative Health",
    url: "https://www.nccih.nih.gov/health/fibromyalgia-in-depth",
  },
} satisfies Record<string, ExternalSource>;

function sayfa(input: Omit<ClusterContent, "lastUpdated">): ClusterContent {
  return { ...input, lastUpdated: updated };
}

export const clusters: ClusterContent[] = [
  sayfa({
    slug: "hacamat-oncesi-hazirlik",
    metaTitle: "Hacamat Öncesi Hazırlık Rehberi | Yalova",
    title: "Hacamat Öncesi Hazırlık: Beslenme, İlaç Bildirimi ve Hekim Değerlendirmesi",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Hacamat öncesinde beslenme, ilaç ve bitkisel ürün bildirimi ile hekim değerlendirmesi nasıl konuşulur? Genel bilgilendirme; tanı veya sonuç vaadi içermez.",
    keywords: [
      "hacamat öncesi hazırlık",
      "hacamat öncesi beslenme",
      "hacamat öncesi ilaç bildirimi",
      "yalova hacamat değerlendirme",
    ],
    introduction: [
      "Hacamat öncesi hazırlık, evde uygulanacak bir işlem tarifi değildir. Hazırlık; öykünün, kullanılan ilaçların, beslenme düzeninin ve cilt durumunun hekimle açık konuşulmasıdır. Uzm. Dr. Yaşar Murat Çokay olarak Yalova Merkez'deki muayenehanede bu sırayı, uygulamanın kendisinden önce tutarım. Amaç, kişinin güvenlik sınırını görmesi ve acele bir randevu dayatılmamasıdır.",
      "Ulusal Tamamlayıcı ve Bütünleştirici Sağlık Merkezi (NCCIH), kupa uygulamasında kuru ve yaş biçimleri ayırır; kanla temas edebilen malzemenin kişiden kişiye sterilize edilmeden kullanılmasının kan yoluyla bulaşan hastalık riski taşıdığını belirtir. Bu uyarı, hazırlığın hijyen ve kayıt ile başladığını gösterir. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Hekimin muayenede seçtiği cilt bölgeleri",
      howPerformed:
        "Hekim değerlendirmesi ve bilgilendirilmiş rıza sonrasında, yetkili sağlık ortamında konuşulan tıbbi bir uygulamadır. Evde uygulama anlatılmaz.",
      preparation:
        "İlaç ve bitkisel ürün listesi, beslenme, gebelik, kanama öyküsü, cilt durumu ve önceki uygulamalar görüşmede sorulur.",
      followup:
        "İşlem sonrası bakım ve erken uyarı bulguları aynı gün anlatılır. Kişisel talimat hekimden gelir.",
      contraindication:
        "Anemi, kanama eğilimi, aktif cilt enfeksiyonu, gebelik ve bazı ilaçlar planı durdurabilir. Kesin dışlama muayeneye aittir.",
    },
    sections: [
      {
        id: "degerlendirme",
        title: "Hacamat öncesi hekim değerlendirmesi neden ilk adımdır?",
        paragraphs: [
          "Hacamat, geleneksel kullanım öyküsü uzun bir uygulamadır; yine de tıbbi bir eylemdir. İlk görüşmede şikâyetin ne zamandır sürdüğü, hangi hekimlerin görüldüğü, hangi tetkiklerin yapıldığı ve günlük işlevin nasıl etkilendiği sorulur. Bu sorular, uygulamanın konuşulup konuşulmayacağını belirler. Tanısı konmamış bir tablo varken yalnızca kupa istemek, ilgili hekimlik alanını ertelemek anlamına gelebilir.",
          "28 Nisan 2026 tarihli ve 33237 sayılı Resmî Gazete'de yayımlanan Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği, uygulamaların diğer tıbbi tedavileri aksatacak veya geciktirecek biçimde yapılamayacağını yazar. Aynı metin, uygulamanın mevcut tedavinin alternatifi değil tamamlayıcısı olduğunun kişiye açık anlatılmasını ister. Hazırlık, bu cümlenin muayene odasında kurulmasıdır.",
          "Değerlendirme sırasında cilt bütünlüğü, yakın zamanda geçirilmiş işlem, ateşli dönem ve genel halsizlik de bakılır. Laboratuvar ihtiyacı varsa bu, uygulamadan önce konuşulur. Kan sayımı veya pıhtılaşma ile ilgili bir şüphe, 'şimdilik erteleyelim' kararını doğurabilir. Erteleme, hizmetin eksikliği değil güvenlik kararıdır.",
        ],
      },
      {
        id: "beslenme",
        title: "Beslenme ve sıvı düzeni nasıl konuşulur?",
        paragraphs: [
          "Hacamat öncesi beslenme için herkese aynı saat veya aynı menü yazılmaz. Görüşmede son öğünün zamanı, aşırı aç veya aşırı tok gelip gelinmediği, sıvı alımı ve alkol kullanımı sorulur. Amaç, işlem sırasında baş dönmesi veya ani halsizlik riskini azaltacak sakin bir zemin bırakmaktır. Kişi kendi başına oruç veya aşırı kısıtlama denemez; talimat hekimden gelir.",
          "Bazı kişiler işlem gününü 'temizlik diyeti' ile karıştırır. Vücudun atık yönetimi böbrek, karaciğer ve solunum ile yürür; kupa uygulaması bu organların yerine geçmez. Bu nedenle hazırlık, bir slogan etrafında değil, kişinin o günkü genel durumu etrafında kurulur. Diyabet, tansiyon veya mide yakınması olanlarda öğün düzeni ilgili hekimin planını bozmayacak biçimde konuşulur.",
          "Yalova dışından gelenlerde yolculuk, açlık ve susuzluk aynı güne binebilir. Feribot veya uzun araç yolundan sonra aynı saat içinde uygulama dayatılmayabilir. Hazırlık, ulaşım yorgunluğunu da hesaba katar. Kişi, randevu saatinden önce su içip içemeyeceğini ve hafif bir öğünün uygun olup olmadığını hekime sorar; internetteki genel listeler kişisel talimat yerine geçmez.",
        ],
      },
      {
        id: "ilac",
        title: "İlaç ve bitkisel ürün bildirimi neden zorunludur?",
        paragraphs: [
          "Kan sulandırıcılar, antiagreganlar, bazı ağrı kesiciler ve bağışıklığı baskılayan ilaçlar, cilt bütünlüğünün konuşulduğu bir uygulamada riski değiştirir. Hekim onayı olmadan ilaç kesilmez. İlacı gizlemek, morarma ve kanama riskini görünmez kılar. Reçetesiz ürünler, vitaminler ve bitkisel karışımlar da listeye yazılır; 'doğal' olan her şey risksiz sayılmaz.",
          "PMID 29436369 numaralı derleme, kupa uygulamasında kan sulandırıcı kullanımı, anemi, gebelik ve akut enfeksiyonu göreli dışlama başlıkları arasında anar. Bu liste kapalı değildir. Hekim, kişinin kendi ilaç kutusunu ve son aylardaki doz değişikliklerini görmek ister. Yakın zamanda kan bağışı, başka bir yaş kupa seansı veya cerrahi girişim de aralığı etkileyebilir.",
          "Kişi, ilacını 'zararsızdır' diye sınıflandırıp görüşmeden çıkaramaz. Tansiyon, şeker, tiroit veya psikiyatrik ilaçlar da genel durumu etkiler. Hazırlığın dürüst yanı, listenin eksiksiz gelmesidir. Eksik liste ile başlanan bir plan, işlem günü durdurulabilir. Bu durdurma, kişinin aleyhine değil lehinedir.",
        ],
      },
      {
        id: "cilt-hijyen",
        title: "Cilt, hijyen ve ortam nasıl hazırlanır?",
        paragraphs: [
          "Uygulama bölgesinde yara, aktif egzama, sedef alevlenmesi, yanık veya enfeksiyon varsa plan ertelenir. NCCIH, kupanın geçici cilt izi bıraktığını, yanık, enfeksiyon ve kalıcı renk değişikliği gibi istenmeyen etkilerin bildirildiğini yazar. Bu nedenle cilt, işlemden önce bakılır; kişi de kendi gördüğü kızarıklık veya kaşıntıyı saklamaz.",
          "Hijyen, kişinin evde kupa kaynatması değildir. Tek kullanımlık malzeme, cilt temizliği, atık ayrımı ve ortam düzeni sağlık tesisinin yükümlülüğüdür. 2026 GETAT yönetmeliği, uygulamaların enfeksiyon kontrol programına uygun yürütülmesini ve rıza formunun riskleri anlatacak biçimde düzenlenmesini ister. Anlaşılmayan onam, onam sayılmaz.",
          "Kişi, uygulayıcının yetkisini ve ortamın niteliğini sorma hakkına sahiptir. Ev, iş yeri veya yetkisiz ortam bu yazının konusu değildir ve önerilmez. Hijyen ile zaman baskısı çatışırsa zaman baskısı kaybeder. Termal sezon veya hafta sonu yoğunluğu, malzeme ve temizlik ritmini bozmak için gerekçe olamaz.",
        ],
      },
      {
        id: "beklenti",
        title: "Beklenti ve rıza nasıl netleşir?",
        paragraphs: [
          "Hazırlığın bir parçası da beklentiyi ölçmektir. 'Tek seansta bitsin' isteği ile 'ağrı yükümü yönetmeme destek olsun' isteği aynı plan değildir. Kanıt düzeyi abartılmaz. NCCIH, kupa araştırmalarının çoğunun düşük nitelikli olduğunu ve ağrı dışında yeterli yüksek nitelikli kanıt bulunmadığını belirtir. Kişi bu sınırı bilerek karar vermelidir.",
          "Rıza formunda yöntemin ne olduğu, ne olmadığı, olası istenmeyen etkiler ve alternatifler sade dille yer alır. Kişi soru sormadan imza atmaya zorlanmaz. İkinci görüş hakkı saklıdır. Bu yazı başka bir hekimin planını kapatmaz. Uygun olmayan talep reddedilebilir; ret, güvenlik kararıdır.",
          "Hacamat, mevcut ilaçların veya ilgili branş takibinin yerine konmaz. Bütüncül planda bir destek katmanı olarak konuşulabilir veya hiç uygun olmayabilir. Seans sayısı baştan kilitlenmez. Yanıt, tahammül ve günlük işlev izlenerek sonraki adım konuşulur.",
        ],
      },
      {
        id: "yalova",
        title: "Yalova'da hacamat öncesi süreç nasıl işler?",
        paragraphs: [
          `Değerlendirme ${adres} adresindeki muayenehanede randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Telefonla 'uygunsunuz' denmez; öykü ve muayene görülmeden plan kurulmaz. Çınarcık, Termal veya şehir dışından gelenlerde yol süresi, kontrol ihtiyacı ve aynı gün işe dönüş birlikte konuşulur.`,
          "İlgili klinik sayfalarında hacamat ve GETAT çerçevesi ayrıca anlatılır. Bu yazı o sayfaların yerine geçmez; hazırlık sorularını derinleştirir. Kuru ve yaş kupa ayrımı veya işlem sonrası dikkat gibi komşu başlıklar, hazırlığın devamıdır. Kişi, randevuya ilaç listesi, varsa son tahliller ve önceki uygulama notlarıyla gelir.",
          "12 Kasım 2025 tarihli tanıtım çerçevesi, bu metinde sonuç vaadi ve üstünlük iddiası kurulmamasını gerektirir. Hazırlık sorusunun dürüst yanıtı şudur: önce hekim değerlendirmesi, sonra uygunluk, ardından rıza. Uygulama kararı metinden değil muayeneden çıkar.",
        ],
      },
    ],
    sources: [kaynak.cupping, kaynak.cuppingReview, kaynak.getat, kaynak.whoTci],
    faqs: [
      {
        question: "Hacamat öncesi aç mı gelinir?",
        answer:
          "Herkese aynı kural yazılmaz. Öğün ve sıvı düzeni hekim değerlendirmesinde konuşulur. Kişi kendi başına aşırı açlık veya kısıtlama denemez.",
      },
      {
        question: "Kan sulandırıcı kullanıyorsam ne yapmalıyım?",
        answer:
          "İlaç hekime söylenir ve ilgili hekim onayı olmadan kesilmez. Gizlemek kanama riskini değiştirir. Plan ertelenebilir.",
      },
      {
        question: "Bitkisel ürünleri bildirmek gerekir mi?",
        answer:
          "Evet. Reçetesiz ve bitkisel ürünler de listeye yazılır. Doğal olan her ürün risksiz kabul edilmez.",
      },
      {
        question: "Hazırlık evde kupa uygulamak mıdır?",
        answer:
          "Hayır. Bu sayfa evde uygulama anlatmaz. Hazırlık; öykü, ilaç bildirimi, cilt değerlendirmesi ve rızadır.",
      },
      {
        question: "İlk görüşmede uygulama yapılır mı?",
        answer:
          "Her zaman değil. Uygunluk netleşmeden işlem açılmayabilir. Karar muayeneye aittir.",
      },
      {
        question: "Bu yazı kişisel hazırlık planı mıdır?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Plan yüz yüze değerlendirmeden sonra konuşulur.",
      },
    ],
    outgoing: [
      {
        href: `${clinic}/hizmetler/hacamat`,
        title: "Yalova hacamat: hacamat nedir ve hekim değerlendirmesi",
      },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      {
        href: `${blog}/yazilar/hacamat-nedir-bilimsel-perspektif/`,
        title: "Hacamat Nedir? Bilimsel Perspektif",
      },
      {
        href: `${clinic}/getat/hacamat-sonrasi-dikkat`,
        title: "Hacamat Sonrası Nelere Dikkat Edilir?",
      },
      {
        href: `${clinic}/getat/kuru-yas-hacamat-farki`,
        title: "Kuru Hacamat ile Yaş Hacamat Arasındaki Fark Nedir?",
      },
    ],
  }),
  sayfa({
    slug: "hacamat-kimlere-uygulanmaz",
    metaTitle: "Hacamat Kimlere Uygulanmaz? | Yalova",
    title: "Hacamat Kimlere Uygulanmaz? Tıbbi Dışlama Ölçütleri ve Güvenlik",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Hacamatın kimlerde ertelenebileceği, kanama, anemi, gebelik ve cilt güvenliği açısından genel bilgilendirme. Tanı veya sonuç vaadi içermez.",
    keywords: [
      "hacamat kimlere uygulanmaz",
      "hacamat kontrendikasyon",
      "hacamat güvenlik",
      "yaş kupa dışlama ölçütleri",
    ],
    introduction: [
      "Hacamatın kimlere uygulanmayacağı, kimlere konuşulabileceğinden daha önce okunmalıdır. Dışlama listesi korkutmak için değil, zarar vermemek için vardır. Uzm. Dr. Yaşar Murat Çokay olarak Yalova Merkez'de uygunluk sorusunu, teknik ayrıntıdan önce tutarım. Anemi, kanama eğilimi, gebelik ve aktif enfeksiyon sık anılan duraklatma nedenleridir; liste kapalı değildir.",
      "NCCIH, kupa uygulamasında yanık, enfeksiyon, iz ve nadir ciddi olayların bildirildiğini; kanla kirlenen malzemenin sterilize edilmeden paylaşılmasının hepatit B ve C gibi hastalıkları yayabileceğini yazar. Bu güvenlik çerçevesi, 'herkese yapılır' cümlesini kapatır. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Cilt; uygulama yeri hekim muayenesinde seçilir",
      howPerformed:
        "Uygunluk hekim değerlendirmesiyle konuşulur. Evde veya yetkisiz ortamda uygulama anlatılmaz.",
      preparation: "Kanama öyküsü, ilaçlar, gebelik, cilt durumu ve kronik hastalıklar sorulur.",
      followup: "Beklenmeyen kanama, ateş veya yayılan kızarıklık aynı gün bildirilir.",
      contraindication:
        "Anemi, kanama bozukluğu, aktif cilt enfeksiyonu, gebelik ve bazı kronik hastalıklarda işlem ertelenir veya yapılmaz.",
    },
    sections: [
      {
        id: "neden-dislama",
        title: "Dışlama ölçütleri neden uygulamanın parçasıdır?",
        paragraphs: [
          "Geleneksel yaygınlık, her kişide güvenli olduğu anlamına gelmez. Hacamat, özellikle yaş biçimde cilt bütünlüğünü ve kanamayı ilgilendirir. Bu yüzden uygunluk, kişinin isteğinden bağımsız bir hekim kararıdır. İstek tek başına gerekçe olmaz. Kontrolsüz kronik hastalık veya ateşli dönemde acele uygulama önerilmez.",
          "PMID 29436369, kupa için damar, sinir, açık yara, cilt lezyonu ve varis üzerine doğrudan uygulamayı sakıncalı bölgeler arasında sayar. Aynı derleme, organ yetmezliği, hemofili ve bazı ciddi tabloları mutlak dışlama tartışmasına alır; kan sulandırıcı, gebelik, anemi ve akut enfeksiyonu göreli sınır olarak anar. Bu sayfa o listeyi ezberletmez; hekimin öyküye göre genişlettiğini anlatır.",
          "Dışlama kararı, kişinin 'başka yerde yapılmıştı' demesiyle kalkmaz. Önceki uygulama, yeni bir seansın otomatik onayı değildir. Kayıt yoksa veya koşullar değiştiyse plan yeniden kurulur. Güvenlik, tekrarlayan işlemlerde de ilk sorudur.",
        ],
      },
      {
        id: "kan-anemi",
        title: "Anemi ve kanama eğiliminde neden durulur?",
        paragraphs: [
          "Yaş kupa, kan kaybı ile ilişkilidir. NCCIH, tekrarlayan yaş kupa sonrası kansızlık bildirimlerini nadir ciddi etkiler arasında anar. Halsizlik, solukluk, çarpıntı veya bilinen düşük hemoglobin varken işlem konuşulmadan önce durulur. Kan sayımı gerekip gerekmediğine hekim karar verir; kişi kendi tahlilini değerlendirip 'normaldir' diyerek plan açmaz.",
          "Kanama bozukluğu, kolay morarma, diş eti kanaması veya yakın zamanda geçirilmiş kanama öyküsü gizlenmez. Kan sulandırıcı veya antiagregan kullanımında risk değişir. İlaç, ilgili hekim olmadan kesilmez. Kesilmeden yapılacak bir uygulama, kanamayı uzatabilir. Bu nedenle ilaç listesi, dışlama ölçütünün parçasıdır.",
          "Yakın zamanda kan bağışı, cerrahi veya başka bir kan kaybettiren işlem de aralığı etkiler. Vücut toparlanmadan yeni bir yük eklenmez. Bu, takvim dayatmak değil, fizyolojik sınırı görmektir.",
          "Demir eksikliği, ağır adet kanaması veya kronik hastalık anemisi olan kişide yorgunluk zaten vardır. Bu yorgunluğu kupa ile 'açmak' düşüncesi, altta yatan nedeni geciktirebilir. Hekim, önce kan tablosunu ve ilgili branş kaydını görmek ister. Uygunluk, halsizliğin kendisiyle değil, kan güvenliğiyle kurulur.",
        ],
      },
      {
        id: "gebelik-cocuk",
        title: "Gebelik, lohusalık ve çocuklarda eşik neden yüksektir?",
        paragraphs: [
          "Gebelik ve lohusalık döneminde hacamat rutin bir seçenek olarak sunulmaz. Kan hacmi, demir durumu ve enfeksiyon riski bu dönemde ayrı okunur. Emzirme de otomatik onay değildir. Karar, bu dönemler dışında ve kadın hastalıkları takibiyle çelişmeyecek biçimde yeniden değerlendirilir.",
          "Çocuklarda eşik daha yüksektir. Büyüme, kan hacmi ve rıza kapasitesi yetişkinle aynı değildir. Bu yazı çocuklara uygulama önermez. Aile, 'geleneksel olarak yapılır' gerekçesiyle hekim değerlendirmesini atlayamaz.",
          "Adet dönemi, bazı kaynaklarda göreli erteleme başlığı olarak geçer. Bu, her kişide aynı yasak listesi değildir; hekim öyküye göre karar verir. Kişi, bu bilgiyi saklayarak randevu almamalıdır.",
        ],
      },
      {
        id: "cilt-enfeksiyon",
        title: "Cilt hastalığı ve enfeksiyon planı nasıl durdurur?",
        paragraphs: [
          "Aktif cilt enfeksiyonu, açık yara, yanık veya yayılan döküntü varken kupa uygulanmaz. NCCIH, kupanın egzama veya sedefi kötüleştirebileceğini belirtir. Uygulama bölgesindeki lezyon, işlemi o bölgede durdurur; bazen tüm planı erteler. Kişi, kaşıntı veya akıntıyı 'önemsiz' diye küçültmemelidir.",
          "Ateş, titreme veya yeni başlayan yaygın hastalık döneminde tamamlayıcı uygulama acele edilmez. Önce ilgili hekimlik alanı netleşir. Bağışıklığı baskılanmış kişilerde enfeksiyon eşiği daha düşüktür; bu grupta çoğu zaman erteleme konuşulur.",
          "Hijyen ihlali, uygun adayı bile riske atar. Tek kullanımlık malzeme ve ortam temizliği yoksa işlem yapılmaz. Kişi, steriliteyi sormadan 'hızlı seans' kabul etmemelidir. Güvenlik sorusu, ayıp değildir.",
          "NCCIH, kupa izinin başka bir hekim tarafından darp sanılmaması için kaynağının anlatılması gerektiğini de belirtir. Bu uyarı, işlemin ciltte iz bırakabileceğini ve kişinin bunu saklamaması gerektiğini gösterir. Kalıcı renk değişikliği veya iz öyküsü olanlarda yeni uygulama yeri ayrıca seçilir.",
        ],
      },
      {
        id: "kronik-ilac",
        title: "Kronik hastalık ve ilaçlar hangi durumda sınırı değiştirir?",
        paragraphs: [
          "Kontrolsüz şeker, ileri kalp veya böbrek hastalığı, aktif kanser tedavisi ve organ yetmezliği gibi tablolar, kupa planını durdurabilir. Literatürdeki listeler kapalı değildir; hekim ilgili branş kayıtlarını görmek ister. GETAT uygulaması, bu hastalıkların standart takibini aksatamaz. 2026 GETAT yönetmeliği bu sınırı açık yazar.",
          "Kalp pili, derin ven trombozu şüphesi veya kırık bölgesi gibi yerel durumlar da uygulama yerini değiştirir. Her ağrılı bölge, kupa yeri değildir. Anatomi bilgisi, güvenliğin parçasıdır.",
          "Gerçekçi olmayan beklenti de bir sınırdır. Hastalığı bitirme vaadi arayan talep, uygunluk muayenesinden önce durdurulabilir. Tamamlayıcı yaklaşım, yönetim ve destek dilinde konuşulur; sonuç sözü verilmez.",
          "Yaşlılık tek başına dışlama değildir; ancak incelmiş cilt, çoklu ilaç ve düşme riski birlikte okunur. Aşırı zayıf veya genel durumu bozuk kişide de eşik yükselir. Liste, yaşa göre değil, fizyolojik dayanıklılığa göre genişler. Hekim, 'uygun değil' kararını gerekçesiyle anlatır.",
        ],
      },
      {
        id: "yalova-guvenlik",
        title: "Yalova'da güvenlik kararı nasıl anlatılır?",
        paragraphs: [
          `Muayene ${adres} adresinde randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Dışlama kararı telefonda kestirilmez. Kişi, reddedilmeyi 'hizmet alamadım' diye değil, riskin görüldüğü bir değerlendirme diye okuyabilir. İkinci görüş hakkı saklıdır.`,
          "Uygun bulunmayan kişide alternatif, başka bir GETAT yöntemi dayatmak değildir. Önce ilgili branş, uyku, ilaç düzeni ve yaşam yükü konuşulur. Hacamat yoksa plan boş kalmış sayılmaz.",
          "Bu yazı, hazırlık yazısının ve bilimsel perspektif yazısının tamamlayıcısıdır. Kimlere uygulanmayacağı bilinmeden hazırlık listesi eksik kalır. Karar, metinden değil muayeneden çıkar.",
        ],
      },
    ],
    sources: [kaynak.cupping, kaynak.cuppingReview, kaynak.getat, kaynak.tanitim],
    faqs: [
      {
        question: "Anemi varken hacamat yapılır mı?",
        answer:
          "Anemi planı durdurabilir. Kan değerleri hekimce değerlendirilir. Kişi kendi tahliliyle karar vermez.",
      },
      {
        question: "Gebelikte hacamat uygun mudur?",
        answer:
          "Gebelikte rutin seçenek olarak sunulmaz. Karar bu dönem dışında yeniden konuşulur.",
      },
      {
        question: "Cilt enfeksiyonu varken beklenir mi?",
        answer:
          "Evet. Aktif enfeksiyon, yara veya yayılan döküntü varken işlem yapılmaz.",
      },
      {
        question: "Kan sulandırıcı kesilerek uygulama açılır mı?",
        answer:
          "Hekim onayı olmadan ilaç kesilmez. İlaç planı değişmeden uygulama ertelenebilir.",
      },
      {
        question: "Daha önce yapıldıysa yine yapılır mı?",
        answer:
          "Otomatik yapılmaz. Her seans öncesi uygunluk yeniden bakılır.",
      },
      {
        question: "Bu liste tam mıdır?",
        answer:
          "Hayır. Liste örnektir; hekim öyküye göre genişletir. Sayfa genel bilgilendirmedir; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      {
        href: `${clinic}/hizmetler/hacamat`,
        title: "Yalova hacamat: kimlere yapılmaz ve uygunluk",
      },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      {
        href: `${blog}/yazilar/hacamat-oncesi-hazirlik/`,
        title: "Hacamat Öncesi Hazırlık",
      },
      {
        href: `${clinic}/getat/hacamat-sonrasi-dikkat`,
        title: "Hacamat sonrası nelere dikkat edilir?",
      },
      {
        href: `${blog}/yazilar/hacamat-nedir-bilimsel-perspektif/`,
        title: "Hacamat Nedir? Bilimsel Perspektif",
      },
      {
        href: `${clinic}/getat/kuru-yas-hacamat-farki`,
        title: "Kuru Hacamat ile Yaş Hacamat Arasındaki Fark Nedir?",
      },
    ],
  }),
  sayfa({
    slug: "tibbi-kupa-getat-yonetmeligi",
    metaTitle: "Tıbbi Kupa ve GETAT Çerçevesi | Yalova",
    title: "Tıbbi Kupa ve Hacamat: GETAT Yönetmeliği ile Hekim Kontrolü",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Tıbbi kupa ve hacamatın GETAT yönetmeliğindeki yeri, yetki, rıza ve hekim kontrolü hakkında genel bilgilendirme. Tanı veya sonuç vaadi içermez.",
    keywords: [
      "tıbbi kupa",
      "hacamat getat yönetmeliği",
      "getat hekim kontrolü",
      "kupa tedavisi yasal çerçeve",
    ],
    introduction: [
      "Tıbbi kupa ve hacamat, günlük dilde sık yan yana anılır. Hukuki ve tıbbi çerçevede ise uygulama, yetkili sağlık tesisi, tescilli yetki, kayıt ve rıza olmadan konuşulamaz. Uzm. Dr. Yaşar Murat Çokay olarak Yalova Merkez'deki bilgilendirmede bu çerçeveyi, tekniğin önüne koyarım. Geleneksel ad, modern yükümlülüğü kaldırmaz.",
      "Dünya Sağlık Örgütü, geleneksel ve tamamlayıcı uygulamaların kanıta, güvenliğe ve düzenlemeye dayalı biçimde sağlık sistemine bağlanmasını küresel stratejisinde vurgular. Türkiye'de bu bağın omurgası Sağlık Bakanlığı GETAT yönetmeliğidir. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Hekimin değerlendirdiği cilt bölgeleri",
      howPerformed:
        "Yetkili sağlık tesisinde, GETAT çerçevesinde ve hekim kontrolünde konuşulan uygulamadır. Evde uygulama anlatılmaz.",
      preparation: "Yetki, ortam, öykü, ilaçlar ve rıza süreci uygulama öncesinde netleşir.",
      followup: "İstenmeyen etki bildirimi ve kayıt, sürecin parçasıdır.",
      contraindication:
        "Yetkisiz ortam, eksik rıza veya uygunluk dışı tıbbi durum planı durdurur.",
    },
    sections: [
      {
        id: "yonetmelik-ne",
        title: "GETAT yönetmeliği tıbbi kupayı nasıl çerçeveler?",
        paragraphs: [
          "28 Nisan 2026 tarihli ve 33237 sayılı Resmî Gazete'de yayımlanan Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği, 2014 tarihli önceki metni yürürlükten kaldırmıştır. Amaç; uygulama yöntemlerini, uygulayıcı yetkisini ve sağlık tesislerinin çalışma esaslarını düzenlemektir. Uygulamalar, yönetmelik ekinde belirlenen alanlarla sınırlıdır. Listede olmayan bir yöntem, ünite içinde serbestçe eklenemez.",
          "Sağlık Bakanlığı GETAT Daire Başkanlığı, yönetmeliğin 8 Nisan 2026 sonrasında güncel hâlini aldığını ve uygulamanın Bakanlıkça sertifikalandırılmış uygulayıcıların bulunduğu yetkili tesislerde yapılabileceğini duyurur. Kişi, 'sertifika var mı, tesis yetkili mi?' diye sorma hakkına sahiptir. Bu sorular reklam değil, güvenlik denetimidir.",
          "Yönetmelik, uygulamaların uygulama kılavuzlarındaki sınırlar içinde yürütülmesini ister. Kılavuz dışı bir vaat, yönetmeliğin diline uymaz. Bu yazı kılavuz metninin yerine geçmez; okura hangi soruları soracağını hatırlatır.",
          "Tıbbi kupa, halk dilindeki hacamat ile aynı çerçevede anılsa da hukuki yükümlülük değişmez. Kuru veya yaş biçim, yetki ve hijyen kuralını gevşetmez. Kişi, yapılan işlemin adını, kim tarafından yapıldığını ve hangi tesiste uygulandığını net duymak ister. Belirsiz unvan, belirsiz ortamla birleşirse plan durmalıdır.",
        ],
      },
      {
        id: "hekim-kontrol",
        title: "Hekim kontrolü ne anlama gelir?",
        paragraphs: [
          "2026 yönetmeliği, hastalık durumunda tanı konulması ve tedavi planının oluşturulmasının 1219 sayılı Kanun uyarınca tabip veya diş tabibine ait olduğunu yazar. Tabip dışındaki GETAT uygulayıcıları, görev tanımları içinde hareket eder. Okur için pratik sonuç şudur: şikâyetin tıbbi okuması hekim değerlendirmesi olmadan kapanmaz.",
          "Hekim kontrolü, her seansın aynı hekim tarafından yapılması zorunluluğunu tek cümleye indirgemez. Anlamı, uygunluk, risk, mevcut tedaviyle kesişim ve izlemin tıbbi sorumluluk içinde tutulmasıdır. Yatan hastada uygulama, tedaviden sorumlu tabibin kararı doğrultusunda konuşulur. Bu, tamamlayıcı katmanın ana tedaviyi devirmemesidir.",
          "Uzm. Dr. Yaşar Murat Çokay pratiğinde kupa talebi, öykü ve muayene görülmeden işleme çevrilmez. Başka branşın takibi varsa o takip ertelenmez. Hekim kontrolü, kişinin kendi kendine plan kurmasını da kapsamaz.",
          "Hekim kontrolü, malzeme ve kayıt denetimini de kapsar. Tek kullanımlık malzeme, cilt hazırlığı ve atık ayrımı hekim sorumluluğundaki ortamın parçasıdır. Kişi, işlem günü kendini iyi hissetmiyorsa bunu söyler; kontrol, randevuyu zorla tamamlamak değildir.",
        ],
      },
      {
        id: "tamamlayici",
        title: "Tamamlayıcı olmak, yerine geçmemek ne demektir?",
        paragraphs: [
          "Yönetmelik, uygulamaların diğer tıbbi tedavileri aksatacak veya geciktirecek biçimde yapılamayacağını açıkça yazar. Uygulayıcı, yöntemin mevcut tedavinin alternatifi değil tamamlayıcısı olduğunu kişiye anlatmak ve bunu bilgilendirme formuna kaydetmekle yükümlüdür. Bu cümle, tanıtım dilini de bağlar.",
          "Hacamat veya tıbbi kupa, ilaç bırakmanın, tetkiki ertelemenin veya acil bulguyu beklemenin gerekçesi olamaz. Göğüs ağrısı, ani güç kaybı, yüksek ateş veya kontrolsüz kanama gibi durumlarda öncelik acil değerlendirmedir. GETAT bu tabloyu bekletmez.",
          "Dünya Sağlık Örgütü'nün 2025-2034 geleneksel tıp stratejisi, kanıtı güçlendirmeyi ve güvenli düzenlemeyi birlikte ister. Kanıtın sınırlı olduğu yerde abartılı dil kullanılmaz. NCCIH de kupa kanıtının çoğunlukla düşük nitelikli olduğunu belirtir. Yasal çerçevenin varlığı, her iddianın doğru olduğu anlamına gelmez.",
        ],
      },
      {
        id: "riza-kayit",
        title: "Rıza, kayıt ve istenmeyen etki bildirimi neden zorunludur?",
        paragraphs: [
          "Uygulama öncesinde hasta bilgilendirme formu hazırlanır ve rıza alınır. Form, kişinin anlayacağı dilde, yöntemin risklerini ve alternatiflerini bildirir. Anlaşılmayan metin imzalatılmaz. Formun bir nüshası kişiye verilir. Bu adımlar, işlemin 'hızlıca bitmesi' için atlanamaz.",
          "Her uygulama için hasta dosyası tutulur. Kayıt, kişisel verilerin korunması ilkelerine uyar. İstenmeyen etki ortaya çıkarsa yönetmelik, bildirimin elektronik ortamda ve yirmi dört saat içinde yapılmasını ister. Kişi de ateş, yayılan kızarıklık veya beklenmeyen kanamayı saklamamalıdır.",
          "Tanıtım faaliyetleri, 12 Kasım 2025 tarihli sağlık hizmetlerinde tanıtım ve bilgilendirme yönetmeliğine tabidir. Bu sayfa hakları, sınırları ve hekim değerlendirmesinin yerini anlatır; sonuç sözü vermez.",
        ],
      },
      {
        id: "ortam-yetki",
        title: "Yetkili ortam ile yetkisiz uygulama nasıl ayrılır?",
        paragraphs: [
          "Uygulamalar, Bakanlıkça yetkilendirilmiş uygulama merkezi veya ünitesinde, ilgili alanda tescilli yetkisi olan uygulayıcı tarafından yapılır. Yetkisiz kişinin tesiste uygulama yapması yasaktır. Ev, otel odası veya denetimsiz salon bu çerçevenin dışındadır.",
          "Hijyen, enfeksiyon kontrol programına bağlıdır. Tıbbi kupa, ister kuru ister yaş olsun, kan veya cilt teması riski taşır. Malzeme paylaşımı kabul edilmez. Kişi, tek kullanımlık malzeme ve atık düzenini sorabilir.",
          "Tesis, amacı dışında faaliyet gösteremez. Yetki belgesinde olmayan bir yöntemi 'ek hizmet' diye sunmak uygun değildir. Okur, yapılan işlemin adını ve kim tarafından yapıldığını net duymak ister.",
          "2026 yönetmeliği, izinsiz hizmet vermeyi, amacı dışında faaliyeti ve yetkisiz kişinin uygulamayı yasaklar. Bu yasaklar, geleneksel uygulamanın 'her yerde yapılabilir' algısını kapatır. Okur, yetki belgesini ve uygulayıcının tescilini sormadan işleme geçmemelidir.",
        ],
      },
      {
        id: "yalova-cerceve",
        title: "Yalova'da bu çerçeve nasıl okunur?",
        paragraphs: [
          `Bilgilendirme ve değerlendirme ${adres} adresinde randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Yönetmelik metni, kişisel uygunluk kararı değildir. Yetki ve kayıt görülmeden plan kurulmaz.`,
          "Klinik GETAT sayfası ve hacamat hizmet sayfası, çerçevenin pratik yüzünü ayrıca anlatır. Bu yazı o sayfaları tekrar etmek için değil, yasal ve etik omurgayı sadeleştirmek içindir. Hazırlık ve dışlama yazıları, aynı omurganın klinik sorularıdır.",
          "Kişi, başka kentte başlamış belirsiz bir uygulamayla geldiğinde önce kayıtlar netleştirilir. Bilinmeyen bir işlem üzerine ekleme yapılmayabilir. Çerçeve, acele talebi yavaşlatır; bu yavaşlık güvenliktir.",
        ],
      },
    ],
    sources: [kaynak.getat, kaynak.tanitim, kaynak.cupping, kaynak.whoStrategy],
    faqs: [
      {
        question: "Hacamat evde yapılabilir mi?",
        answer:
          "Bu yazı evde uygulamayı önermez. Yetki, hijyen ve kayıt sağlık tesisi çerçevesine aittir.",
      },
      {
        question: "GETAT uygulaması ilaç tedavisinin yerini alır mı?",
        answer:
          "Almaz. Yönetmelik, uygulamaların diğer tıbbi tedavileri aksatamayacağını yazar.",
      },
      {
        question: "Rıza formu neden istenir?",
        answer:
          "Kişi, yöntemin risklerini ve alternatiflerini anlayarak karar versin diye istenir. Anlaşılmayan onam geçerli sayılmaz.",
      },
      {
        question: "2014 yönetmeliği hâlâ geçerli midir?",
        answer:
          "2026 yönetmeliği, 2014 metnini yürürlükten kaldırmıştır. Güncel çerçeve 28 Nisan 2026 tarihli Resmî Gazete metnidir.",
      },
      {
        question: "Sertifika sormak ayıp mıdır?",
        answer:
          "Hayır. Yetki ve ortam, kişinin güvenlik hakkıdır.",
      },
      {
        question: "Bu yazı hukuki görüş müdür?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Kişisel durum muayenede konuşulur.",
      },
    ],
    outgoing: [
      {
        href: `${clinic}/hizmetler/hacamat`,
        title: "Yalova hacamat hizmet sayfası: tıbbi kupa ve hekim kontrolü",
      },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      {
        href: `${blog}/yazilar/hacamat-kimlere-uygulanmaz/`,
        title: "Hacamat Kimlere Uygulanmaz?",
      },
      {
        href: `${blog}/yazilar/hacamat-oncesi-hazirlik/`,
        title: "Hacamat Öncesi Hazırlık",
      },
      { href: `${blog}/rehberler/getat/`, title: "Geleneksel ve Tamamlayıcı Tıp Rehberi" },
    ],
  }),
  sayfa({
    slug: "akupunktur-seans-sureci",
    metaTitle: "Akupunktur Seans Süreci Nasıl İşler?",
    title: "Akupunktur Seans Süreci: İlk Muayene, Sıklık ve Genel Beklentiler",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Akupunkturda ilk muayene, seans sıklığı ve genel beklentiler hekim değerlendirmesiyle konuşulur. Genel bilgilendirme; tanı veya sonuç vaadi içermez.",
    keywords: [
      "akupunktur seans süreci",
      "akupunktur ilk muayene",
      "akupunktur seans sıklığı",
      "yalova akupunktur",
    ],
    introduction: [
      "Akupunktur seans süreci, iğnenin cilde yerleştirildiği dakikadan ibaret değildir. Süreç; ilk muayene, uygunluk, rıza, seansın kendisi ve izlem olarak okunur. Uzm. Dr. Yaşar Murat Çokay olarak Yalova Merkez'de sıklığı baştan paketlemem. Yanıt, tahammül ve günlük işlev görülmeden takvim kilitlenmez.",
      "NCCIH, akupunkturun ince iğnelerle yapıldığını, kanıtın ağrı başlıklarında daha çok tartışıldığını ve steril olmayan iğne ile yanlış uygulamanın ciddi zarar verebileceğini yazar. Dünya Sağlık Örgütü de akupunktur pratiği için işlem, ortam ve güvenlik ölçütleri yayımlamıştır. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Hekimin muayenede seçtiği vücut noktaları",
      howPerformed:
        "Hekim değerlendirmesi ve rıza sonrasında, steril tek kullanımlık iğnelerle yetkili ortamda uygulanan tamamlayıcı bir yaklaşımdır. Evde uygulama anlatılmaz.",
      preparation:
        "İlaçlar, kanama öyküsü, iğne korkusu, gebelik ve mevcut tedaviler ilk muayenede sorulur.",
      followup:
        "Seans sonrası baş dönmesi, kanama veya beklenmeyen ağrı bildirilmelidir. Sıklık izleme göre konuşulur.",
      contraindication:
        "Kanama bozukluğu, uygulama yerinde enfeksiyon, kontrolsüz hastalık ve gerçekçi olmayan beklenti planı değiştirebilir.",
    },
    sections: [
      {
        id: "ilk-muayene",
        title: "İlk muayenede neler konuşulur?",
        paragraphs: [
          "İlk görüşme, şikâyetin zaman çizelgesiyle başlar. Ağrı, uyku, uyuşma veya bulantı ne zamandır vardır, ne artırır, hangi hekimler görülmüştür, hangi görüntüleme veya laboratuvar yapılmıştır? Akupunktur, nedeni araştırılmamış bir belirtinin üstünü örtmek için açılmaz. İlgili branş takibi varsa o takip ertelenmez.",
          "İlaç listesi, kan sulandırıcılar, alerji ve önceki iğne deneyimi sorulur. İğne fobisi planı değiştirebilir; kişi utanmadan söylemelidir. Gebelik, cilt enfeksiyonu ve bağışıklık baskılanması da ilk süzgeçtedir. GETAT yönetmeliği, uygulamanın mevcut tedavinin tamamlayıcısı olduğunun anlatılmasını ister. İlk muayene bu cümlenin kurulduğu yerdir.",
          "Beklenti ölçülür. 'İlk seansta bitsin' isteği ile 'ağrı yükümü yönetmeme destek olsun' isteği aynı plan değildir. NCCIH, birçok çalışmada akupunkturun hiç tedavi almamaya göre daha belirgin, sahte uygulamaya göre ise daha sınırlı fark gösterebildiğini aktarır. Bu, beklentinin dürüst kurulması gerektiğini gösterir.",
        ],
      },
      {
        id: "seans-nasil",
        title: "Seans sırasında kişi ne bekleyebilir?",
        paragraphs: [
          "Seans, steril tek kullanımlık iğnelerle, hekimin seçtiği noktalarda yapılır. Nokta sayısı ve süre kişiye göre değişir; bu yazı şema vermez. Kişi, iğne sırasında basınç, dolgunluk veya hafif sızı hissedebilir. Şiddetli ağrı normal kabul edilmez ve söylenir. Elektrik uyarısı her planda yoktur; varsa ayrıca anlatılır.",
          "Dünya Sağlık Örgütü akupunktur pratiği ölçütleri, iğne seçimi, el hijyeni, doğru açı ve güvenlik adımlarını vurgular. FDA'nın da andığı gibi iğneler steril ve tek kullanımlık olmalıdır. Ortam, muayene ve uygulama için ayrılmış sağlık tesisi düzenindedir. Ev tipi iğne denemesi önerilmez.",
          "Seans bitince kişi hemen araç kullanmak zorunda kalmayacak biçimde plan yapabilir; bazı kişilerde geçici sersemlik görülebilir. Bu, herkeste olmaz. İşlem sonrası kısa gözlem, acele çıkıştan daha güvenlidir. Kişisel talimat seans günü verilir.",
          "İğne sayısı, süre ve nokta seçimi bu yazıda şema olarak verilmez. WHO ölçütleri, iğnenin yaşa, beden yapısına ve seçilen noktaya göre belirlendiğini vurgular. Kişi, seans sırasında rahatsızlığını söyleme hakkına sahiptir. Sessiz kalmak, sürecin parçası değildir.",
        ],
      },
      {
        id: "siklik",
        title: "Seans sıklığı nasıl konuşulur?",
        paragraphs: [
          "Sıklık için herkese aynı haftalık sayı yazılmaz. Başlangıç aralığı, şikâyetin süresi, kişinin tahammülü, yol mesafesi ve yanıt izlenerek konuşulur. 'On seans paket' dili bu yazıda yoktur. Yanıt yoksa otomatik uzatma yapılmaz; plan yeniden değerlendirilir.",
          "NCCIH, bazı ağrı çalışmalarında belirli haftalık uygulamaların araştırıldığını aktarır; bu, Yalova pratiğinde kilitli bir takvim değildir. Araştırma protokolü ile kişisel plan aynı şey değildir. Kişi, komşusunun seans sayısını kendi sayısı sanmamalıdır.",
          "Yalova dışından gelenlerde sıklık, ulaşımı da hesaba katar. Her gün yolculuk dayatılmaz. İzlem, yüz yüze veya gerektiğinde iletişimle yürür. Aralık uzarsa bu, sürecin bozulduğu anlamına gelmez; yanıtın oturup oturmadığına bakılır.",
          "Sıklık, ağrının o günkü şiddetine göre tek başına artırılmaz. Uyku, iş yükü ve eşlik eden hastalık da aralığı değiştirir. Kişi, kaçırdığı seansı kendi kararıyla sıklaştırmaz. Yeni aralık, bir sonraki görüşmede konuşulur.",
        ],
      },
      {
        id: "beklenti-izlem",
        title: "Genel beklentiler ve izlem nasıl kurulur?",
        paragraphs: [
          "Akupunktur, bazı kas-iskelet ağrıları, baş ağrısı veya bulantı başlıklarında tamamlayıcı seçenek olarak literatürde yer alır. Kanıt her belirti için aynı güçte değildir. NCCIH, bel ve boyun ağrısı gibi alanlarda araştırmayı özetler; yine de kişiye sonuç sözü verilmez. İzlem ölçütü, günlük işlev ve tahammüldür.",
          "Seans sonrası küçük morarma veya yorgunluk görülebilir. Ateş, nefes darlığı, şiddetli ağrı veya beklenmeyen nörolojik bulgu beklenmez; iletişim kurulur. Enfeksiyon ve organ yaralanması, sterilite ve anatomi bilgisi yoksa büyür. Bu risk sıfır diye kapatılmaz.",
          "İlaçlar hekim onayı olmadan kesilmez. Fizik tedavi veya egzersiz planı varsa bunlar küçümsenmez. Tamamlayıcı katman, omurgayı devirmez. Süreç, kişinin kendi kendine iğne uygulaması değildir.",
          "NCCIH, akupunkturun sinir sistemi, yerel doku ve özgül olmayan etkiler üzerinden tartışıldığını; mekanizmanın tam anlaşılmadığını yazar. Bu belirsizlik, seans sürecinde abartılı dil kullanılmamasını gerektirir. Kişi, ne hissedebileceğini ve neyin beklenmediğini seans öncesi duyar.",
        ],
      },
      {
        id: "kimde-ertelenir",
        title: "Süreç kimlerde ertelenebilir?",
        paragraphs: [
          "Kanama bozukluğu, kan sulandırıcı kullanım, uygulama yerinde enfeksiyon, ciddi iğne korkusu ve kontrolsüz hastalık planı durdurabilir. Gebelikte nokta seçimi ve uygunluk ayrıca konuşulur; otomatik seans açılmaz. Çocuklarda eşik daha yüksektir.",
          "Gerçekçi olmayan beklenti de erteleme nedenidir. Tanı konmadan 'her ağrıya akupunktur' yaklaşımı bu yazının dili değildir. Hangi durumlarda tercih edilebileceği ayrı bir yazıda ele alınır; seans süreci ise uygunluk netleştikten sonraki adımdır.",
          "Klinik sayfada akupunktur kimlere uygulanmaz ve etkinin süresi gibi komşu başlıklar vardır. Bu yazı seansın nasıl aktığını anlatır; o sayfaların yerine geçmez.",
        ],
      },
      {
        id: "yalova-seans",
        title: "Yalova'da seans süreci nasıl planlanır?",
        paragraphs: [
          `İlk muayene ${adres} adresinde randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Telefonla seans sayısı verilmez. Çınarcık veya Termal'den gelenlerde ulaşım, sıklığın parçasıdır.`,
          "Kişi randevuya ilaç listesi ve varsa son raporlarıyla gelir. İlk gün uygulama yapılmayabilir; uygunluk netleşmeden iğne açılmaz. Bu, sürecin yavaşlığı değil sırasıdır.",
          "GETAT klinik sayfası, yöntemin tamamlayıcı yerini ayrıca anlatır. Seans süreci yazısı, o çerçevenin içindedir. Karar metinden değil muayeneden çıkar.",
        ],
      },
    ],
    sources: [kaynak.acupuncture, kaynak.whoAcupuncture, kaynak.getat, kaynak.whoTci],
    faqs: [
      {
        question: "İlk muayenede iğne yapılır mı?",
        answer:
          "Her zaman değil. Uygunluk ve rıza netleşmeden seans açılmayabilir.",
      },
      {
        question: "Kaç seans gerekir?",
        answer:
          "Sabit sayı yoktur. Sıklık, yanıt ve tahammül izlenerek konuşulur.",
      },
      {
        question: "Seans ağrılı mıdır?",
        answer:
          "Hafif basınç veya sızı olabilir. Şiddetli ağrı söylenir. Deneyim kişiden kişiye değişir.",
      },
      {
        question: "İlaçları kesmek gerekir mi?",
        answer:
          "Hekim onayı olmadan ilaç kesilmez. Akupunktur mevcut tedavinin yerine geçmez.",
      },
      {
        question: "Evde iğne uygulanabilir mi?",
        answer:
          "Önerilmez. Sterilite, anatomi ve kayıt sağlık ortamına aittir.",
      },
      {
        question: "Bu yazı kişisel seans planı mıdır?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/akupunktur`, title: "Akupunktur" },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      {
        href: `${blog}/yazilar/akupunktur-hangi-durumlarda-tercih-edilir/`,
        title: "Akupunktur Hangi Durumlarda Tercih Edilir?",
      },
      {
        href: `${clinic}/getat/akupunktur-kimlere-uygulanmaz`,
        title: "Akupunktur Kimlere Uygulanmaz?",
      },
      {
        href: `${clinic}/getat/akupunktur-etkisi-ne-kadar-surer`,
        title: "Akupunkturun Etkisi Ne Kadar Sürer?",
      },
    ],
  }),
  sayfa({
    slug: "ozon-tedavisi-uygulama-yontemleri",
    metaTitle: "Ozon Uygulama Yöntemleri Nelerdir?",
    title: "Ozon Tedavisinde Uygulama Yöntemleri ve Hekim Değerlendirmesi",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Ozon uygulamalarının birbirinden farklı yolları, güvenlik sınırı ve hekim değerlendirmesi. Doz ve ev yöntemi yoktur. Genel bilgilendirme amaçlıdır.",
    keywords: [
      "ozon tedavisi uygulama yöntemleri",
      "ozon uygulama yolları",
      "ozon hekim değerlendirmesi",
      "yalova ozon",
    ],
    introduction: [
      "Ozon tedavisi ifadesi, tek bir işlem adı gibi dursa da birbirinden farklı uygulama yollarını aynı başlıkta toplar. Her yol aynı kanıt ve güvenlik profiline sahip değildir. Uzm. Dr. Yaşar Murat Çokay olarak Yalova Merkez'de önce yolun ne olduğunu, neden seçildiğini ve hangi riski taşıdığını konuşurum. Doz, hız veya ev tipi cihaz bu yazıda yoktur.",
      "PubMed'de yer alan 2026 tarihli anlatı derlemesi, tıbbi ozonun laboratuvar düzeyinde biyolojik etkileri olduğunu, klinik kanıtın ise çoğu alanda düşük-orta düzeyde ve heterojen kaldığını yazar. Bu nedenle ozon, doğrulanmış tek tip bir yöntem gibi değil, hekim değerlendirmesiyle tartılan tamamlayıcı bir başlık olarak okunmalıdır. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Hekimin seçtiği uygulama yolu ve bölge",
      howPerformed:
        "Yetkili sağlık ortamında, hekim değerlendirmesi ve rıza sonrasında konuşulur. Evde ozon üretimi anlatılmaz.",
      preparation:
        "G6PD öyküsü, gebelik, tiroit, kan tablosu, tansiyon ilaçları ve solunum yakınmaları sorulur.",
      followup: "Nefes darlığı, göğüs ağrısı veya beklenmeyen kanama aynı gün bildirilir.",
      contraindication:
        "Belirgin G6PD eksikliği, erken gebelik, kontrolsüz hipertiroidi ve bazı kan tablolarında sistemik yol ertelenebilir.",
    },
    sections: [
      {
        id: "yollar-ayrim",
        title: "Uygulama yolları neden birbirinin yerine geçmez?",
        paragraphs: [
          "Ozon; kana karıştırılarak geri verilen sistemik yollar, yerel enjeksiyon tartışmaları, bölgesel uygulamalar ve yüzeyel yaklaşımlar gibi farklı biçimlerde anılır. 2026 tarihli eleştirel bir derleme, bu yolların tek bir müdahale olmadığını ve kanıtın yola ve duruma göre değiştiğini vurgular. Kişi, 'ozon yaptırdım' cümlesinin hangi yolu kastettiğini sormalıdır.",
          "Sistemik iddia ile yerel destek aynı cümlede eritilmez. Solunan kirli havadaki ozon ile tıbbi ortamda konuşulan uygulama da aynı şey değildir. Bu ayrım yapılmazsa hem beklenti hem güvenlik bozulur. Bu yazı teknik reçete vermez; ayrımı öğretir.",
          "GETAT yönetmeliği, uygulamaların kılavuz sınırları içinde ve yetkili tesiste yapılmasını ister. Yol seçimi, kişinin internetten seçtiği bir menü değildir. Hekim, mevcut tanı ve tedaviyi gördükten sonra yolun konuşulup konuşulmayacağına karar verir.",
        ],
      },
      {
        id: "hekim-degerlendirme",
        title: "Hekim değerlendirmesinde hangi sorular sorulur?",
        paragraphs: [
          "İlk soru, şikâyetin tıbbi adıdır. Yorgunluk, yara, dolaşım veya ağrı aynı plan değildir. Tetkik eksikse önce o boşluk kapanır. Ozon, tanı aracı değildir. İkinci soru ilaçlar ve enzim öyküsüdür. G6PD eksikliği, bakla hassasiyeti veya açıklanamayan kan parçalanması gizlenmez.",
          "Bocci'nin ozon toksisitesi ve sınırları üzerine metni, G6PD eksikliği, erken gebelik, kontrolsüz hipertiroidi ve bazı kan tablolarını dikkat başlıkları arasında tartışır. Bu sayfa o metni kişisel reçete yapmaz; hekimin neden bu soruları sorduğunu anlatır. Enzim düzeyi bilinmiyorsa 'yoktur' denmez; gerekirse bakılır.",
          "Tansiyon ilaçları, kanama eğilimi ve solunum hastalığı da listededir. Kişi, bitkisel ürün dahil tüm kullandıklarını paylaşır. Değerlendirme, yol seçiminden önce gelir. Uygun değilse başka bir GETAT yöntemi otomatik açılmaz.",
          "Gebelik, emzirme ve yakın zamanda geçirilmiş ciddi hastalık da sorulur. Laboratuvar ihtiyacı varsa uygulama öncesine alınır. Hekim, kişinin beklentisini de ölçer: yorgunluk, yara veya dolaşım aynı yol ile konuşulmaz. Uygunluk, talep yoğunluğuna göre esnemez.",
        ],
      },
      {
        id: "kanit-sinir",
        title: "Kanıt sınırı kişiye nasıl anlatılır?",
        paragraphs: [
          "PMID 42292274, tıbbi ozonun araştırma ve tamamlayıcı bir yaklaşım olarak okunması gerektiğini, klinik etkinliğin net kurulmadığını yazar. PMID 42346828 numaralı şemsiye derleme ise seçilmiş başlıklarda kanıt düzeyinin düşük veya çok düşük kaldığını bildirir. Bu cümleler, yöntemi yok saymak için değil, abartmamak içindir.",
          "Kanıtın sınırlı olduğu yerde 'herkese aynı sonuç' dili kurulmaz. Kullanım alanı iddiası, kılavuz ve muayene ile sınırlanır. Kilo, yorgunluk veya cilt görünümü tek başına gerekçe olmayabilir. Önce nedenler konuşulur.",
          "Dünya Sağlık Örgütü'nün geleneksel tıp stratejisi, kanıt ve güvenliği birlikte ister. Türkiye'deki GETAT çerçevesi de uygulamayı standart tedavinin yerine koymaz. Kişi, sınırlı kanıtı bildikten sonra karar verebilmelidir.",
        ],
      },
      {
        id: "guvenlik-yol",
        title: "Yola göre güvenlik nasıl değişir?",
        paragraphs: [
          "Sistemik kan uygulamalarında damar yolu, kanın işlenmesi ve enfeksiyon kontrolü öne çıkar. Nadir ciddi olaylar literatürde anılmıştır; bu risk sıfırlanmaz. Yerel uygulamalarda ise anatomi, sterilite ve yanlış bölge riski konuşulur. Yüzeyel yaklaşımlar da evde denenecek işlemler değildir.",
          "Ortam, cihaz bakımı ve uygulayıcı yetkisi sorulmalıdır. Ev tipi ozon üreticileri bu yazının dışındadır ve önerilmez. Anlaşılmayan onam geçerli sayılmaz. Rıza formunda yol, risk ve alternatifler sade dille yer alır.",
          "İşlem sonrası nefes darlığı, göğüs ağrısı, yaygın döküntü veya beklenmeyen kanama beklenmez; aynı gün iletişim kurulur. İzlem, uygulamanın bittiği an değildir. Yalova dışından gelenlerde dönüş yolu önceden konuşulur.",
          "Solunum yolu ile ozon teması, tıbbi uygulamadan ayrı bir güvenlik başlığıdır. Kapalı ortamda gaz birikimi ve tahriş riski konuşulur. Kişi, işlem odasının havalandırmasını ve gazın nereye uygulandığını sorma hakkına sahiptir. Bu sorular, yöntemin adından daha önemlidir.",
        ],
      },
      {
        id: "kesisme",
        title: "Diğer yöntemlerle kesişim nasıl yönetilir?",
        paragraphs: [
          "Ozon, hacamat veya akupunktur ile aynı güne otomatik eklenmez. Yük, tahammül ve izlem kapasitesi birlikte düşünülür. Kilo yönetiminde ozon ve hacamat desteği ayrı bir yazıda ele alınır; oradaki dil de vaat değil destektir.",
          "Aynı gün birden fazla girişim, istenmeyen etkinin hangi uygulamaya bağlı olduğunu belirsizleştirebilir. Bu nedenle kesişim, acele birleştirme değil, sıralı değerlendirmedir. Kişi, başka bir işlemi o gün istediğini önceden söylemelidir.",
          "Medikal estetik işlemlerle aynı güne sıkıştırma zorunlu değildir. Önce güvenlik ve toparlanma gelir. Başka klinikte belirsiz başlamış bir dizi üzerine ekleme yapılmayabilir. Kayıt yoksa plan durur.",
          "Klinik sayfalarda ozon kimlere uygulanmaz ve uygulama yollarının birbirinin yerine geçip geçmediği ayrıca yazılmıştır. Bu metin, yöntem ayrımını ve hekim değerlendirmesini derinleştirir.",
        ],
      },
      {
        id: "yalova-ozon",
        title: "Yalova'da ozon süreci nasıl konuşulur?",
        paragraphs: [
          `Değerlendirme ${adres} adresinde randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Telefonla yol veya seans sayısı kilitlenmez. Uzun yol sonrası aynı gün sistemik uygulama dayatılmayabilir.`,
          "Kişi, hangi yolun konuşulduğunu, neden seçildiğini ve hangi durumda durulacağını anlamadan rıza vermemelidir. İkinci görüş hakkı saklıdır. Bu yazı başka bir hekimin planını kapatmaz.",
          "Ozon hizmet sayfası ve GETAT çerçevesi, yöntemin klinik yüzünü ayrıca anlatır. Karar metinden değil muayeneden çıkar.",
        ],
      },
    ],
    sources: [kaynak.ozoneReview, kaynak.ozoneUmbrella, kaynak.ozoneSafety, kaynak.getat],
    faqs: [
      {
        question: "Tüm ozon yöntemleri aynı mıdır?",
        answer:
          "Hayır. Uygulama yolları farklı kanıt ve güvenlik profili taşır. Yol, hekim değerlendirmesinde konuşulur.",
      },
      {
        question: "Evde ozon cihazı kullanılır mı?",
        answer:
          "Bu yazı ev tipi kullanımı önermez. Güvenlik ve yetki sağlık ortamına aittir.",
      },
      {
        question: "G6PD neden sorulur?",
        answer:
          "Belirgin eksiklik, bazı ozon yollarında sınır başlığıdır. Düzey bilinmiyorsa hekim gerekirse bakılmasını ister.",
      },
      {
        question: "Ozon mevcut tedavinin yerini alır mı?",
        answer:
          "Almaz. GETAT çerçevesi, uygulamaların diğer tedavileri aksatamayacağını ister.",
      },
      {
        question: "Kaç seans gerekir?",
        answer:
          "Sabit sayı yoktur. Uygunluk her adımda yeniden konuşulur.",
      },
      {
        question: "Bu yazı doz şeması verir mi?",
        answer:
          "Vermez. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Doz ve yol muayenede konuşulur.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/ozon-tedavisi`, title: "Ozon Tedavisi" },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      {
        href: `${blog}/yazilar/ozon-tedavisinin-kullanim-alanlari/`,
        title: "Ozon Tedavisinin Kullanım Alanları",
      },
      {
        href: `${clinic}/getat/ozon-uygulama-yollari`,
        title: "Ozon Uygulama Yolları Birbirinin Yerine Geçer mi?",
      },
      {
        href: `${clinic}/getat/ozon-kimlere-uygulanmaz`,
        title: "Ozon Uygulaması Kimlere Uygulanmaz?",
      },
    ],
  }),
  sayfa({
    slug: "kronik-yorgunluk-fibromiyalji-butuncul-destek",
    metaTitle: "Yorgunluk ve Fibromiyalji Desteği",
    title: "Kronik Yorgunluk ve Fibromiyaljide Bütüncül Destek: Uyku, Alışkanlıklar ve Hekim Takibi",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    description:
      "Kronik yorgunluk ve fibromiyaljide uyku, yaşam alışkanlıkları ve hekim takibi. Bütüncül destek dili; tanı veya sonuç vaadi içermez.",
    keywords: [
      "kronik yorgunluk bütüncül destek",
      "fibromiyalji uyku",
      "fibromiyalji yaşam alışkanlıkları",
      "yalova bütüncül sağlık",
    ],
    introduction: [
      "Kronik yorgunluk ve fibromiyalji, aynı kişide yan yana durabilir; yine de aynı tanı ve aynı plan değildir. Bütüncül destek, yakınmayı uyku, hareket, günlük yük ve mevcut hekim takibiyle birlikte okumaktır. Uzm. Dr. Yaşar Murat Çokay olarak Yalova Merkez'de bu başlıklarda ilaç bırakmayı veya tek yöntemle tabloyu kapatmayı önermem. Amaç, yönetim ve destek dilinde gerçekçi bir çerçeve kurmaktır.",
      "NCCIH, fibromiyaljiyi yaygın ağrı, hassasiyet, yorgunluk ve uyku bozukluğu ile giden bir tablo olarak anlatır; tanının muayene ve diğer nedenlerin dışlanmasıyla konduğunu belirtir. ABD Ulusal Nörolojik Bozukluklar ve İnme Enstitüsü (NINDS) ise miyaljik ensefalomiyelit/kronik yorgunluk sendromunda uykunun dinlendirmeyebileceğini ve efor sonrası kötüleşmenin ayırt edici olabileceğini yazar. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Tüm vücut; günlük işlev ve uyku düzeni",
      howPerformed:
        "Değerlendirme, öykü, uyku, hareket kapasitesi ve mevcut branş takibiyle yapılır. Tek bir işlem vaadi yoktur.",
      preparation: "İlaç listesi, uyku öyküsü, efor sonrası kötüleşme ve önceki tetkikler paylaşılır.",
      followup: "İşlev, uyku ve alevlenme günlüğü hekim takibinde konuşulur.",
      contraindication:
        "Ateş, kilo kaybı, ilerleyici güç kaybı veya yeni nörolojik bulgu bütüncül destekten önce ilgili branşa yönlendirilir.",
    },
    sections: [
      {
        id: "ayrim",
        title: "Kronik yorgunluk ile fibromiyalji neden ayrı okunur?",
        paragraphs: [
          "Fibromiyaljide yaygın ağrı ve hassas noktalar öne çıkabilir. Kronik yorgunluk sendromunda ise dinlenmekle geçmeyen bitkinlik ve efor sonrası kötüleşme daha belirgin olabilir. İki tablo örtüşebilir; örtüşme, aynı tedavi paketini doğurmaz. Tanı, internet listesiyle konmaz. Hekim, kansızlık, tiroit, uyku apnesi, romatolojik hastalık ve ilaç yan etkisi gibi nedenleri dışlamadan etiketi yapıştırmaz.",
          "NINDS, ME/CFS tanısı için tek bir laboratuvar testi olmadığını, öykü, muayene ve diğer nedenlerin dışlanması gerektiğini yazar. NCCIH de fibromiyalji için benzer biçimde tanı testi olmadığını belirtir. Bu belirsizlik, 'her şey psikolojik' demek değildir; acele tanı da acele yöntem de doğru değildir.",
          "Kırmızı bayraklar bütüncül destekten önce gelir. Açıklanamayan kilo kaybı, gece terlemesi, ilerleyici güç kaybı, göğüs ağrısı veya yeni nörolojik bulgu ilgili branşa yönlendirilir. Tamamlayıcı başlık bu tabloyu bekletmez.",
          "NCCIH, fibromiyaljinin artrit olmadığını ama günlük işleri benzer biçimde zorlayabileceğini yazar. NINDS ise ME/CFS'te kişinin yataktan çıkamayacak kadar etkilenebileceğini belirtir. Bu ağırlık farkı, aynı 'yorgunum' cümlesinin aynı planı doğurmadığını gösterir. Hekim, işlev kaybının derecesini ölçmeden yöntem seçmez.",
        ],
      },
      {
        id: "uyku",
        title: "Uyku neden destek planının omurgasıdır?",
        paragraphs: [
          "Her iki tabloda da uyku bozulabilir. Kişi saatlerce yatsa da dinlenmemiş uyanabilir. Uyku hijyeni, herkese aynı saati dayatmak değildir; kafein zamanı, ekran, vardiya, ağrı ve horlama birlikte bakılır. Horlama ve gündüz uyuklama varsa uyku apnesi açısından ilgili değerlendirme ertelenmez.",
          "Fibromiyaljide sabah tutukluğu ve gece ağrısı uykuyu bölebilir. Kronik yorgunlukta ise efor sonrası kötüleşme, ertesi günü daha da ağırlaştırabilir. Bu yüzden 'daha çok uyu' öğüdü tek başına yetmez. Uyku düzeni, hekim takibinde küçük ve sürdürülebilir adımlarla konuşulur.",
          "Uyku ilacı veya takviye, kişinin kendi kararıyla eklenmez. Mevcut ilaçların yan etkisi uykuyu bozuyor olabilir; bu, ilgili hekimle konuşulur. Bütüncül destek, reçeteyi sessizce değiştirmez.",
          "Vardiyalı çalışma, uzun feribot veya gece bakımı Yalova'da sık görülen uyku bozuculardır. Destek planı, kişinin gerçek gününü görmeden 'erken yat' öğüdüne indirgenmez. Uyku günlüğü, hekim takibinde birkaç haftalık bir gözlem aracı olabilir; tanı yerine geçmez.",
        ],
      },
      {
        id: "yasam-aliskanliklari",
        title: "Yaşam alışkanlıkları nasıl gerçekçi kurulur?",
        paragraphs: [
          "Hareket, bu tablolarda 'ne kadar çok o kadar iyi' diye kurulmaz. NINDS, ME/CFS'te aktivite ile dinlenmeyi dengelemenin, efor sonrası kötüleşmeyi azaltmaya yardım edebileceğini yazar. Fibromiyaljide ise tolere edilen, düzenli ve nazik hareket konuşulabilir. Zorlayıcı spor programı herkese uymaz.",
          "Beslenme, tek başına bir diyet vaadi değildir. Öğün düzeni, sıvı, aşırı kısıtlama ve sindirim yakınmaları bakılır. NCCIH, D vitamini eksikliği olan fibromiyalji kişilerinde takviyenin araştırıldığını belirtir; bu, herkese takviye yazmak değildir. Eksiklik şüphesi hekimce değerlendirilir.",
          "İş yükü, bakım emeği ve stres, ağrı ve yorgunluğu büyütebilir. Günlük işleri küçük parçalara bölmek, oturarak yapılan işleri tercih etmek ve ara vermek, bazı kişilerde işlevi korumaya yardım edebilir. Bu öneriler kişisel rehabilitasyon planı değildir; hekimle konuşulacak çerçevedir.",
        ],
      },
      {
        id: "hekim-takip",
        title: "Hekim takibi neden kesilmez?",
        paragraphs: [
          "Kronik yorgunluk ve fibromiyalji, dalgalı seyreder. İyi bir hafta, takibin bittiği anlamına gelmez. Alevlenme, yeni ilaç veya yeni tanı olduğunda plan güncellenir. Bütüncül yaklaşım, romatoloji, nöroloji, fizik tedavi veya psikiyatri takibinin rakibi değildir.",
          "NINDS, ağrı, uyku, ruhsal yük ve ortostatik yakınmalar için farklı uzmanlıkların gerekebileceğini yazar. Yalova pratiğinde kişi, mevcut branş randevularını bırakmadan destek konuşabilir. 'Hepsini tek yöntem çözer' dili kurulmaz.",
          "GETAT uygulamaları, uygun bulunursa tamamlayıcı katman olarak konuşulabilir. Akupunktur veya diğer yöntemler ilaçların yerine geçmez. 2026 GETAT yönetmeliği, uygulamaların diğer tedavileri aksatamayacağını yazar. Uygunluk yoksa yöntem dayatılmaz.",
        ],
      },
      {
        id: "getat-yeri",
        title: "GETAT bu tabloda nerede durur?",
        paragraphs: [
          "NCCIH, fibromiyaljide akupunktur dahil bazı tamamlayıcı yaklaşımların araştırıldığını, kanıtın ise sınırlı veya belirsiz kaldığını yazar. NINDS, bazı ME/CFS kişilerinde ağrı için akupunkturun konuşulabildiğini aktarır; bu, herkese öneri değildir. Kanıt sınırı kişiye açık söylenir.",
          "Hacamat veya ozon, yorgunluğu açıklayan bir slogan olarak kullanılmaz. Kan tablosu, enfeksiyon ve ilaçlar görülmeden bu yöntemler açılmaz. Tamamlayıcı katman, uyku ve yaşam düzeninin yerine konmaz.",
          "NCCIH, fibromiyaljide psikolojik ve fiziksel yaklaşımların genellikle güvenlik kaydı taşıdığını, ancak bazılarının bu tabloya göre uyarlanması gerektiğini belirtir. Uyarlama, kişinin ağrı ve yorgunluk eşiğine göredir. Aynı seans yükü herkese uymaz.",
          "Klinik fibromiyalji ve kronik yorgunluk sayfaları, destek yaklaşımını hizmet dilinde anlatır. Bu yazı o sayfaların yerine geçmez; uyku, alışkanlık ve takip omurgasını genişletir.",
        ],
      },
      {
        id: "yalova-butuncul",
        title: "Yalova'da bütüncül destek nasıl planlanır?",
        paragraphs: [
          `Değerlendirme ${adres} adresinde randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. İlk görüşmede uyku, efor sonrası kötüleşme, ağrı yayılımı ve ilaçlar birlikte okunur. Telefonla tanı konmaz.`,
          "Çınarcık, Termal veya şehir dışından gelenlerde yol yorgunluğu da hesaba katılır. Uzun yol, aynı gün yoğun uygulamayla birleşmeyebilir. İzlem aralığı, kişinin kapasitesine göre konuşulur.",
          "Bütüncül sağlık rehberi ve GETAT çerçevesi, bu yazının komşu metinleridir. Karar, metinden değil muayeneden ve gerektiğinde ilgili branş iş birliğinden çıkar.",
        ],
      },
    ],
    sources: [kaynak.nindsMecfs, kaynak.fibro, kaynak.getat, kaynak.whoStrategy],
    faqs: [
      {
        question: "Kronik yorgunluk ile fibromiyalji aynı mıdır?",
        answer:
          "Hayır. Belirtiler örtüşebilir ama aynı tablo değildir. Ayrım hekim değerlendirmesine aittir.",
      },
      {
        question: "Uyku düzelince tablo kapanır mı?",
        answer:
          "Uyku destek planının parçasıdır; tek başına sonuç vaadi değildir. Takip sürer.",
      },
      {
        question: "Egzersiz herkese aynı mıdır?",
        answer:
          "Hayır. Efor sonrası kötüleşme olan kişide yük dikkatle konuşulur. Zorlayıcı program dayatılmaz.",
      },
      {
        question: "GETAT ilaçların yerini alır mı?",
        answer:
          "Almaz. Uygun bulunursa tamamlayıcı katman olarak konuşulabilir.",
      },
      {
        question: "Hangi durumda önce başka branş gerekir?",
        answer:
          "Kilo kaybı, ateş, ilerleyici güç kaybı veya yeni nörolojik bulgu gibi kırmızı bayraklarda ilgili branş ertelenmez.",
      },
      {
        question: "Bu yazı kişisel tedavi planı mıdır?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      {
        href: `${clinic}/hizmetler/fibromiyalji`,
        title: "Yalova fibromiyalji desteği: uyku, ağrı ve takip",
      },
      {
        href: `${clinic}/hizmetler/kronik-yorgunluk-sendromu`,
        title: "Kronik Yorgunluk Sendromu",
      },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      {
        href: `${blog}/yazilar/fibromiyalji-ile-yasam/`,
        title: "Fibromiyalji ile Yaşam",
      },
      {
        href: `${blog}/yazilar/kronik-yorgunluk-nedenleri-yonetimi/`,
        title: "Kronik Yorgunluk Nedenleri ve Yönetimi",
      },
      {
        href: `${blog}/rehberler/butuncul-saglik/`,
        title: "Bütüncül Sağlık Rehberi",
      },
    ],
  }),
];
