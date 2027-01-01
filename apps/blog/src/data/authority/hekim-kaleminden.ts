import type { ClusterContent, ContentSection, ExternalSource } from "./types";

const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";
const telefon = "0505 244 51 23";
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
  fibro: {
    title: "Fibromyalgia: In Depth",
    publisher: "National Center for Complementary and Integrative Health",
    url: "https://www.nccih.nih.gov/health/fibromyalgia-in-depth",
  },
  nindsMecfs: {
    title: "ME/CFS (Myalgic Encephalomyelitis/Chronic Fatigue Syndrome)",
    publisher: "National Institute of Neurological Disorders and Stroke",
    url: "https://www.ninds.nih.gov/health-information/disorders/mecfs-myalgic-encephalomyelitischronic-fatigue-syndrome",
  },
  nicePain: {
    title: "Chronic pain (primary and secondary) in over 16s",
    publisher: "NICE",
    url: "https://www.nice.org.uk/guidance/ng193",
  },
  aadToxin: {
    title: "Botulinum toxin therapy: Overview",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview",
  },
  aadFaq: {
    title: "Botulinum toxin therapy: FAQs",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs",
  },
  ozoneSafety: {
    title: "The Potential Toxicity of Ozone: Side Effects and Contraindications of Ozonetherapy",
    publisher: "PMC7498876",
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7498876/",
  },
  ozoneReview: {
    title:
      "Medical ozone: mechanisms, biological effects and clinical evidence—a narrative review",
    publisher: "Frontiers in Medicine / PMID 42292274",
    url: "https://pubmed.ncbi.nlm.nih.gov/42292274/",
  },
  acupuncture: {
    title: "Acupuncture: What You Need To Know",
    publisher: "National Center for Complementary and Integrative Health",
    url: "https://www.nccih.nih.gov/health/acupuncture-what-you-need-to-know",
  },
  whoAcupuncture: {
    title: "WHO benchmarks for the practice of acupuncture",
    publisher: "World Health Organization",
    url: "https://www.who.int/publications/i/item/978-92-4-001688-0",
  },
  aadAging: {
    title: "Skin care tips for healthy aging",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging",
  },
  meso: {
    title: "An Update on Facial Skin Rejuvenation Effectiveness of Mesotherapy",
    publisher: "Journal of Craniofacial Surgery / PMID 34516073",
    url: "https://pubmed.ncbi.nlm.nih.gov/34516073/",
  },
  prpFace: {
    title: "Platelet rich plasma for facial rejuvenation: an overview of systematic reviews",
    publisher: "Blood Transfusion / PMID 38557322",
    url: "https://pubmed.ncbi.nlm.nih.gov/38557322/",
  },
  ttbEtik: {
    title: "Hekimlik Meslek Etiği Kuralları",
    publisher: "Türk Tabipleri Birliği",
    url: "https://www.ttb.org.tr/kollar/hukuk/mevzuat",
  },
} satisfies Record<string, ExternalSource>;

function sayfa(input: Omit<ClusterContent, "lastUpdated">): ClusterContent {
  return { ...input, lastUpdated: updated };
}

function hekimNotu(hizmetTitle: string): ContentSection {
  return {
    id: "hekim-notu",
    title: "Hekim notu",
    paragraphs: [
      `Her birey farklıdır; uygunluk yüz yüze değerlendirme ile belirlenir. Muayenehanem ${adres} adresindedir. Randevu ve bilgi için ${telefon} numarasını arayabilirsiniz.`,
      `Muayene öncesi hazırlık için klinik sitemizdeki hazırlık sayfasını (uzmdrmuratcokay.com.tr/hazirlik) ve ${hizmetTitle} bilgilendirmesini okumanızı öneririm. Bu yazının altındaki ilgili sayfa bağlantıları bu iki adresi de içerir. Bu içerik bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Karar, metinden değil hekim muayenesinden ve bilgilendirilmiş rızadan sonra konuşulur.`,
    ],
  };
}

export const clusters: ClusterContent[] = [
  sayfa({
    slug: "hacamat-oncesi-sonrasi-hekim-notlari",
    metaTitle: "Hacamat Öncesi ve Sonrası Notları",
    title:
      "Hacamat (Tıbbi Kupa) Öncesi ve Sonrası Hastalarıma Neleri Özellikle Anlatıyorum?",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Hekimin Kaleminden: Yalova'da hacamat öncesi ve sonrası hekim notları. İlaçlar, kronik hastalık farkındalığı, steril GETAT ortamı ve yüz yüze değerlendirme.",
    keywords: [
      "hacamat öncesi sonrası",
      "tıbbi kupa hekim notları",
      "yalova hacamat değerlendirme",
      "hacamat sterilite",
      "hekim kaleminden hacamat",
    ],
    introduction: [
      "Muayenehanemde hastalarımla görüşürken en sık karşılaştığım sorulardan biri şudur: «Hocam, hacamattan önce ve sonra nelere dikkat etmeliyim?» Bu soruyu, tek sayfalık bir yasak listesiyle geçiştirmeyi doğru bulmam. Çünkü hazırlık ve sonrası bakım, uygulamanın kendisi kadar hekimlik konusudur. Ben Uzm. Dr. Yaşar Murat Çokay olarak Yalova Merkez'deki muayenehanemde tıbbi kupayı, önce öykü ve uygunluk üzerinden konuşurum.",
      "Bu yazı, Hekimin Kaleminden serisinin parçasıdır. Amaç, evde kupa tarifi vermek değil; yüz yüze değerlendirmede neleri neden sorduğumu sakin bir dille anlatmaktır. Genel bilgilendirmedir; tanı veya sonuç vaadi içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Hekimin muayenede seçtiği cilt bölgeleri",
      howPerformed:
        "Hekim değerlendirmesi ve bilgilendirilmiş rıza sonrasında, yetkili sağlık ortamında konuşulan tıbbi bir uygulamadır. Evde uygulama anlatılmaz.",
      preparation:
        "İlaç ve bitkisel ürün listesi, kronik hastalıklar, gebelik, cilt durumu ve önceki uygulamalar görüşmede sorulur.",
      followup:
        "İşlem sonrası bakım ve erken uyarı bulguları aynı gün anlatılır. Kişisel talimat hekimden gelir.",
      contraindication:
        "Anemi, kanama eğilimi, aktif cilt enfeksiyonu, gebelik ve bazı ilaçlar planı durdurabilir. Kesin dışlama muayeneye aittir.",
    },
    sections: [
      {
        id: "yuz-yuze",
        title: "Yüz yüze görüşmede neden acele etmem?",
        paragraphs: [
          "Hekim olarak benim temel yaklaşımım şudur: istek tek başına plan değildir. Kişi «hacamat istiyorum» dediğinde önce şikâyetin ne zamandır sürdüğünü, hangi hekimlerin görüldüğünü, hangi tetkiklerin yapıldığını ve günlük işlevin nasıl etkilendiğini dinlerim. Bu dinleme, uygulamayı satmak için değil; ilgili hekimlik alanını ertelememek içindir.",
          "NCCIH, kupa uygulamasında kuru ve yaş biçimleri ayırır; kanla temas edebilen malzemenin sterilize edilmeden paylaşılmasının kan yoluyla bulaşan hastalık riski taşıdığını belirtir. Bu çerçeve, «hızlı seans» dilini kapatır. Yalova'daki kliniğimde değerlendirme yaparken hijyen, kayıt ve rıza, tekniğin önünde durur.",
          "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği, uygulamaların diğer tıbbi tedavileri aksatacak biçimde yapılamayacağını yazar. Bu cümleyi muayene odasında da kurarım. Hacamat, mevcut takibin yerine geçmez; uygun bulunursa tamamlayıcı bir katman olarak konuşulabilir veya hiç açılmayabilir.",
          "Çınarcık, Termal veya şehir dışından gelen kişilerde de aynı sırayı korurum. Yol süresi, randevu gününü kısaltan bir gerekçe değildir. Acele, hijyen ve öykü derinliğini bozuyorsa tempo yavaşlar.",
          "Kişi bazen sosyal medyada gördüğü bir uygulamayı birebir ister. Ben o görüntüyü tıbbi hedef saymam. Uygunluk, kişinin kendi cildi, ilaçları ve kronik hastalık yüküyle kurulur.",
        ],
      },
      {
        id: "ilac-kronik",
        title: "Kan sulandırıcılar ve kronik hastalıklarda neyi özellikle sorarım?",
        paragraphs: [
          "Kan sulandırıcı veya antiagregan kullanan kişide risk değişir. Bu ilaçları «doğal yöntem için keserim» diye bırakmamalarını özellikle söylerim. İlaç, ilgili hekim onayı olmadan kesilmez. Gizlemek, kanama riskini değiştirir; planı ertelemek ise güvenlik kararıdır.",
          "Anemi, kolay morarma, diş eti kanaması, yakın dönemde kan bağışı veya cerrahi öyküsü de aynı masada durur. PMID 29436369, kan sulandırıcı, gebelik, anemi ve akut enfeksiyonu göreli sınırlar arasında anar; organ yetmezliği ve hemofili gibi tabloları daha ağır dışlama tartışmasına alır. Ben bu listeyi ezberletmem; öyküye göre genişletirim.",
          "Kontrolsüz şeker, aktif enfeksiyon, ateşli dönem veya ağır bağışıklık baskılanması varken acele uygulama önermem. Kronik hastalık «var» demek yetmez; kontrol altında olup olmadığı, son laboratuvar ve ilgili branş kaydı konuşulur. Bitkisel ürün ve reçetesiz takviyeler de ilaç listesine yazılır; doğal olan her ürün risksiz değildir.",
          "Diyabet, tansiyon veya kalp izlemi olan kişide ilgili branş kaydı yoksa önce onu isterim. GETAT uygulaması, bu izlemin yerine geçmez. Kontrolsüz dönemlerde destek katmanı açılmaz.",
          "Kadınlarda adet dönemi, gebelik şüphesi ve lohusalık ayrıca sorulur. Bu bilgi saklanarak randevu alınmamalıdır. Emzirme de otomatik onay değildir.",
        ],
      },
      {
        id: "steril-getat",
        title: "Neden hekim denetimli, steril GETAT ortamını önemsiyorum?",
        paragraphs: [
          "Ev tipi veya yetkisiz ortamda yapılan uygulamalar bu yazının konusu değildir ve önerilmez. Tek kullanımlık malzeme, cilt hazırlığı, atık yönetimi ve ortam temizliği vazgeçilmezdir. NCCIH'nin uyarıları, steriliteyi «lüks» değil güvenlik omurgası yapar.",
          "Kişi, uygulayıcının hekimliğini ve ortamın niteliğini sorma hakkına sahiptir. Anlaşılmayan onam, onam değildir. Rıza formunda yöntemin ne olduğu, ne olmadığı, olası istenmeyen etkiler ve alternatifler sade dille yer alır. Soru sormadan imza dayatmam.",
          "Yalova dışından feribot veya uzun araç yolundan gelenlerde aynı gün yoğun uygulama dayatmayabilirim. Yol yorgunluğu, açlık ve susuzluk, tahammülü değiştirir. Hazırlık, ulaşımı da hesaba katar.",
          "Atık yönetimi ve kayıt, görünmeyen ama kritik parçalardır. Kişi, «hızlı ve iz bırakmayan seans» vaadiyle steriliteyi sorgulamaktan çekinmemelidir. Güvenlik sorusu ayıp değildir.",
          "Muayenehanemde kullanılan malzemenin niteliğini ve acil durumda ne yapılacağını anlatırım. Anlaşılmayan cümle, rızanın parçası sayılmaz.",
        ],
      },
      {
        id: "once-gun",
        title: "İşlem gününden önce pratikte neleri anlatırım?",
        paragraphs: [
          "Herkese aynı açlık veya aynı menü yazmam. Son öğünün zamanı, aşırı aç veya aşırı tok gelip gelinmediği, sıvı alımı ve alkol kullanımı sorulur. Amaç, işlem sırasında ani halsizlik riskini azaltacak sakin bir zemin bırakmaktır. «Temizlik diyeti» sloganı tıbbi bir hazırlık değildir.",
          "Cilt bütünlüğü, aktif döküntü, açık yara veya yakın zamanda geçirilmiş başka bir işlem bakılır. Uygulama bölgesindeki lezyon, o bölgeyi durdurabilir; bazen tüm planı erteler. Kişi, kaşıntı veya akıntıyı «önemsiz» diye küçültmemelidir.",
          "Beklenti ölçülür. «Tek seansta bitsin» isteği ile «ağrı yükümü yönetmeme destek olsun» isteği aynı plan değildir. Kanıt düzeyi abartılmaz. NCCIH, kupa araştırmalarının çoğunun düşük nitelikli olduğunu ve ağrı dışında yeterli yüksek nitelikli kanıt bulunmadığını belirtir. Bu sınırı bilerek karar vermesini isterim.",
          "Alkol, aşırı kafein veya uykusuz bir gecenin ardından aynı gün işlem dayatılmayabilir. Hazırlık, yalnızca cilt değil genel durumdur.",
          "Önceki yaş veya kuru kupa öyküsü, yeni seansın otomatik onayı değildir. Koşullar değiştiyse plan yeniden kurulur.",
        ],
      },
      {
        id: "sonra-gun",
        title: "İşlem sonrasında hangi uyarıları özellikle veririm?",
        paragraphs: [
          "İşlem sonrası bakım, kişisel talimatla anlatılır; internet listesi yerine geçmez. Erken uyarı bulguları aynı gün netleşir: yayılan kızarıklık, ateş, beklenmeyen halsizlik veya kanama. Beklemek yerine iletişim kurulmasını isterim.",
          "NCCIH, kupa izinin başka bir hekim tarafından darp sanılmaması için kaynağının anlatılması gerektiğini de belirtir. İz veya geçici renk değişikliği olabilir; kalıcı iz öyküsü olanlarda yeni yer seçimi ayrıca konuşulur. Duş, giysi sürtünmesi ve güneş gibi günlük ayrıntılar kişiye göre söylenir.",
          "Seans sayısı baştan kilitlenmez. Yanıt, tahammül ve günlük işlev izlenerek sonraki adım konuşulur. Hacamat kilo, yorgunluk veya ağrıyı «bitirmez». Bütüncül planda bir destek katmanı olarak durabilir veya hiç uygun olmayabilir.",
          "İşlem bölgesine sıkı giysi sürtünmesi, yoğun spor veya sauna gibi yükler kişiye göre sınırlanabilir. Bu sınırlar cezalandırma değil tahammül korumasıdır.",
          "Kontrol ihtiyacı varsa önceden netleşir. Yalova dışından gelenlerde telefon veya kontrol randevusu, sürecin parçası olarak konuşulur.",
        ],
      },
      {
        id: "gunluk-pratigi",
        title: "Günlük hayata dönüşü nasıl konuşurum?",
        paragraphs: [
          "İşlem sonrası tempo, kişinin işi, yolculuğu ve uyku düzenine göre değişir. Aynı gün ağır spor, sauna veya uzun yol herkese uygun olmayabilir. Bu sınırları korkutmak için değil, tahammülü korumak için anlatırım.",
          "Cilt bölgesindeki geçici renk değişikliği veya hassasiyet, kişinin giysi ve güneş planını etkileyebilir. Kişisel talimat, genel internet listesinin yerini tutar. Anlaşılmayan bir noktayı sormasını isterim.",
          "Ertesi gün kendini iyi hisseden kişi, takibin bittiğini sanmamalıdır. Erken uyarı bulguları için iletişim kapısı açık tutulur. Beklemek yerine sormak daha güvenlidir.",
          "Yalova Merkez'deki muayenehanemde kontrol ihtiyacı varsa bunu peşinen söylerim. Uzak ilçeden gelenlerde telefonla kısa kontrol konuşması da sürecin parçası olabilir; bu, acil servis yerine geçmez.",
        ],
      },
      {
        id: "etik-sinir",
        title: "Etik sınır: neyi vaat etmem, neyi reddederim?",
        paragraphs: [
          "Hacamatı kilo, «toksin atma» veya hastalığı bitirme sloganıyla konuşmam. Vücudun atık yönetimi böbrek, karaciğer ve solunum ile yürür. Slogan, tıbbi anlatının yerini tutmaz.",
          "Uygun olmayan talep reddedilebilir. Ret, kişiyi cezalandırmak değil riski görmektir. İkinci görüş hakkı saklıdır. Bu yazı başka bir hekimin planını kapatmaz. Kişi, mevcut dermatoloji veya ilgili branş takibini bırakmadan destek konuşabilir; tamamlayıcı katman omurgayı devirmez.",
          "12 Kasım 2025 tanıtım çerçevesi, yasaklı tanıtım unsurlarını sınırlar. Bu yüzden sonuç sözü, üstünlük iddiası ve yasaklı görsel dili kullanmam. Dürüst bilgilendirme, hekimlik sorumluluğunun parçasıdır.",
          "Sonuç olarak hazırlık ve sonrası bakım, uygulamanın süsü değil omurgasıdır. Karar, metinden değil yüz yüze değerlendirmeden çıkar.",
        ],
      },
      hekimNotu("Hacamat"),
    ],
    sources: [kaynak.cupping, kaynak.cuppingReview, kaynak.getat, kaynak.tanitim],
    faqs: [
      {
        question: "Hacamat öncesi ilaçlarımı kesmeli miyim?",
        answer:
          "Hayır. Özellikle kan sulandırıcılar ilgili hekim onayı olmadan kesilmez. Listeyi paylaşmak gerekir; gizlemek riski değiştirir.",
      },
      {
        question: "İlk görüşmede hemen uygulama yapılır mı?",
        answer:
          "Her zaman değil. Uygunluk netleşmeden işlem açılmayabilir. Karar muayeneye aittir.",
      },
      {
        question: "Evde kupa uygulamak güvenli midir?",
        answer:
          "Bu yazı evde uygulamayı önermez. Yetki, hijyen ve kayıt hekimlik ortamına aittir.",
      },
      {
        question: "İşlem sonrası ne zaman haber vermeliyim?",
        answer:
          "Yayılan kızarıklık, ateş, beklenmeyen halsizlik veya kanamada aynı gün iletişim kurulur. Kişisel talimat hekimden gelir.",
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
        title: "Yalova hacamat nasıl yapılır ve hekim değerlendirmesi",
      },
      { href: `${clinic}/hazirlik`, title: "Muayene öncesi hazırlık" },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      {
        href: `${blog}/yazilar/hacamat-oncesi-hazirlik/`,
        title: "Hacamat Öncesi Hazırlık",
      },
      {
        href: `${blog}/yazilar/hacamat-nedir-bilimsel-perspektif/`,
        title: "Hacamat Nedir? Bilimsel Perspektif",
      },
    ],
  }),

  sayfa({
    slug: "fibromiyalji-butuncul-degerlendirme-hekim-notlari",
    metaTitle: "Fibromiyalji Bütüncül Değerlendirme",
    title:
      "Kronik Yorgunluk ve Fibromiyaljide Bütüncül Değerlendirme: Muayenehanemde Nelere Bakıyorum?",
    pillarSlug: "butuncul-saglik",
    category: "butuncul-saglik",
    description:
      "Hekimin Kaleminden: Kronik yorgunluk ve fibromiyaljide uyku, stres, ağrı örüntüsü ve GETAT seçeneklerinin yüz yüze bütüncül değerlendirilmesi.",
    keywords: [
      "fibromiyalji bütüncül değerlendirme",
      "kronik yorgunluk hekim notları",
      "yalova fibromiyalji",
      "akupunktur ozon yaşam alışkanlığı",
      "hekim kaleminden fibromiyalji",
    ],
    introduction: [
      "Muayenehanemde «her yerim ağrıyor ve hiç dinlenmiyorum» cümlesini sık duyarım. Bu cümle tek bir tanı ve tek bir yöntem doğurmaz. Ben Uzm. Dr. Yaşar Murat Çokay olarak kronik yorgunluk ile fibromiyaljiyi yan yana okurum; ama aynı plan diye birleştirerek acele etmem. Hekim olarak benim temel yaklaşımım, önce bütün öyküyü dinlemektir.",
      "Bu yazı, Hekimin Kaleminden notlarımdır. Uyku, stres, ağrı örüntüsü, günlük alışkanlıklar ve uygunsa GETAT seçeneklerinin standart hekim takibiyle nasıl birlikte konuşulduğunu anlatır. Genel bilgilendirmedir; tanı veya sonuç vaadi içermez.",
      "Yalova Merkez'deki muayenehanemde bu değerlendirmeyi acele etmeden kurarım. Kişi, mevcut branş randevularını bırakmadan gelir. Benim işim, destek katmanını doğru yere koymak ve gerekmeyen yöntemi dayatmamaktır. Telefonla tanı veya plan verilmez; yüz yüze dinleme gerekir.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Tüm vücut; günlük işlev, uyku ve ağrı örüntüsü",
      howPerformed:
        "Değerlendirme öykü, uyku, hareket kapasitesi ve mevcut branş takibiyle yapılır. Tek bir işlem vaadi yoktur.",
      preparation:
        "İlaç listesi, uyku öyküsü, efor sonrası kötüleşme, ağrı haritası ve önceki tetkikler paylaşılır.",
      followup: "İşlev, uyku ve alevlenme günlüğü hekim takibinde konuşulur.",
      contraindication:
        "Ateş, kilo kaybı, ilerleyici güç kaybı veya yeni nörolojik bulgu bütüncül destekten önce ilgili branşa yönlendirilir.",
    },
    sections: [
      {
        id: "butun-oyku",
        title: "Neden yalnızca «ağrı skoru» ile yetinmem?",
        paragraphs: [
          "Yalova'daki kliniğimde değerlendirme yaparken önce zaman çizelgesini kurarım: yakınma ne zamandır, dalgalı mı, efor sonrası kötüleşme var mı, sabah tutukluğu nasıl? NCCIH, fibromiyaljiyi yaygın ağrı, hassasiyet, yorgunluk ve uyku bozukluğu ile anlatır. NINDS ise ME/CFS'te dinlenmekle geçmeyen bitkinlik ve efor sonrası kötüleşmenin ayırt edici olabileceğini yazar. Örtüşme, aynı hazır planı doğurmaz.",
          "Kırmızı bayraklar bütüncül destekten önce gelir. Açıklanamayan kilo kaybı, gece terlemesi, ilerleyici güç kaybı, göğüs ağrısı veya yeni nörolojik bulguda ilgili branşı ertemem. Tamamlayıcı başlık bu tabloyu bekletmez.",
          "NICE kronik ağrı rehberi, kişiyi dinlemeyi ve gerçekçi hedefler kurmayı öne çıkarır. Ben de hedefi «yok etmek» dilinde değil; «daha düzenli uyumak», «kısa yürüyüşü sürdürmek», «işlevi korumak» gibi izlenebilir dilde konuşmayı tercih ederim.",
          "Ağrı haritasını dinlerken «her yer» cümlesini parçalara ayırırım: sabah mı artıyor, hareketle mi, istirahatle mi, uykuyu mu bölüyor? Bu ayrım, sonraki adımı belirler.",
          "İlaç yan etkisi, kansızlık, tiroit ve uyku apnesi gibi nedenler dışlanmadan etiketi yapıştırmam. İnternet listesi tanı değildir.",
        ],
      },
      {
        id: "uyku-stres",
        title: "Uyku, stres ve günlük alışkanlıklarda nelere bakarım?",
        paragraphs: [
          "Uyku bozulmuşsa ağrı eşiği ve yorgunluk birlikte büyüyebilir. Horlama, gündüz uyuklama, vardiya, gece bakımı, kafein zamanı ve ekran düzeni sorulur. Horlama ve gündüz uyuklama varsa uyku apnesi açısından ilgili değerlendirme ertelenmez. «Daha çok uyu» öğüdü tek başına yetmez.",
          "Stres ve bakım emeği, ağrı yükünü artırabilir. Günlük işleri küçük parçalara bölmek, ara vermek ve kapasiteyi zorlamamak bazı kişilerde işlevi korumaya yardım edebilir. Bu öneriler kişisel rehabilitasyon planı değildir; hekimle konuşulacak çerçevedir.",
          "Beslenme, tek diyet vaadi değildir. Öğün düzeni, aşırı kısıtlama ve sindirim yakınmaları bakılır. Takviye, kişinin kendi kararıyla eklenmez. Eksiklik şüphesi hekimce değerlendirilir.",
          "Bakım emeği, vardiya ve uzun feribot yolculuğu Yalova çevresinde sık görülen yüklerdir. Destek planı, kişinin gerçek gününü görmeden kurulmaz.",
          "Ruhsal yük konuşulabilir; bu, «hepsi psikolojik» demek değildir. Gerekirse ilgili branşa yönlendiririm. Bütüncül destek, ruh sağlığı takibinin rakibi değildir.",
        ],
      },
      {
        id: "getat-secenek",
        title: "Akupunktur, ozon ve yaşam rehberliğini nasıl konumlandırırım?",
        paragraphs: [
          "GETAT seçenekleri, standart hekim takibinin yerine geçmez. Akupunktur, bazı ağrı ve uyku yüklerinde tamamlayıcı katman olarak literatürde konuşulur; kanıt tanıya göre değişir ve abartılmaz. Ozon veya hacamat, yorgunluğu açıklayan slogan olarak kullanılmaz. Kan tablosu, enfeksiyon ve ilaçlar görülmeden bu yöntemler açılmaz.",
          "NCCIH, fibromiyaljide bazı tamamlayıcı yaklaşımların araştırıldığını, kanıtın ise sınırlı veya belirsiz kalabildiğini belirtir. Bu sınırı kişiye açık söylerim. Uygunluk yoksa yöntem dayatmam. «Hepsini tek uygulama çözer» dili kurulmaz.",
          "Yaşam alışkanlığı rehberliği, ilaç bırakma gerekçesi değildir. Romatoloji, nöroloji, fizik tedavi veya ilgili branş randevuları korunur. Bütüncül yaklaşım, branş hekimliğinin rakibi değil; uygunsa yanında duran bir katmandır.",
          "Akupunktur kaygısı olan kişide tempo yavaşlatılır; ozon veya hacamat ise kan ve ilaç güvenliği netleşmeden açılmaz. Her GETAT başlığı kendi süzgecini taşır.",
          "Yaşam alışkanlığı rehberliği, küçük ve sürdürülebilir adımlarla konuşulur. Zorlayıcı spor veya aşırı kısıtlama dayatmam.",
        ],
      },
      {
        id: "izlem",
        title: "İzlemde dalgalı seyri nasıl okurum?",
        paragraphs: [
          "İyi bir hafta, takibin bittiği anlamına gelmez. Alevlenme, yeni ilaç veya yeni tanı olduğunda plan güncellenir. NINDS, ağrı, uyku, ruhsal yük ve ortostatik yakınmalar için farklı uzmanlıkların gerekebileceğini yazar. Yalova pratiğinde kişi, mevcut branş randevularını bırakmadan destek konuşabilir.",
          "Çınarcık, Termal veya şehir dışından gelenlerde yol yorgunluğu da hesaba katılır. Uzun yol, aynı gün yoğun uygulamayla birleşmeyebilir. İzlem aralığı, kişinin kapasitesine göre konuşulur; sabit «seans kilidi» yoktur.",
          "Telefonla tanı konmaz. İlk görüşmede uyku, efor sonrası kötüleşme, ağrı yayılımı ve ilaçlar birlikte okunur. Karar, metinden değil muayeneden ve gerektiğinde ilgili branş iş birliğinden çıkar.",
          "Alevlenme günlüğü, tanı yerine geçmez; hekim takibinde gözlem aracı olabilir. İyi günler planı iptal etmez, kötü günler de umutsuzluk gerekçesi değildir.",
          "İkinci görüş hakkı saklıdır. Bu yazı başka bir hekimin planını kapatmaz.",
        ],
      },
      {
        id: "islev-hedefleri",
        title: "İşlev hedeflerini nasıl gerçekçi kurarım?",
        paragraphs: [
          "Hedefi «ağrıyı yok etmek» dilinde kurmam. Bunun yerine «sabah tutukluğunu yönetmek», «kısa yürüyüşü sürdürmek», «uyku düzenini korumak» gibi izlenebilir cümleler tercih ederim. Bu dil, düş kırıklığını azaltır.",
          "İyi bir hafta, planın bittiği anlamına gelmez. Kötü bir hafta da umutsuzluk gerekçesi değildir. Dalgalı seyir, kronik tabloların doğasında olabilir. İzlem eğri okur; tek kare fotoğraf okumaz.",
          "İş ve bakım yükü konuşulmadan egzersiz öğüdü vermem. Kapasiteyi zorlayan program, efor sonrası kötüleşmeyi büyütebilir. Nazik ve tolere edilen hareket, dayatmadan konuşulur.",
          "Kişi günlük işlerini küçük parçalara bölebilir; oturarak yapılan işleri tercih edebilir; ara vermeyi planlayabilir. Bunlar kişisel rehabilitasyon reçetesi değil, hekimle konuşulacak çerçevedir.",
        ],
      },
      {
        id: "ekip-yaklasimi",
        title: "İlgili branşlarla birlikte çalışmayı nasıl anlatırım?",
        paragraphs: [
          "Romatoloji, nöroloji, fizik tedavi, uyku hekimliği veya ruh sağlığı takibi gerekebilir. Bütüncül destek, bu kapıları kapatmaz; aksine gerektiğinde açar.",
          "GETAT seçenekleri uygun bulunursa tamamlayıcı katman olarak durabilir. Uygun değilse dayatmam. «Hepsini tek yöntem yönetir» cümlesi kurulmaz.",
          "Yalova coğrafyasında feribot ve ilçe yolları yorgunluğu artırabilir. Aynı güne uzun yol, uzun öykü ve uygulama yığılmaz. Tempo, kişinin kapasitesine göre kurulur.",
          "Bu yazı, fibromiyalji ve kronik yorgunluk hizmet sayfalarının yerine geçmez. Omurgayı genişletir. Karar muayeneden ve gerektiğinde ekip iş birliğinden çıkar.",
        ],
      },
      hekimNotu("Fibromiyalji"),
    ],
    sources: [kaynak.fibro, kaynak.nindsMecfs, kaynak.nicePain, kaynak.getat, kaynak.tanitim],
    faqs: [
      {
        question: "Kronik yorgunluk ile fibromiyalji aynı mıdır?",
        answer:
          "Hayır. Belirtiler örtüşebilir ama aynı tablo değildir. Ayrım hekim değerlendirmesine aittir. Öykü, uyku, efor sonrası kötüleşme ve kırmızı bayraklar birlikte okunur.",
      },
      {
        question: "GETAT ilaçların yerini alır mı?",
        answer:
          "Almaz. Uygun bulunursa tamamlayıcı katman olarak konuşulabilir. İlaç hekim onayı olmadan kesilmez. Branş takibi korunur; tamamlayıcı yaklaşım omurgayı devirmez.",
      },
      {
        question: "Egzersiz herkese aynı mıdır?",
        answer:
          "Hayır. Efor sonrası kötüleşme olan kişide yük dikkatle konuşulur. Zorlayıcı program dayatılmaz. Nazik ve tolere edilen hareket, kişinin gerçek gününe göre seçilir.",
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
        title: "Yalova fibromiyalji: destek süreci ve hekim değerlendirmesi",
      },
      {
        href: `${clinic}/hizmetler/kronik-yorgunluk-sendromu`,
        title: "Kronik Yorgunluk Sendromu",
      },
      { href: `${clinic}/hazirlik`, title: "Muayene öncesi hazırlık" },
      {
        href: `${blog}/yazilar/kronik-yorgunluk-fibromiyalji-butuncul-destek/`,
        title: "Kronik Yorgunluk ve Fibromiyaljide Bütüncül Destek",
      },
      {
        href: `${blog}/yazilar/fibromiyalji-ile-yasam/`,
        title: "Fibromiyalji ile Yaşam",
      },
    ],
  }),

  sayfa({
    slug: "dogal-gorunum-botoks-hekim-degerlendirmesi",
    metaTitle: "Doğal Görünüm Botulinum Değerlendirmesi",
    title:
      "Doğal İfadeyi Koruyarak Botulinum Toksini (Botoks): Hekim Gözüyle Denge Nasıl Kurulur?",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    description:
      "Hekimin Kaleminden: Botulinum toksini öncesi mimik analizi, donuk görünümden kaçınma, gerçekçi beklenti ve anatomik bireysellik.",
    keywords: [
      "doğal görünüm botoks",
      "botulinum toksini hekim değerlendirmesi",
      "mimik analizi",
      "yalova botoks değerlendirme",
      "hekim kaleminden botoks",
    ],
    introduction: [
      "Muayenehanemde hastalarımla görüşürken en sık duyduğum cümlelerden biri: «Hocam, donuk görünmek istemiyorum; sadece yorgun bakışımı yumuşatmak istiyorum.» Bu cümle, botulinum toksini değerlendirmesinin merkezidir. Ben Uzm. Dr. Yaşar Murat Çokay olarak önce mimik analizini yapmadan doz veya nokta konuşmam. Hekim olarak benim temel yaklaşımım, doğal ifadeyi koruyan bir denge aramaktır.",
      "Bu yazı, Hekimin Kaleminden notlarımdır. Filtreli fotoğrafı tıbbi hedef saymam; durağan ve hareketli yüzü, gün ışığına yakın koşulda okurum. Genel bilgilendirmedir; sonuç vaadi içermez.",
      "Yalova'daki kliniğimde dengeyi korumak bazen ertelemek, bazen de hiç uygulamamak anlamına gelir. Bu kararlar, kişinin isteğini yok saymak değil; ifadeyi ve güvenliği korumaktır. Anatomik bireysellik ve gerçekçi beklenti, doz konuşmasından önce gelir.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz kasları; özellikle glabella, alın ve göz çevresi bölgelerinin hekimce seçimi",
      howPerformed:
        "Hekim değerlendirmesi, mimik analizi ve bilgilendirilmiş rıza sonrasında konuşulur. Evde veya yetkisiz ortamda uygulama anlatılmaz.",
      preparation:
        "Beklenti, mimik örüntüsü, ilaçlar, nöromüsküler hastalık öyküsü ve önceki uygulamalar sorulur.",
      followup:
        "Erken izlem ve beklenmeyen asimetri veya yutma-nefes yakınması aynı gün iletişim gerektirir. Kişisel talimat hekimden gelir.",
      contraindication:
        "Gebelik, emzirme, aktif enfeksiyon ve bazı nöromüsküler hastalıklarda plan durdurulabilir. Kesin dışlama muayeneye aittir.",
    },
    sections: [
      {
        id: "mimik-analiz",
        title: "Mimik analizi neden her şeyden önce gelir?",
        paragraphs: [
          "Yalova'daki kliniğimde değerlendirme yaparken kişiden hem dinlenme hem konuşma hem de kaş çatma, gülme ve şaşırma hareketlerini isterim. Aynı çizgi, farklı kasların ortak işidir. «Alın çizgisi» diye tek noktaya indirgemek, ifadeyi bozabilir.",
          "Amerikan Dermatoloji Akademisi (AAD), botulinum toksininin belirli mimik çizgilerinde geçici etkiyle konuşulduğunu; etkinin kişiden kişiye değiştiğini belirtir. Bu geçicilik, «kalıcı çözüm» dilini kapatır. Ben de süre sözünü telefonda vermem; yüz hareketi görüldükten sonra konuşurum.",
          "Hiç mimik kalmasın isteği ile yorgun bakışı azaltayım isteği aynı plan değildir. İlk iş dinlemektir. Gerçekçi olmayan beklenti, etik bir red gerekçesi olabilir.",
          "Asimetri çoğu yüzde vardır. Asimetrinin tamamını silmek hedefi, doğal görünümü bozabilir. Bu yüzden «tam simetri» talebini temkinle dinlerim.",
          "Göz kapağı yükü, alın yüksekliği ve kaş duruşu birlikte okunur. Tek bölgeye bakarak plan kurmam.",
        ],
      },
      {
        id: "donukluk",
        title: "Donuk görünümden kaçınmak için dengeyi nasıl kurarım?",
        paragraphs: [
          "Denge, «daha az madde» sloganından ibaret değildir. Doğru yer, doğru derinlik, doğru aday ve doğru beklenti birlikte düşünülür. Anatomik bireysellik vardır: kaş yüksekliği, alın yüksekliği, göz kapağı yükü ve asimetri kişiden kişiye değişir.",
          "Aşırı zayıflatılmış alın, kaşın düşmesine veya ağır göz kapağı hissine yol açabilir. Bu nedenle «her çizgiyi sil» talebini, işlev ve ifadeyi koruyan bir çerçeveye çekerim. Bazen erteleme veya hiç uygulamama kararı da dengeyi korumanın parçasıdır.",
          "Önceki uygulamalar, marka adı ve zaman aralığı paylaşılmadan yeni plan kurulmaz. Bilinmeyen bir işlem üzerine ekleme yapmak risklidir. Kayıt yoksa önce netleştiririm.",
          "Konuşurken alın ve göz çevresi hareketinin kaybolması, kişinin «yabancı yüz» hissini artırabilir. Bu hissi küçümsemem; planı ona göre yumuşatırım.",
          "Erkek ve kadın yüzlerinde aynı çizgi farklı okunabilir. Cinsiyet kalıbı dayatmam; anatomi ve beklentiye bakarım.",
        ],
      },
      {
        id: "beklenti",
        title: "Gerçekçi beklentiyi nasıl konuşurum?",
        paragraphs: [
          "Botulinum toksini, yüzü yeniden tasarlayan bir araç değildir. Geçici bir yumuşatma yaklaşımı olarak konuşulur. AAD, etkinin zamanla azaldığını ve tekrar değerlendirme gerektirebileceğini yazar. Tekrar, otomatik tekrarlayan plan değildir; her seferinde uygunluk yeniden bakılır.",
          "Sosyal olay öncesi acele randevu, şişlik izlemi ve düzeltme için yeterli süre bırakmaz. Takvim, olaya göre değil tahammüle göre kurulur. Yaz ve yoğun güneş dönemlerinde cilt bakımı ve güneş koruması ayrıca konuşulur; bu, işlemin «mucizesi» değildir.",
          "12 Kasım 2025 tanıtım çerçevesi, yasaklı tanıtım unsurlarını açıkça sınırlar. Bu yazıda da o unsurlar yoktur. Dürüst cümle şudur: uygunluk yüz yüzedir; metin plan yerine geçmez.",
          "Filtreli fotoğraf veya ünlü yüzü tıbbi hedef olamaz. Değerlendirme, kişinin kendi yüzünde ve kendi ışığında yapılır. Aydınlatma, makyaj ve kamera açısı, çizgiyi olduğundan farklı gösterebilir; bu yüzden karar fotoğrafa göre değil muayeneye göre kurulur. Kişi, «şu karedeki gibi olsun» dediğinde o kareyi tıbbi ölçüt saymam; kendi mimik aralığını dinlerim.",
          "Etkinin zamanla azalması, başarısızlık değil yöntemin doğasıdır. Tekrar kararı her seferinde yeniden verilir. Aralığı kişiye göre konuşurum; sabit takvim dayatmam. Sosyal olay baskısı, güvenlik ve izlem süresinin önüne geçmez.",
        ],
      },
      {
        id: "guvenlik",
        title: "Güvenlik ve dışlama ölçütlerinde neleri özellikle sorarım?",
        paragraphs: [
          "Gebelik, emzirme, aktif enfeksiyon ve bazı nöromüsküler hastalıklar planı durdurabilir. İlaç listesi, alerji öyküsü ve önceki istenmeyen etkiler paylaşılır. Kişi, «önceki sefer sorun olmadı» diyerek yeni riskleri gizlememelidir.",
          "Nadir ama ciddi yakınmalar — yutma güçlüğü, nefes darlığı, yaygın güçsüzlük — beklenmez; olursa acil iletişim kurulur. Yerel morarma veya geçici baş ağrısı gibi olası etkiler rıza konuşmasının parçasıdır. Anlaşılmayan onam, onam değildir.",
          "Yetkisiz ortam ve onaylanmamış ürünler bu yazının dışındadır. FDA uyarıları, yasadışı pazarlanan ürünlerin riskini hatırlatır. Hekim denetimli ortam, güvenliğin parçasıdır.",
          "Nöromüsküler hastalık öyküsü, yutma güçlüğü veya nefes yakınması gizlenmemelidir. Bu bilgiler planı değiştirebilir.",
          "Lokal morarma olabilir. Makyaj ve spor gibi günlük ayrıntılar kişiye göre konuşulur; genel internet listesi kişisel talimat değildir.",
        ],
      },
      {
        id: "anatomi-bireysel",
        title: "Anatomik bireyselliği neden merkeze alırım?",
        paragraphs: [
          "Her yüz aynı alın yüksekliğine, aynı kaş duruşuna ve aynı göz kapağı yüküne sahip değildir. Bu yüzden standart bir «nokta şablonu» anlatmam. Şablon, kişinin anatomisini ezer.",
          "Asimetri çoğu yüzde vardır. Asimetrinin tamamını silmeye çalışmak, doğal ifadeyi bozabilir. Bazen küçük bir farkı bırakmak, yüzü daha tanıdık tutar.",
          "Önceki uygulamaların zamanı, dozu ve yeri bilinmeden yeni plan kurulmaz. Kayıt yoksa önce netleştiririm. Bilinmeyen işlem üzerine ekleme risklidir.",
          "Erkek ve kadın yüzlerinde aynı çizgi farklı anlam taşıyabilir. Cinsiyet kalıbı dayatmam; dinleme, muayene ve beklenti ölçümüyle ilerlerim.",
        ],
      },
      {
        id: "sonrasi-iletisim",
        title: "İşlem sonrası iletişimde neleri özellikle söylerim?",
        paragraphs: [
          "Erken dönemde lokal morarma veya geçici baş ağrısı olabilir. Bunlar kişiden kişiye değişir. Kişisel talimat, genel liste yerine geçer.",
          "Yutma güçlüğü, nefes darlığı veya yaygın güçsüzlük beklenmez; olursa gecikmeden iletişim kurulur. Bu uyarıyı rıza konuşmasının parçası yaparım.",
          "Sosyal olay takvimi, izlem süresini kısaltacaksa randevuyu öne çekmem. Tempo, tahammüle göre kurulur. Acele, dengeyi bozar.",
          "Etkinin zamanla azalması yöntemin doğasıdır. Tekrar kararı otomatik değildir; her seferinde mimik ve uygunluk yeniden bakılır.",
        ],
      },
      {
        id: "yalova-botoks-pratigi",
        title: "Yalova pratiğinde botulinum toksini değerlendirmesi nasıl sürer?",
        paragraphs: [
          "Değerlendirme Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki muayenehanede randevu ile yapılır. Mimik analizi yapılmadan doz konuşulmaz. Telefonla süre veya sonuç sözü verilmez.",
          "Çınarcık, Termal veya şehir dışından gelenlerde yol ve sosyal olay takvimi birlikte okunur. Acele randevu, izlem süresini kısaltacaksa tempo yavaşlatılır.",
          "Önceki uygulamalar, ilaçlar ve nöromüsküler hastalık öyküsü paylaşılır. Kayıt yoksa önce netleştirilir. Bilinmeyen işlem üzerine ekleme yapılmaz.",
          "Doğal ifadeyi korumak bazen daha az müdahale, bazen erteleme, bazen de red demektir. Bu kararlar hekimlik sınırının parçasıdır. Bu yazı kişisel plan değildir; yüz yüze değerlendirme gerekir.",
        ],
      },
      hekimNotu("Botulinum toksini uygulaması"),
    ],
    sources: [kaynak.aadToxin, kaynak.aadFaq, kaynak.ttbEtik, kaynak.tanitim],
    faqs: [
      {
        question: "Doğal görünüm her seferinde aynı mı olur?",
        answer:
          "Sonuç sözü verilmez. Denge; mimik analizi, anatomi ve gerçekçi beklentiyle konuşulur. Sonuç kişiden kişiye değişir. Donuk görünümü önlemek için ifade korunarak plan kurulur.",
      },
      {
        question: "Hiç mimik kalmamasını isteyebilir miyim?",
        answer:
          "İstek dinlenir; ancak ifade kaybı hedefi uygun bulunmayabilir. Etik red veya erteleme güvenlik kararıdır. Anatomik bireysellik, şablon planın önüne geçer.",
      },
      {
        question: "Etki ne kadar sürer?",
        answer:
          "Etki geçicidir ve kişiden kişiye değişir. Telefonla ay sözü verilmez; değerlendirme yüz yüzedir. Tekrar kararı her seferinde yeniden bakılır.",
      },
      {
        question: "Gebelikte uygulanır mı?",
        answer:
          "Gebelik ve emzirmede plan genellikle durdurulur. Kesin karar muayeneye aittir.",
      },
      {
        question: "Bu yazı kişisel uygulama planı mıdır?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/botoks`, title: "Botulinum Toksini Uygulaması" },
      { href: `${clinic}/hazirlik`, title: "Muayene öncesi hazırlık" },
      {
        href: `${blog}/yazilar/botoks-kimler-icin-uygundur/`,
        title: "Botoks Kimler İçin Uygundur?",
      },
      {
        href: `${blog}/yazilar/botulinum-toksini-oncesi-ve-sonrasi/`,
        title: "Botulinum Toksininde Öncesi ve Sonrası",
      },
      {
        href: `${blog}/yazilar/botulinum-toksini-sonrasi-dikkat/`,
        title: "Botulinum Toksininden Sonra Dikkat",
      },
    ],
  }),

  sayfa({
    slug: "ozon-tedavisi-en-sik-sorulan-7-soru-hekim-notlari",
    metaTitle: "Ozon Tedavisi: En Sık Sorulan 7 Soru",
    title: "Ozon Tedavisi Hakkında Yalova'da Bana En Sık Sorulan 7 Soru",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Hekimin Kaleminden: Yalova'da ozon tedavisi hakkında en sık sorulan 7 soruya hekim yanıtları. Uygunluk, G6PD, tiroit, seans planı ve güvenlik.",
    keywords: [
      "ozon tedavisi sık sorulan sorular",
      "yalova ozon hekim notları",
      "ozon G6PD",
      "ozon kimlere uygulanmaz",
      "hekim kaleminden ozon",
    ],
    introduction: [
      "Muayenehanemde ozon başlığı açıldığında sorular çoğu zaman aynı kapıdan girer: «Bana uyar mı?», «Kaç seans?», «Güvenli midir?» Ben Uzm. Dr. Yaşar Murat Çokay olarak bu soruları sakin ve net yanıtlamayı tercih ederim. Çünkü belirsiz vaat, güveni artırmaz; azaltır.",
      "Bu yazı, Hekimin Kaleminden serisinde Yalova'da bana en sık sorulan yedi soruyu toplar. Genel bilgilendirmedir; tanı veya sonuç vaadi içermez. Uygunluk yüz yüzedir.",
      "Ozon başlığını açarken kanıt sınırını da söylerim. Destek yaklaşımı konuşulabilir; mevcut tedavinin yerine geçen bir çözüm olarak sunulamaz. G6PD eksikliği, kontrolsüz hipertiroidi ve ilaç listesi, bu konuşmanın ilk süzgecidir. Ev tipi uygulama önerilmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Uygulama yolu hekim değerlendirmesinde seçilir",
      howPerformed:
        "Hekim değerlendirmesi ve bilgilendirilmiş rıza sonrasında, yetkili ortamda konuşulur. Evde uygulama anlatılmaz.",
      preparation:
        "Kronik hastalıklar, ilaçlar, G6PD, tiroit durumu ve önceki uygulamalar sorulur.",
      followup: "Erken uyarı bulguları aynı gün anlatılır. Kişisel talimat hekimden gelir.",
      contraindication:
        "G6PD eksikliği, kontrolsüz hipertiroidi ve bazı diğer durumlarda plan durdurulabilir. Kesin dışlama muayeneye aittir.",
    },
    sections: [
      {
        id: "soru-1",
        title: "1) Ozon herkese uygulanır mı?",
        paragraphs: [
          "Hayır. Ozon, «herkese iyi gelir» cümlesiyle konuşulmaz. Önce öykü, ilaçlar, laboratuvar ihtiyacı ve uygulama yolu netleşir. Sistemik iddialar ile yerel destek yaklaşımları birbirine karıştırılmamalıdır. Literatürdeki güvenlik tartışmaları, uygunluk süzgecini zorunlu kılar.",
          "Hekim olarak benim temel yaklaşımım, isteği dinlemek ama uygunluğu bağımsız değerlendirmektir. İstek tek başına gerekçe olmaz.",
          "Kilo, yorgunluk veya ağrı şikâyeti tek başına ozon endikasyonu değildir. Önce yakınmanın nedeni ve mevcut takip netleşir. Kan sayımı, enfeksiyon veya metabolik izlem ihtiyacı varsa bunlar ertelenmez. Ozon, eksik tetkikin yerine konmaz. Bu sıra, kişiyi yormak için değil zarar vermemek içindir.",
        ],
      },
      {
        id: "soru-2",
        title: "2) Kimlerde özellikle dururum?",
        paragraphs: [
          "G6PD eksikliği, ozon konuşmalarında sık anılan kritik bir dışlama başlığıdır. Kontrolsüz hipertiroidi de planı durdurabilir. Gebelik, ağır anemi, aktif kanama veya ilgili hekimin sakıncalı bulduğu tablolarda da eşik yükselir. Liste kapalı değildir; öyküye göre genişler.",
          "PMC7498876, ozonun potansiyel toksisite, yan etki ve kontrendikasyon tartışmasını derler. Ben bu kaynakları kişiye korkutmak için değil, sınırı göstermek için anlatırım. «Başka yerde yapıldı» demek, yeni bir onay değildir.",
          "Kanama eğilimi, aktif enfeksiyon ve bağışıklık baskılanması da eşiği yükseltir. Kişi «önemli değil» diye atlamamalıdır. Gebelik şüphesi ve lohusalık ayrıca sorulur. «Başka yerde yapıldı» cümlesi, güncel uygunluğun yerine geçmez. Her seans öncesi süzgeç yeniden kurulur.",
        ],
      },
      {
        id: "soru-3",
        title: "3) Değerlendirme nasıl ilerler?",
        paragraphs: [
          "Yalova'daki kliniğimde değerlendirme yaparken şikâyetin öyküsü, mevcut branş takibi, ilaç listesi ve beklenti birlikte okunur. Telefonla «uygunsunuz» denmez. Gerekirse laboratuvar veya ilgili branş kaydı istenir. GETAT yönetmeliği, uygulamaların diğer tedavileri aksatamayacağını yazar.",
          "Kişi, randevuya ilaç listesi, varsa son tahliller ve önceki uygulama notlarıyla gelirse görüşme daha nitelikli olur. Muayene öncesi hazırlık sayfası bu sırayı kolaylaştırır.",
          "Beklenti ölçülür. Sonuç sözü arayan talep, uygunluk muayenesinden önce durdurulabilir. Dürüst çerçeve, güvenin parçasıdır. Kişiye kanıt sınırını açık söylerim; belirsizliği saklamam. Bu yaklaşım, kısa vadede daha az «umut satar»; uzun vadede daha doğru hekimliktir.",
        ],
      },
      {
        id: "soru-4",
        title: "4) Kaç seans gerekir?",
        paragraphs: [
          "Sabit seans sayısı baştan kilitlenmez. Yanıt, tahammül ve günlük işlev izlenerek konuşulur. Sabit seans sayısı dayatması bu yazıda yoktur. Bir kişinin tahammül ettiği aralık, başka kişide uygun olmayabilir.",
          "Yol yorgunluğu olanlarda aynı gün yoğun plan dayatılmayabilir. İzlem, uygulamanın bittiği an değil sürecin parçasıdır.",
          "İzlem aralığı, kişinin iş-yaşam ritmine göre konuşulur. Aynı takvim herkese uymaz. Feribot ve uzun araç yolundan sonra aynı gün yoğun uygulama dayatılmayabilir. Bu tempo farkı, hizmetin eksikliği değil güvenlik tercihidir. Kişi, bir sonraki adımı tahammülüne göre birlikte planlarız.",
        ],
      },
      {
        id: "soru-5",
        title: "5) Ozon hangi yakınmaları «bitirir»?",
        paragraphs: [
          "Bitirme vaadi kurulmaz. Ozon, bazı bağlamlarda destek yaklaşımı olarak konuşulabilir; kilo, yorgunluk veya ağrıyı yok eden ana yöntem olarak sunulamaz. Kanıt düzeyi abartılmaz. Belirsizlik saklanmaz.",
          "Kişi «kökünden temizler» dili arıyorsa, bu beklentiyi dürüstçe durdururum. Yönetim ve destek dili, etik çerçevenin parçasıdır.",
          "Bütüncül planda uyku, hareket ve ilgili branş takibi çoğu zaman daha önde durur. Ozon, bu omurgayı devirmez. Yorgunluk veya kilo başlığında slogan dili kullanmam. Destek katmanı konuşulabilir; mevcut tedavinin yerine geçen çözüm olarak sunulamaz. Bu ayrım, güvenliğin ilk cümlesidir.",
        ],
      },
      {
        id: "soru-6",
        title: "6) Güvenlik ve istenmeyen etkiler nasıl anlatılır?",
        paragraphs: [
          "Rıza konuşmasında olası etkiler, uygulama yolu ve erken uyarı bulguları sade dille yer alır. Nefes darlığı, yaygın döküntü, beklenmeyen halsizlik veya lokal sorunlarda iletişim geciktirilmez. Anlaşılmayan onam, onam değildir.",
          "Yetkisiz ortam ve ev tipi uygulamalar önerilmez. Malzeme ve cihaz niteliği, güvenliğin parçasıdır. Kişi steriliteyi sorma hakkına sahiptir.",
          "Uygulama yolu değiştikçe risk profili de değişebilir. Bu yüzden «ozon» tek bir işlem gibi anlatılmaz; yol hekimce seçilir. Kişi, yolun neden seçildiğini ve neden seçilmediğini sorma hakkına sahiptir. Anlaşılmayan teknik cümle, rızanın parçası sayılmaz.",
        ],
      },
      {
        id: "soru-7",
        title: "7) Mevcut ilaçlarımı bırakır mıyım?",
        paragraphs: [
          "Hayır. Ozon, ilaç bırakma gerekçesi değildir. Özellikle tiroit, kan ve bağışıklık ilaçlarında ilgili hekim planı bozulmaz. Bitkisel ürünler de listede yer alır.",
          "Tamamlayıcı yaklaşım, «yerine» değil «yanında ve uygunsa» anlamına gelir. Bu ayrım, güvenliğin ilk cümlesidir.",
          "Bitkisel ürün ve reçetesiz takviyeler de ilaç etkileşimi açısından paylaşılır. Doğal olan her ürün risksiz değildir.",
        ],
      },
      {
        id: "yalova-ozon-pratigi",
        title: "Yalova pratiğinde ozon konuşmasını nasıl sürdürürüm?",
        paragraphs: [
          "Değerlendirme Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki muayenehanede randevu ile yapılır. Telefonla uygunluk kestirilmez. Öykü ve gerekirse laboratuvar görülmeden plan kurulmaz.",
          "Çınarcık, Termal, Armutlu veya şehir dışından gelenlerde yol yorgunluğu hesaba katılır. Aynı gün yoğun uygulama dayatılmayabilir. İzlem aralığı, kişinin ritmine göre konuşulur.",
          "Ozon, mevcut branş takibinin yerine geçmez. Tiroit, kan veya bağışıklık izlemi varsa ilgili hekim planı korunur. Tamamlayıcı katman, omurgayı devirmez.",
          "Kişi steriliteyi, uygulama yolunu ve erken uyarı bulgularını sorma hakkına sahiptir. Anlaşılmayan onam, onam değildir.",
        ],
      },
      {
        id: "ozon-ozet",
        title: "Yedi sorunun ortak özeti",
        paragraphs: [
          "Herkese uygulanmaz. G6PD eksikliği ve kontrolsüz hipertiroidi gibi başlıklarda eşik yükselir. Liste kapalı değildir.",
          "Seans sayısı baştan kilitlenmez. Sonuç sözü verilmez. İlaç bırakma gerekçesi yoktur.",
          "Güvenlik, rıza ve kayıt hekimlik ortamına aittir. Ev tipi uygulama önerilmez.",
          "Bu yazı, ozon hizmet sayfası ve komşu blog yazılarının yerine geçmez. Yedi sık soruyu hekim dilinde derinleştirir. Karar muayeneden çıkar.",
        ],
      },
      {
        id: "hasta-hazirlik-ozon",
        title: "Randevuya gelirken neleri özellikle hazırlamanızı isterim?",
        paragraphs: [
          "İlaç ve bitkisel ürün listesi, varsa son laboratuvar sonuçları ve önceki uygulama notları görüşmeyi kolaylaştırır. G6PD veya tiroit öyküsü varsa bunu saklamadan söylemenizi isterim.",
          "Muayene öncesi hazırlık sayfası, ziyaret öncesi soruları sakinleştirir. Bu sayfa da o sırayı destekler; yerine geçmez.",
          "Açlık, uzun yol ve uykusuzluk aynı güne biniyorsa bunu peşinen konuşuruz. Tempo, kişinin o günkü durumuna göre kurulur.",
          "Kişi, «başka yerde yapıldı» gerekçesiyle yeni onayı varsaymamalıdır. Her plan, güncel öyküyle yeniden kurulur. Güvenlik, tekrarlayan işlemlerde de ilk sorudur.",
        ],
      },
      hekimNotu("Ozon tedavisi"),
    ],
    sources: [kaynak.ozoneSafety, kaynak.ozoneReview, kaynak.getat, kaynak.tanitim],
    faqs: [
      {
        question: "G6PD eksikliğimde ozon uygulanır mı?",
        answer:
          "G6PD eksikliği kritik bir dışlama başlığıdır. Kesin karar muayeneye aittir; gizlenmemelidir. Liste kapalı değildir; öyküye göre genişler.",
      },
      {
        question: "Kontrolsüz hipertiroidide ne olur?",
        answer:
          "Kontrolsüz hipertiroidi planı durdurabilir. Önce ilgili hekim takibi netleşir. Ozon, tiroit izleminin yerine geçmez.",
      },
      {
        question: "Seans sayısı baştan söylenir mi?",
        answer:
          "Sabit seans sayısı dayatılmaz. Aralık, yanıt ve tahammüle göre konuşulur. Yol yorgunluğu olanlarda tempo ayrıca ayarlanır.",
      },
      {
        question: "İlaçlarımı ozon için kesmeli miyim?",
        answer:
          "Hayır. İlaç hekim onayı olmadan kesilmez. Ozon yerine geçen tedavi değildir.",
      },
      {
        question: "Bu yazı kişisel uygunluk kararı mıdır?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/ozon-tedavisi`, title: "Ozon Tedavisi" },
      { href: `${clinic}/hazirlik`, title: "Muayene öncesi hazırlık" },
      { href: `${clinic}/getat/ozon-kimlere-uygulanmaz`, title: "Ozon kimlere uygulanmaz?" },
      {
        href: `${blog}/yazilar/ozon-tedavisinin-kullanim-alanlari/`,
        title: "Ozon Tedavisinin Kullanım Alanları",
      },
      {
        href: `${blog}/yazilar/ozon-tedavisi-uygulama-yontemleri/`,
        title: "Ozon Tedavisi Uygulama Yöntemleri",
      },
    ],
  }),

  sayfa({
    slug: "ilk-kez-akupunktur-degerlendirmesi-hekim-notlari",
    metaTitle: "İlk Akupunktur Değerlendirmesi",
    title: "İlk Kez Akupunktur Değerlendirmesine Gelecekler İçin Hekim Notları",
    pillarSlug: "getat",
    category: "getat",
    description:
      "Hekimin Kaleminden: İlk akupunktur değerlendirmesi, iğne kaygısı, steril tek kullanımlık iğneler ve gerçekçi süreç perspektifi.",
    keywords: [
      "ilk kez akupunktur",
      "akupunktur hekim notları",
      "iğne kaygısı",
      "yalova akupunktur değerlendirme",
      "hekim kaleminden akupunktur",
    ],
    introduction: [
      "Muayenehanemde ilk kez akupunktur için gelen birçok kişi, soruyu utana sıkıla sorar: «Hocam, iğneden korkuyorum; yine de konuşabilir miyiz?» Ben Uzm. Dr. Yaşar Murat Çokay olarak bu kaygıyı küçümsemem. Hekim olarak benim temel yaklaşımım, korkuyu bastırmak değil; süreci sakin ve anlaşılır kılmaktır.",
      "Bu yazı, Hekimin Kaleminden notlarımdır. İlk hekim görüşmesinde neler olduğunu, steril tek kullanımlık iğneleri ve gerçekçi süreç perspektifini anlatır. Genel bilgilendirmedir; sonuç vaadi içermez.",
      "İlk kez gelen kişiye baskı yapmam. Bazen yalnızca dinlemek ve bilgilendirmek yeterlidir; uygulama başka güne kalabilir. Sterilite, rıza ve mevcut ilaç takibi, iğnenin teknik ayrıntısından önce gelir. Evde nokta denemesi anlatılmaz ve önerilmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/TherapeuticProcedure",
      bodyLocation: "Hekimin muayenede seçtiği noktalar",
      howPerformed:
        "Hekim değerlendirmesi ve bilgilendirilmiş rıza sonrasında, steril tek kullanımlık iğnelerle yetkili ortamda konuşulur. Evde uygulama anlatılmaz.",
      preparation:
        "İğne kaygısı, ilaçlar, kanama öyküsü, gebelik ve mevcut tedaviler sorulur.",
      followup:
        "Geçici lokal hassasiyet veya yorgunluk olabilir. Beklenmeyen nörolojik belirti iletişim gerektirir.",
      contraindication:
        "Kanama bozukluğu, enfeksiyon, gebelik ve gerçekçi olmayan beklenti planı değiştirebilir. Kesin dışlama muayeneye aittir.",
    },
    sections: [
      {
        id: "igne-kaygisi",
        title: "İğne kaygısını nasıl karşılarım?",
        paragraphs: [
          "Kaygı, uygunsuzluk demek değildir; ama planı değiştirir. Kişiye baskı yapmam. Önce neyin korkuttuğunu dinlerim: acı mı, kontrol kaybı mı, geçmiş olumsuz deneyim mi? Bu ayrım, tempo ve iletişim biçimini belirler.",
          "NCCIH, akupunkturun bazı durumlarda tamamlayıcı seçenek olarak konuşulduğunu; kanıtın tanıya göre değiştiğini belirtir. WHO akupunktur ölçütleri, eğitim, hijyen ve güvenli uygulamayı öne çıkarır. Ben de «her ağrıya iğne» dilini kullanmam.",
          "Bazen ilk görüşmede yalnızca değerlendirme yapılır; uygulama başka güne bırakılır. Bu erteleme, hizmet eksikliği değil güvenlik ve rıza kararıdır.",
          "Bazı kişiler önce yalnızca değerlendirme ve bilgilendirme ister. Bu tercihi saygıyla karşılarım. Rıza baskı altında kurulmaz. İlk ziyaretin çıktısı bazen «şimdilik uygulamayalım, önce şu branşa gidin» olabilir. Bu cümle, kapıyı kapatmak değil doğru sırayı kurmaktır.",
          "Çocukluk dönemi iğne korkusu ile tıbbi işlem kaygısı farklı olabilir. Ayırt etmek, iletişim dilini değiştirir. Kimi kişi iğneyi gördüğünde, kimi kişi belirsizlikten kaygılanır. Belirsizliği azaltmak için süreci adım adım anlatırım; baskı kurmam. Tempo, kişinin rahatladığı noktada ilerler.",
        ],
      },
      {
        id: "ilk-gorusme",
        title: "İlk hekim görüşmesinde neler olur?",
        paragraphs: [
          "Yalova'daki kliniğimde değerlendirme yaparken şikâyetin öyküsü, ilaçlar, önceki tetkikler ve beklenti birlikte okunur. Akupunktur, ilaç veya fizik tedavinin yerine geçmez. Kesişim, ilgili hekimle konuşulur.",
          "Anatomi, sterilite ve nokta seçimi hekimliğe aittir. Evde nokta haritası veya video tarifi vermem. Kişi, «internetten öğrendim» gerekçesiyle kendi başına denememelidir.",
          "Gerçekçi olmayan beklenti planı değiştirebilir. «Tek seansta bitsin» isteği ile «uyku ve ağrı yükümü yönetmeme destek olsun» isteği aynı süreç değildir. Kanıt sınırı açık söylenir.",
          "Ağrı tek başına gerekçe değildir. Neden araştırılmadan yalnızca iğne konuşulmaz. Gerekirse ilgili branş yönlendirmesi önce gelir. Görüntüleme veya laboratuvar ihtiyacı varsa tamamlayıcı katman bunu bekletmez. Akupunktur, tanı koymanın kısa yolu değildir.",
          "Migren, kas-iskelet ağrısı veya uyku yükü gibi başlıklarda kanıt tartışması farklıdır. Bu dağılımı saklamam. Kanıtın varlığı, o kişinin aday olduğu anlamına gelmez. Anatomi, ilaçlar, kaygı düzeyi ve beklenti ayrı süzgeçtir. Uygunluk yoksa yöntem dayatılmaz.",
        ],
      },
      {
        id: "sterilite",
        title: "Steril tek kullanımlık iğneler neden vazgeçilmezdir?",
        paragraphs: [
          "Tek kullanımlık steril iğne, güvenliğin omurgasıdır. Paylaşılan veya yeniden kullanılan malzeme kabul edilmez. Ortam temizliği ve atık yönetimi de aynı çerçevededir.",
          "Kanama bozukluğu, kan sulandırıcı kullanım, aktif enfeksiyon veya cilt lezyonu planı değiştirebilir. Gebelikte eşik yükselir. Liste, korkutmak için değil zarar vermemek içindir.",
          "Kişi steriliteyi sorma hakkına sahiptir. Soru, ayıp değildir. Anlaşılmayan onam, onam değildir.",
          "Cilt bütünlüğü bozulmuş bölgede acele iğne tercih etmem. Önce cilt sakinliği ve enfeksiyon riski bakılır.",
          "Kan sulandırıcı kullanan kişide morarma riski anlatılır. İlaç, ilgili hekim olmadan kesilmez. Bitkisel ürünler de listede yer alır. Doğal olan her ürün risksiz değildir. Gizlemek, güvenlik planını bozar.",
        ],
      },
      {
        id: "surec",
        title: "Gerçekçi süreç perspektifi nasıl kurulur?",
        paragraphs: [
          "Seans aralığı sabitleştirilmez. Yanıt, uyku, ağrı yükü ve günlük işlev izlenir. Erken dönemde geçici yorgunluk veya lokal hassasiyet olabilir. Beklenmeyen nörolojik belirti beklenmez; olursa iletişim kurulur.",
          "Çınarcık, Termal veya şehir dışından gelenlerde yol yorgunluğu hesaba katılır. Aynı gün uzun yol ve işlem birleşmeyebilir. Termal sezon yoğunluğu, acele seans dayatmasına dönüşmemelidir.",
          "GETAT yönetmeliği, uygulamaların diğer tedavileri aksatamayacağını yazar. Bu sınır, akupunktur için de geçerlidir. Takip, uygulamanın bittiği an değil sürecin parçasıdır.",
          "Yanıt yavaş ve dalgalı olabilir. Tek seansa bağlı sonuç iddiası yoktur. İzlem, sabır ve dürüst kayıt ister. İyi bir seans sonrası hissedilen rahatlama, planın bittiği anlamına gelmez. Kötü bir gün de umutsuzluk gerekçesi değildir; tempo birlikte ayarlanır.",
          "Kişi, seans sonrası olağan lokal hissi ile beklenmeyen belirtiyi ayırt etmeyi öğrenir. Bu ayrım, güvenlik eğitimidir.",
        ],
      },
      {
        id: "beklenti-akupunktur",
        title: "İlk kez gelenlere beklentiyi nasıl anlatırım?",
        paragraphs: [
          "Akupunktur, her ağrıda ilk tercih değildir. Kanıt tanıya göre değişir. Bu dağılımı saklamam. Kişi, sınırlı kanıtı bildikten sonra karar verebilmelidir.",
          "İlk görüşmenin çıktısı bazen yalnızca bilgilendirme ve yönlendirmedir. Uygulama başka güne bırakılabilir. Bu, eksik hizmet değil doğru sıradır.",
          "İlaç, fizik tedavi veya egzersiz planı varsa bunlar «eski yöntem» diye küçümsenmez. Tamamlayıcı katman, omurgayı devirmez.",
          "Kişi, seans sonrası olağan lokal hissi ile beklenmeyen belirtiyi ayırt etmeyi öğrenir. Bu ayrım güvenlik eğitimidir. Şüphede beklemek yerine sormak daha güvenlidir. İletişim kapısı, sürecin parçası olarak açık tutulur.",
        ],
      },
      {
        id: "yalova-akupunktur",
        title: "Yalova'da ilk değerlendirme günü nasıl akar?",
        paragraphs: [
          "Randevu ile gelirsiniz. Öykü, ilaçlar, kaygı düzeyi ve hedefler konuşulur. İğne kaygısı açıksa tempo yavaşlatılır. Baskı yapılmaz.",
          "Steril tek kullanımlık iğneler kullanılır. Paylaşılan malzeme kabul edilmez. Ortam ve atık yönetimi anlatılır. Kişi bu adımları sorma hakkına sahiptir; güvenlik sorusu ayıp değildir. Anlaşılmayan her adım yeniden anlatılır. Bu sabır, güvenliğin parçasıdır. Acele etmek zorunda değilsiniz. Sorularınız değerlidir.",
          "Uzak ilçeden gelenlerde yol ve işlem aynı güne yığılmayabilir. Termal sezon yoğunluğu, acele seans dayatmasına dönüşmemelidir.",
          "Bu yazı nokta haritası veya evde uygulama tarifi içermez. Karar, yüz yüze değerlendirme ve rızadan sonra konuşulur. İlk kez gelen kişi, soru sormaktan çekinmemelidir; anlaşılmayan cümle rızanın parçası sayılmaz.",
        ],
      },
      {
        id: "guvenlik-akupunktur",
        title: "Güvenlik sorularını neden teşvik ederim?",
        paragraphs: [
          "Sterilite, tek kullanımlık iğne, ortam ve atık yönetimi sorulabilir. Bu sorular ayıp değildir; rızanın parçasıdır.",
          "Kanama öyküsü, kan sulandırıcılar, gebelik ve aktif enfeksiyon paylaşılır. İlaç, ilgili hekim onayı olmadan kesilmez.",
          "Beklenmeyen nörolojik belirti, yaygın güçsüzlük veya nefes darlığı iletişim gerektirir. Olağan lokal hassasiyet ile acil bulgu ayırt edilir.",
          "Akupunktur, mevcut tedavinin yerine geçmez. GETAT çerçevesi, diğer tedavileri aksatmayı yasaklar. Bu sınırı muayene odasında da korurum.",
        ],
      },
      hekimNotu("Akupunktur"),
    ],
    sources: [kaynak.acupuncture, kaynak.whoAcupuncture, kaynak.getat, kaynak.tanitim],
    faqs: [
      {
        question: "İğneden korkuyorsam hiç gelmeyeyim mi?",
        answer:
          "Kaygı, görüşmeyi engellemez. Tempo ve plan kişiye göre konuşulur. Baskı yapılmaz. İlk görüşmede yalnızca değerlendirme de yeterli olabilir.",
      },
      {
        question: "İğneler steril midir?",
        answer:
          "Tek kullanımlık steril iğneler kullanılır. Paylaşılan malzeme kabul edilmez. Ortam temizliği ve atık yönetimi de güvenliğin parçasıdır.",
      },
      {
        question: "Akupunktur ilaçların yerini alır mı?",
        answer:
          "Almaz. Tamamlayıcı katman olarak konuşulabilir. İlaç hekim onayı olmadan kesilmez.",
      },
      {
        question: "İlk görüşmede uygulama zorunlu mudur?",
        answer:
          "Hayır. Uygunluk ve rıza netleşmeden işlem açılmayabilir.",
      },
      {
        question: "Bu yazı kişisel seans planı mıdır?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/akupunktur`, title: "Akupunktur" },
      { href: `${clinic}/hazirlik`, title: "Muayene öncesi hazırlık" },
      {
        href: `${blog}/yazilar/akupunktur-hangi-durumlarda-tercih-edilir/`,
        title: "Akupunktur Hangi Durumlarda Tercih Edilir?",
      },
      {
        href: `${blog}/yazilar/akupunktur-seans-sureci/`,
        title: "Akupunktur Seans Süreci",
      },
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
    ],
  }),

  sayfa({
    slug: "mezoterapi-ve-prp-kisiye-ozel-hekim-degerlendirmesi",
    metaTitle: "Mezoterapi ve PRP Değerlendirmesi",
    title:
      "Cilt Yaşlanmasında Mezoterapi ve PRP'ye Nasıl Karar Veriyorum? Kişiye Özel Değerlendirme",
    pillarSlug: "medikal-estetik",
    category: "estetik",
    description:
      "Hekimin Kaleminden: Cilt bariyeri, yaş, güneş maruziyeti ve hedeflere göre mezoterapi, PRP veya temel dermatolojik bakımın nasıl konuşulduğu.",
    keywords: [
      "mezoterapi prp hekim değerlendirmesi",
      "cilt yaşlanması kişiye özel",
      "yalova mezoterapi",
      "prp cilt değerlendirme",
      "hekim kaleminden mezoterapi",
    ],
    introduction: [
      "Muayenehanemde «mezoterapi mi PRP mi?» sorusu sık gelir. Ben Uzm. Dr. Yaşar Murat Çokay olarak bu soruyu, önce cilt bariyeri, yaş, güneş öyküsü ve kişinin hedefiyle okurum. Hekim olarak benim temel yaklaşımım, iki yöntemi yarıştırmak değil; o yüz için hangisinin — veya hiçbirinin — konuşulabilir olduğunu sakin biçimde ayırmaktır.",
      "Bu yazı, Hekimin Kaleminden notlarımdır. Abartısızdır. Genel bilgilendirmedir; sonuç vaadi içermez.",
      "Cilt yaşlanması tek bir işlemle «geri sarılmaz». Bariyer, güneş, yaş ve hedef birlikte okunur. Bazen doğru karar, mezoterapi veya PRP yerine temel bakımı güçlendirmektir. Bu sıralama, eksik hizmet değil hekimlik tercihidir.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz ve/veya hekimin seçtiği cilt bölgeleri",
      howPerformed:
        "Hekim değerlendirmesi, cilt analizi ve bilgilendirilmiş rıza sonrasında konuşulur. Evde uygulama anlatılmaz.",
      preparation:
        "Cilt bariyeri, güneş öyküsü, ilaçlar, aktif enfeksiyon ve hedefler sorulur.",
      followup:
        "Kızarıklık, hassasiyet ve güneş koruması kişiye göre anlatılır. Kişisel talimat hekimden gelir.",
      contraindication:
        "Aktif enfeksiyon, bozulmuş bariyer, gebelik ve bazı hastalıklarda plan durdurulabilir. Kesin dışlama muayeneye aittir.",
    },
    sections: [
      {
        id: "bariyer",
        title: "Cilt bariyeri neden ilk süzgeçtir?",
        paragraphs: [
          "Bozulmuş bariyer, kızarıklık, aktif dermatit veya enfeksiyon varken enjeksiyon temelli yaklaşımlar acele açılmaz. Önce bariyeri sakinleştirmek ve temel bakım konuşmak gerekir. «Hemen işlem» baskısı, bariyeri daha da zorlayabilir.",
          "AAD, sağlıklı yaşlanma bakımında güneş koruması, nemlendirme ve nazik temizliği temel başlıklar arasında sayar. Bu temel, mezoterapi veya PRP'den bağımsızdır. Temel bakım yoksa enjeksiyon «üstün çözüm» değildir.",
          "Kişi, evde agresif asit veya cihaz kullanımını gizlememelidir. Bu ürünler tahammülü değiştirir.",
          "Aktif sivilce, egzama alevlenmesi veya yeni soyma işlemi sonrası dönem, enjeksiyon planını erteletebilir. Erteleme güvenliktedir. Bariyer onarılmadan yapılan işlem, kızarıklık ve tahammülsüzlüğü büyütebilir. Bu yüzden «hemen yapalım» baskısını nazikçe durdururum.",
          "Evde sık iğneli roller veya kontrolsüz cihaz kullanımı varsa bunu özellikle sorarım. Gizlemek tahammülü değiştirir. Cilt bariyeri bozulmuşken enjeksiyon planı açılmayabilir. Önce sakinleştirme ve koruma konuşulur; ardından uygunsa destek katmanı değerlendirilir.",
        ],
      },
      {
        id: "yas-gunes",
        title: "Yaş, güneş ve hedef nasıl birlikte okunur?",
        paragraphs: [
          "Yaş tek başına karar değildir. Otuz yaşındaki yoğun güneş hasarı ile elli yaşındaki iyi korunmuş cilt aynı planı paylaşmayabilir. Güneş öyküsü, leke türü, sigara ve uyku da bakılır.",
          "Hedef «ışık yansısın» mı, «dokununca daha pürüzsüz olsun» mu, yoksa «leke konuşulsun» mu? Her hedef aynı aracı istemez. Leke türü ayrılmadan işlem denemek lekeyi belirginleştirebilir. Güneş koruması işlemden bağımsız temel başlıktır.",
          "PMID 34516073 mezoterapiye, PMID 38557322 ise yüz gençleştirmede PRP derlemelerine işaret eder. Kanıt sınırlı veya karışık olabilir; abartılmaz. Abartılı sonuç iddiası kurulmaz.",
          "Yalova ve çevre ilçelerde yaz ve deniz sezonu güneş yükünü artırır. Bu dönemde önce koruma ve bariyer konuşulabilir.",
          "Sigara, uyku düzensizliği ve uzun ekran kullanımı cilt yorgunluğunu büyütebilir. Bunlar «tek işlemle silinir» diye anlatılmaz. Güneş koruması olmadan leke veya matlık planı eksik kalır. Temel bakım, mezoterapi veya PRP konuşmasından önce veya onun yerine gelebilir.",
        ],
      },
      {
        id: "secim",
        title: "Mezoterapi, PRP veya yalnızca bakım: kararı nasıl ayırırım?",
        paragraphs: [
          "Bazen yalnızca temel dermatolojik bakım ve güneş koruması yeterince konuşulacak tek adımdır. Bu, «bir şey yapmadık» değildir; doğru sıradır. Mezoterapi veya PRP, uygun bulunursa sonraki katman olarak tartışılabilir.",
          "PRP, kişinin kendi kan bileşenleriyle konuşulan bir yaklaşımdır; yine de herkese uygun değildir. Kan alma, enfeksiyon, ilaçlar ve beklenti birlikte okunur. Mezoterapi içerik ve derinlik seçimi hekimliğe aittir; ev tipi «kokteyl» anlatılmaz.",
          "Saç dökülmesi ile yüz cildi aynı seansın otomatik birleşimi değildir. Her alan kendi uygunluğunu ister. Otomatik kombinasyon yoktur.",
          "Bazen leke veya matlık için önce dermatolojik bakım ve güneş koruması yeterlidir. Enjeksiyon zorunlu çıktı değildir. Kişinin hedefi «daha aydınlık görünüm» ise önce ışık, uyku ve koruma konuşulur; ardından uygunsa destek katmanı açılır. Sıra, pazarlama değil klinik akıldır.",
          "PRP için kan alma uygunluğu, enfeksiyon ve ilaçlar ayrıca bakılır. «Herkese yapılır» cümlesi kurulmaz. Mezoterapi içerik ve derinlik seçimi hekimliğe aittir; ev tipi karışım anlatılmaz. İki yöntem üstünlük yarışına sokulmaz; kişiye özel uygunluk aranır.",
        ],
      },
      {
        id: "beklenti-izlem",
        title: "Beklenti, izlem ve etik red",
        paragraphs: [
          "Sonuç kişiden kişiye değişir. Tek seansa bağlı sonuç iddiası yoktur. İzlem, tahammül ve fotoğraf filtresi olmayan gerçek aydınlatmada yapılır. Önce-sonra reklam görseli kullanılmaz.",
          "Gebelik, emzirme, aktif enfeksiyon ve bazı sistemik hastalıklarda plan durdurulabilir. Gerçekçi olmayan beklenti de etik red gerekçesi olabilir. Red, güvenlik kararıdır.",
          "12 Kasım 2025 tanıtım çerçevesi, yasaklı tanıtım unsurlarını açıkça sınırlar. Bu yazı da o çerçeveye uyar. Karar, metinden değil muayeneden çıkar.",
          "Şişlik veya kızarıklık dönemi kişiye göre değişir. Sosyal olay öncesi acele randevu, izlem süresini kısaltabilir. Takvim, olaya göre değil tahammüle göre kurulur. Güneş koruması işlemden bağımsız temel başlıktır ve ihmal edilmemelidir.",
          "İkinci görüş hakkı saklıdır. Bu yazı başka bir hekimin planını kapatmaz.",
        ],
      },
      {
        id: "bakim-oncesi",
        title: "Neden bazen önce yalnızca bakımı konuşurum?",
        paragraphs: [
          "Bozulmuş bariyer üzerine enjeksiyon eklemek, tahammülü düşürebilir. Bu yüzden önce nemlendirme, nazik temizlik ve güneş koruması gibi temel başlıkları netleştiririm.",
          "AAD'nin sağlıklı yaşlanma çerçevesi, abartılı işlem vaadinden önce günlük korumayı öne çıkarır. Temel yoksa «ileri yöntem» konuşmak eksik kalır.",
          "Kişi evde agresif asit, retinoit veya cihaz kullanıyorsa bunu özellikle sorarım. Gizlemek, işlem günü sürpriz yaratır.",
          "Bazen tek doğru adım, işlemi ertelemektir. Erteleme, kişiyi geri çevirmek değil cildi hazırlamaktır.",
        ],
      },
      {
        id: "karar-ozeti",
        title: "Karar özeti: ne zaman mezoterapi, ne zaman PRP, ne zaman ikisi de değil?",
        paragraphs: [
          "Hedef, bariyer ve güneş öyküsü netleşmeden yöntem seçmem. «Hangisi daha üstün?» sorusuna üstünlük cevabı vermem; kişiye özel uygunluk cevabı ararım.",
          "PRP kan alma uygunluğu ister. Mezoterapi içerik ve derinlik seçimi hekimliğe aittir. Ev tipi karışım anlatılmaz.",
          "Saç ve yüz aynı otomatik planda birleşmez. Her alan kendi değerlendirmesini ister. Otomatik kombinasyon yoktur.",
          "Sonuç kişiden kişiye değişir. Tek seansa bağlı sonuç iddiası yoktur. Karar muayeneden çıkar; metin plan yerine geçmez.",
        ],
      },
      {
        id: "yalova-cilt-pratigi",
        title: "Yalova'da cilt değerlendirmesini nasıl sürdürürüm?",
        paragraphs: [
          "Değerlendirme Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresinde randevu ile yapılır. Cilt bariyeri, güneş öyküsü ve hedef dinlenmeden yöntem seçilmez.",
          "Yaz ve deniz sezonunda önce koruma konuşulabilir. Acele enjeksiyon, bariyeri zorluyorsa ertelenir. Erteleme güvenlik kararıdır.",
          "Mezoterapi ve PRP üstünlük yarışına sokulmaz. Uygunluk kişiye özeldir; bazen yalnızca bakım yeterlidir. Sonuç sözü verilmez. Bu ayrım, abartılı vaatten uzak durmanın pratik karşılığıdır. Karar muayenede netleşir. Metin, kişisel plan yerine geçmez. Yüz yüze değerlendirme esastır.",
          "Bu yazı hizmet sayfalarının yerine geçmez. Kişiye özel karar, yüz yüze muayene ve bilgilendirilmiş rızadan sonra konuşulur.",
        ],
      },
      hekimNotu("Mezoterapi"),
    ],
    sources: [kaynak.aadAging, kaynak.meso, kaynak.prpFace, kaynak.tanitim, kaynak.ttbEtik],
    faqs: [
      {
        question: "Mezoterapi mi PRP mi daha iyidir?",
        answer:
          "Üstünlük karşılaştırması yapılmaz. Seçim, cilt bariyeri, hedef ve uygunluğa göre yüz yüzedir. Bazen ikisi de konuşulmaz; yalnızca bakım yeterli olabilir.",
      },
      {
        question: "Temel bakım yeterli olabilir mi?",
        answer:
          "Evet. Bazen güneş koruması ve bariyer onarımı ilk ve tek konuşulan adımdır. Bu sıralama, doğru hekimlik tercihidir.",
      },
      {
        question: "Tek seansta sonuç beklenir mi?",
        answer:
          "Tek seansa bağlı sonuç iddiası yoktur. Yanıt kişiden kişiye değişir; vaat verilmez. İzlem, tahammül ve gerçekçi hedef birlikte okunur.",
      },
      {
        question: "Aktif kızarıklık varken işlem yapılır mı?",
        answer:
          "Bozulmuş bariyer veya aktif enfeksiyonda plan ertelenebilir. Önce sakinleştirme konuşulur.",
      },
      {
        question: "Bu yazı kişisel işlem planı mıdır?",
        answer:
          "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/mezoterapi`, title: "Mezoterapi" },
      { href: `${clinic}/hazirlik`, title: "Muayene öncesi hazırlık" },
      {
        href: `${clinic}/hizmetler/yuzde-matlik-kirisiklik-leke-tedavisi`,
        title: "Yüzde matlık, kırışıklık ve leke",
      },
      {
        href: `${blog}/yazilar/yuz-sac-prp-hazirlik-seans/`,
        title: "Yüz ve Saçta PRP: Hazırlık ve Seans",
      },
      {
        href: `${blog}/yazilar/hyaluronik-asit-dolgu-mezoterapi-farki/`,
        title: "Hyaluronik Asit Dolgu ve Mezoterapi Farkı",
      },
    ],
  }),
];
