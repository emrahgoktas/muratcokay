import {
  brandColors,
  clinicAddress,
  doctor,
  serviceCatalog,
  serviceCategories,
} from "@muratcokay/content";

export {
  brandColors,
  clinicAddress,
  serviceCatalog,
  serviceCategories,
};


export type ServiceSlug = (typeof serviceCatalog)[number]["slug"];

export type BilimselKaynak = {
  baslik: string;
  yil: string;
  yayin: string;
  url: string;
};

export const kaynaklar: Record<ServiceSlug, readonly BilimselKaynak[]> = {
  botoks: [
    {
      baslik:
        "A multicenter, double-blind, randomized, placebo-controlled study of botulinum toxin type A for glabellar lines",
      yil: "2002",
      yayin: "Journal of the American Academy of Dermatology / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/12063480/",
    },
    {
      baslik:
        "Global Aesthetics Consensus: Botulinum Toxin Type A — evidence-based review",
      yil: "2016",
      yayin: "Plastic and Reconstructive Surgery / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/26910696/",
    },
    {
      baslik: "Botulinum toxin overview",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview",
    },
    {
      baslik:
        "Botulinum toxin type A injections for masticatory muscles hypertrophy: a systematic review",
      yil: "2022",
      yayin: "Journal of Cranio-Maxillofacial Surgery / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/34620536/",
    },
    {
      baslik: "Botulinum toxin for masseter hypertrophy",
      yil: "2013",
      yayin: "Cochrane Database of Systematic Reviews / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/24018587/",
    },
    {
      baslik:
        "Treatment of glabellar lines with onabotulinumtoxinA: development, insights, and impact",
      yil: "2023",
      yayin: "Medicine / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/37499082/",
    },
  ],
  dolgu: [
    {
      baslik: "Dermal Fillers (Soft Tissue Fillers)",
      yil: "2024",
      yayin: "U.S. Food and Drug Administration",
      url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers",
    },
    {
      baslik: "Hyaluronic acid fillers in facial rejuvenation",
      yil: "2007",
      yayin: "Plastic and Reconstructive Surgery / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/18090770/",
    },
    {
      baslik: "Dermal fillers",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/cosmetic/injectables/fillers",
    },
  ],
  "sivi-yuz-germe": [
    {
      baslik: "Hyaluronic acid: A key molecule in skin aging",
      yil: "2012",
      yayin: "Dermato-Endocrinology / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/23467280/",
    },
    {
      baslik: "Skin quality — a holistic 360° view",
      yil: "2021",
      yayin: "Clinical, Cosmetic and Investigational Dermatology / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/34262307/",
    },
    {
      baslik: "Aging skin",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/diseases/a-z",
    },
  ],
  "yuzde-matlik-kirisiklik-leke-tedavisi": [
    {
      baslik: "Interventions for melasma",
      yil: "2010",
      yayin: "Cochrane Database of Systematic Reviews",
      url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003583.pub2/full",
    },
    {
      baslik: "Melasma: diagnosis and treatment",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
    },
    {
      baslik: "Evidence and considerations in chemical peels",
      yil: "2010",
      yayin: "Journal of Clinical and Aesthetic Dermatology / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/20725554/",
    },
  ],
  "sac-dokulmesi-tedavisi": [
    {
      baslik: "Interventions for female pattern hair loss",
      yil: "2016",
      yayin: "Cochrane Database of Systematic Reviews",
      url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD007628.pub4/full",
    },
    {
      baslik: "Hair loss",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/diseases/hair-loss",
    },
    {
      baslik: "A review of platelet-rich plasma: history, biology, mechanism of action, and classification",
      yil: "2018",
      yayin: "Skin Appendage Disorders / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/29457014/",
    },
  ],
  mezoterapi: [
    {
      baslik: "Mesotherapy — The French connection",
      yil: "2010",
      yayin: "Journal of Pharmacology and Pharmacotherapeutics / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/21350616/",
    },
    {
      baslik: "Hair loss: diagnosis and treatment overview",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/diseases/hair-loss",
    },
    {
      baslik: "Hekimlik Meslek Etiği Kuralları",
      yil: "2012",
      yayin: "Türk Tabipleri Birliği",
      url: "https://www.ttb.org.tr/kollar/hukuk/mevzuat",
    },
  ],
  "cilt-alti-subdermal-lazer": [
    {
      baslik:
        "Intralesional 1470 nm diode laser for dermatological aesthetic conditions: a systematic review",
      yil: "2024",
      yayin: "Aesthetic Plastic Surgery / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/38886198/",
    },
    {
      baslik: "Subdermal laser in aesthetics: a scoping review",
      yil: "2025",
      yayin: "PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/40116960/",
    },
    {
      baslik: "Laser treatment overview",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/cosmetic/younger-looking/lasers-lights-overview",
    },
  ],
  lazer: [
    {
      baslik: "Selective photothermolysis: precise microsurgery by selective absorption of pulsed radiation",
      yil: "1983",
      yayin: "Science / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/6836297/",
    },
    {
      baslik: "Laser treatment overview",
      yil: "2024",
      yayin: "American Academy of Dermatology",
      url: "https://www.aad.org/public/cosmetic/younger-looking/lasers-lights-overview",
    },
    {
      baslik: "Laser and light-based treatments in dermatology",
      yil: "2013",
      yayin: "Seminars in Cutaneous Medicine and Surgery / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/24175401/",
    },
  ],
  "ip-aski": [
    {
      baslik: "Thread-lift sutures: still in the lift? A systematic review",
      yil: "2018",
      yayin: "Plastic and Reconstructive Surgery / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/29369995/",
    },
    {
      baslik: "Absorbable thread lifting: evidence and limitations",
      yil: "2019",
      yayin: "Journal of Cosmetic Dermatology / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/30588757/",
    },
    {
      baslik: "Hekimlik Meslek Etiği Kuralları",
      yil: "2012",
      yayin: "Türk Tabipleri Birliği",
      url: "https://www.ttb.org.tr/kollar/hukuk/mevzuat",
    },
  ],
  fibromiyalji: [
    {
      baslik: "EULAR revised recommendations for the management of fibromyalgia",
      yil: "2017",
      yayin: "Annals of the Rheumatic Diseases / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/27377815/",
    },
    {
      baslik: "Chronic pain (primary and secondary) in over 16s: assessment of all chronic pain and management of chronic primary pain",
      yil: "2021",
      yayin: "NICE NG193",
      url: "https://www.nice.org.uk/guidance/ng193",
    },
    {
      baslik: "Exercise for treating fibromyalgia syndrome",
      yil: "2017",
      yayin: "Cochrane Database of Systematic Reviews",
      url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003786.pub3/full",
    },
  ],
  "kilo-verme-destegi": [
    {
      baslik: "Obesity and overweight",
      yil: "2024",
      yayin: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
    },
    {
      baslik: "Obesity: identification, assessment and management",
      yil: "2023",
      yayin: "NICE CG189",
      url: "https://www.nice.org.uk/guidance/cg189",
    },
    {
      baslik: "Exercise for overweight or obesity",
      yil: "2006",
      yayin: "Cochrane Database of Systematic Reviews",
      url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003817.pub3/full",
    },
  ],
  "kronik-yorgunluk-sendromu": [
    {
      baslik: "Myalgic encephalomyelitis/chronic fatigue syndrome (ME/CFS)",
      yil: "2024",
      yayin: "Centers for Disease Control and Prevention",
      url: "https://www.cdc.gov/me-cfs/",
    },
    {
      baslik: "Exercise therapy for chronic fatigue syndrome",
      yil: "2019",
      yayin: "Cochrane Database of Systematic Reviews / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/31577366/",
    },
    {
      baslik: "Myalgic encephalomyelitis (or encephalopathy)/chronic fatigue syndrome: diagnosis and management",
      yil: "2021",
      yayin: "NICE NG206",
      url: "https://www.nice.org.uk/guidance/ng206",
    },
  ],
  "bel-fitiklari-omurga-sagligi": [
    {
      baslik: "Low back pain and sciatica in over 16s: assessment and management",
      yil: "2020",
      yayin: "NICE NG59",
      url: "https://www.nice.org.uk/guidance/ng59",
    },
    {
      baslik: "Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain",
      yil: "2017",
      yayin: "Annals of Internal Medicine / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/28192789/",
    },
    {
      baslik: "Traction for low-back pain with or without sciatica",
      yil: "2013",
      yayin: "Cochrane Database of Systematic Reviews",
      url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003010.pub5/full",
    },
  ],
  "diyabet-yonetimi-destegi": [
    {
      baslik: "Diabetes",
      yil: "2024",
      yayin: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/diabetes",
    },
    {
      baslik: "Type 2 diabetes in adults: management",
      yil: "2022",
      yayin: "NICE NG28",
      url: "https://www.nice.org.uk/guidance/ng28",
    },
    {
      baslik: "Diabetes management",
      yil: "2024",
      yayin: "Centers for Disease Control and Prevention",
      url: "https://www.cdc.gov/diabetes/treatment/index.html",
    },
  ],
  "hipertansiyon-destegi": [
    {
      baslik: "Hypertension in adults: diagnosis and management",
      yil: "2023",
      yayin: "NICE NG136",
      url: "https://www.nice.org.uk/guidance/ng136",
    },
    {
      baslik: "2017 ACC/AHA Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure",
      yil: "2018",
      yayin: "Hypertension / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/29133356/",
    },
    {
      baslik: "Hypertension",
      yil: "2023",
      yayin: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/hypertension",
    },
  ],
  "varis-tedavisi-destegi": [
    {
      baslik: "Varicose veins: diagnosis and management",
      yil: "2013",
      yayin: "NICE CG168",
      url: "https://www.nice.org.uk/guidance/cg168",
    },
    {
      baslik: "Chronic venous insufficiency",
      yil: "2014",
      yayin: "Circulation / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/25002743/",
    },
    {
      baslik: "Compression for venous leg ulcers",
      yil: "2012",
      yayin: "Cochrane Database of Systematic Reviews",
      url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD000265.pub3/full",
    },
  ],
  "hemoroid-tedavisi-destegi": [
    {
      baslik:
        "The American Society of Colon and Rectal Surgeons Clinical Practice Guidelines for the Management of Hemorrhoids",
      yil: "2018",
      yayin: "Diseases of the Colon & Rectum / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/29521841/",
    },
    {
      baslik: "Rubber band ligation versus excisional haemorrhoidectomy for haemorrhoids",
      yil: "2015",
      yayin: "Cochrane Database of Systematic Reviews",
      url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD005034.pub2/full",
    },
    {
      baslik: "Haemorrhoids: diagnosis and management overview",
      yil: "2021",
      yayin: "NICE Clinical Knowledge Summaries",
      url: "https://cks.nice.org.uk/topics/haemorrhoids/",
    },
  ],
  hacamat: [
    {
      baslik: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği",
      yil: "2014",
      yayin: "T.C. Sağlık Bakanlığı",
      url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20995&MevzuatTur=7&MevzuatTertip=5",
    },
    {
      baslik: "Cupping",
      yil: "2024",
      yayin: "National Center for Complementary and Integrative Health",
      url: "https://www.nccih.nih.gov/health/cupping",
    },
    {
      baslik: "An updated review of the efficacy of cupping therapy",
      yil: "2012",
      yayin: "PLOS ONE / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/22389674/",
    },
    {
      baslik: "Cupping Therapy Guideline",
      yil: "2025",
      yayin: "T.C. Sağlık Bakanlığı",
      url: "https://dosyamerkez.saglik.gov.tr/Eklenti/51980/0/kupauygkilavuzukitapeng18092025pdf.pdf",
    },
  ],
  "suluk-tedavisi": [
    {
      baslik: "Medicinal leech therapy — an overall perspective",
      yil: "2017",
      yayin: "Integrative Medicine Research / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/29296564/",
    },
    {
      baslik: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği",
      yil: "2014",
      yayin: "T.C. Sağlık Bakanlığı",
      url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20995&MevzuatTur=7&MevzuatTertip=5",
    },
    {
      baslik: "Hirudotherapy: a systematic review",
      yil: "2014",
      yayin: "Journal of Postgraduate Medicine / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/25370551/",
    },
  ],
  akupunktur: [
    {
      baslik: "Acupuncture for chronic pain: individual patient data meta-analysis",
      yil: "2012",
      yayin: "Archives of Internal Medicine / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/22965186/",
    },
    {
      baslik: "Acupuncture: What You Need To Know",
      yil: "2024",
      yayin: "National Center for Complementary and Integrative Health",
      url: "https://www.nccih.nih.gov/health/acupuncture-what-you-need-to-know",
    },
    {
      baslik: "Acupuncture for chronic pain",
      yil: "2018",
      yayin: "Journal of Pain / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/29198932/",
    },
  ],
  "ozon-tedavisi": [
    {
      baslik: "Ozone therapy: A clinical review",
      yil: "2011",
      yayin: "Journal of Natural Science, Biology and Medicine / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/22470237/",
    },
    {
      baslik: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği",
      yil: "2014",
      yayin: "T.C. Sağlık Bakanlığı",
      url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20995&MevzuatTur=7&MevzuatTertip=5",
    },
    {
      baslik: "Ozone therapy: an overview of pharmacodynamics, current research, and clinical utility",
      yil: "2017",
      yayin: "Medical Gas Research / PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/28744342/",
    },
  ],
};

export const serviceSituations: Record<ServiceSlug, readonly string[]> = {
  botoks: [
    "Mimik hareketlerine bağlı çizgilerin değerlendirilmesi",
    "Alın ve kaş arası bölgesindeki görünüm değişiklikleri",
    "Göz çevresindeki mimik çizgileri",
    "Yüz kaslarının hareket yapısının değerlendirilmesi",
  ],
  dolgu: [
    "Yüzde zamanla gelişen hacim değişiklikleri",
    "Yüz hatları ve kontur değerlendirmesi",
    "Asimetri görünümünün hekim tarafından incelenmesi",
    "Belirginleşen yüz kıvrımlarının değerlendirilmesi",
  ],
  "sivi-yuz-germe": [
    "Cilt elastikiyetindeki değişiklikler",
    "Yüz ovalinde gevşeme görünümü",
    "Cilt sıkılığının değerlendirilmesi",
    "Hacim artışı istenmeden planlanan destek yaklaşımları",
  ],
  "yuzde-matlik-kirisiklik-leke-tedavisi": [
    "Cilt tonu eşitsizliği ve mat görünüm",
    "İnce çizgi ve kırışıklık görünümü",
    "Cilt lekelerinin nedenlerinin değerlendirilmesi",
    "Cilt dokusu ve nem dengesindeki değişiklikler",
  ],
  "sac-dokulmesi-tedavisi": [
    "Saç dökülmesinde artış fark edilmesi",
    "Saç tellerinde incelme ve yoğunluk değişikliği",
    "Saçlı deri sağlığının değerlendirilmesi",
    "Dökülmeye eşlik edebilecek tıbbi nedenlerin araştırılması",
  ],
  mezoterapi: [
    "Cilt kalitesi ve nem dengesinin değerlendirilmesi",
    "Saçlı deriye yönelik destek planlaması",
    "Uygulama bölgesine özgü ihtiyaçların belirlenmesi",
    "Tamamlayıcı bakım seçeneklerinin değerlendirilmesi",
  ],
  "cilt-alti-subdermal-lazer": [
    "Cilt altı lazer uygulamasına uygunluğun değerlendirilmesi",
    "Cilt yapısı ve uygulama bölgesinin incelenmesi",
    "Güneş maruziyeti ve cilt tipinin ele alınması",
    "İşlem sonrası izlemin hekim tarafından planlanması",
  ],
  lazer: [
    "Cilt tipi ve uygulama alanının değerlendirilmesi",
    "Leke ve ton farklılıklarının incelenmesi",
    "Cilt dokusuna yönelik uygulama seçenekleri",
    "Kişiye özgü lazer yöntemi planlaması",
  ],
  "ip-aski": [
    "Yüz ovalindeki değişikliklerin değerlendirilmesi",
    "Doku gevşekliği görünümü",
    "Yüz anatomisine uygun yaklaşım planlaması",
    "Cerrahi olmayan seçenekler hakkında bilgilendirme",
  ],
  fibromiyalji: [
    "Yaygın kas ve eklem ağrıları",
    "Kronik yorgunluk ve uyku bozuklukları",
    "Konsantrasyon güçlüğü",
    "Sabah tutukluğu",
  ],
  "kilo-verme-destegi": [
    "Kilo yönetiminde sürdürülebilir plan ihtiyacı",
    "Beslenme ve hareket alışkanlıklarının değerlendirilmesi",
    "Kilo değişimini etkileyebilecek sağlık durumları",
    "Düzenli tıbbi izlem gereksinimi",
  ],
  "kronik-yorgunluk-sendromu": [
    "Uzun süren ve dinlenmeyle geçmeyen yorgunluk",
    "Uyku düzeni ve kalitesindeki bozukluklar",
    "Dikkat ve konsantrasyon güçlüğü",
    "Yorgunluğa eşlik eden genel yakınmalar",
  ],
  "bel-fitiklari-omurga-sagligi": [
    "Bel ve sırt bölgesindeki uzun süreli yakınmalar",
    "Hareket kapasitesindeki değişiklikler",
    "Omurga sağlığını etkileyen yaşam biçimi unsurları",
    "Mevcut tetkiklerle birlikte destek yaklaşımı planlaması",
  ],
  "diyabet-yonetimi-destegi": [
    "Mevcut diyabet takibine destek gereksinimi",
    "Beslenme ve hareket düzeninin değerlendirilmesi",
    "Kan şekeri takibini etkileyen yaşam biçimi unsurları",
    "İlgili branşlarla koordineli izlem ihtiyacı",
  ],
  "hipertansiyon-destegi": [
    "Tansiyon takibinde yaşam biçimi desteği ihtiyacı",
    "Beslenme, hareket ve stres etkenlerinin değerlendirilmesi",
    "Kalp ve damar risklerinin genel olarak ele alınması",
    "Mevcut hekim takibiyle koordinasyon gereksinimi",
  ],
  "varis-tedavisi-destegi": [
    "Bacaklarda ağırlık ve rahatsızlık hissi",
    "Yüzeyel damar görünümündeki değişiklikler",
    "Dolaşım bulgularının uzmanlık değerlendirmesi",
    "Mevcut tedaviye eşlik edecek destek planlaması",
  ],
  "hemoroid-tedavisi-destegi": [
    "Hemoroidle ilişkili yakınmaların değerlendirilmesi",
    "Bağırsak alışkanlıkları ve yaşam biçimi etkenleri",
    "Uzmanlık muayenesi gerektiren bulguların ayrıştırılması",
    "Mevcut tedaviye eşlik edecek destek seçenekleri",
  ],
  hacamat: [
    "Kupa uygulamasına uygunluğun değerlendirilmesi",
    "Sağlık geçmişi ve kullanılan ilaçların incelenmesi",
    "Uygulamaya engel oluşturabilecek durumların belirlenmesi",
    "GETAT kapsamında destek yaklaşımı planlaması",
  ],
  "suluk-tedavisi": [
    "Tıbbi sülük uygulamasına uygunluğun değerlendirilmesi",
    "Dolaşım ve doku bulgularının hekim tarafından incelenmesi",
    "Kanama riskini etkileyebilecek durumların belirlenmesi",
    "GETAT mevzuatına uygun uygulama planlaması",
  ],
  akupunktur: [
    "Tamamlayıcı yaklaşım gerektiren yakınmaların değerlendirilmesi",
    "Ağrı yönetimine destek seçeneklerinin ele alınması",
    "Uyku ve stresle ilişkili yakınmaların incelenmesi",
    "Mevcut tedavilere eşlik edecek planlama",
  ],
  "ozon-tedavisi": [
    "Ozon uygulamasına uygunluğun hekim tarafından değerlendirilmesi",
    "Genel sağlık durumu ve mevcut tedavilerin incelenmesi",
    "Uygulama yönteminin tıbbi gerekliliklere göre belirlenmesi",
    "GETAT kapsamında destek yaklaşımı planlaması",
  ],
};

export const serviceBlogLinks: Record<
  ServiceSlug,
  { url: string; anchor: string }
> = {
  botoks: {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/dogal-gorunumlu-dolgu-uygulamalari/",
    anchor: "Yalova'da doğal görünümlü medikal estetik yaklaşımları",
  },
  dolgu: {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/dogal-gorunumlu-dolgu-uygulamalari/",
    anchor: "Yalova doğal görünümlü dolgu uygulamaları rehberi",
  },
  "sivi-yuz-germe": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/sivi-yuz-germe-nedir/",
    anchor: "Yalova sıvı yüz germe yaklaşımı rehberi",
  },
  "yuzde-matlik-kirisiklik-leke-tedavisi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/yuzde-leke-ve-matlik-icin-bilimsel-yaklasimlar/",
    anchor: "Yalova cilt lekesi ve matlık için bilimsel yaklaşımlar",
  },
  "sac-dokulmesi-tedavisi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/sac-dokulmesinde-mezoterapi-ve-prp/",
    anchor: "Yalova saç dökülmesinde mezoterapi ve PRP rehberi",
  },
  mezoterapi: {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/sac-dokulmesinde-mezoterapi-ve-prp/",
    anchor: "Yalova mezoterapi ve PRP yaklaşımları",
  },
  "cilt-alti-subdermal-lazer": {
    url: "https://www.yalovamedikalestetik.com.tr/rehberler/medikal-estetik/",
    anchor: "Medikal Estetik Rehberi",
  },
  lazer: {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/yuzde-leke-ve-matlik-icin-bilimsel-yaklasimlar/",
    anchor: "Yalova leke ve matlık için bilimsel cilt rehberi",
  },
  "ip-aski": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/sivi-yuz-germe-nedir/",
    anchor: "Yalova yüz sıkılaştırma yaklaşımları rehberi",
  },
  fibromiyalji: {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/fibromiyalji-ile-yasam/",
    anchor: "Yalova fibromiyalji bütüncül yaklaşım rehberi",
  },
  "kilo-verme-destegi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/kilo-verme-surecinde-ozon-ve-hacamat-destegi/",
    anchor: "Yalova kilo yönetiminde bütüncül destek rehberi",
  },
  "kronik-yorgunluk-sendromu": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/kronik-yorgunluk-sendromunda-akupunktur/",
    anchor: "Yalova kronik yorgunluk ve akupunktur rehberi",
  },
  "bel-fitiklari-omurga-sagligi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/bel-fitiklarinda-getat-yaklasimlari/",
    anchor: "Yalova bel fıtıklarında GETAT yaklaşımları",
  },
  "diyabet-yonetimi-destegi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/diyabet-hipertansiyon-butuncul-destek/",
    anchor: "Yalova diyabet yönetiminde bütüncül destek rehberi",
  },
  "hipertansiyon-destegi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/diyabet-hipertansiyon-butuncul-destek/",
    anchor: "Yalova hipertansiyon yönetiminde bütüncül destek",
  },
  "varis-tedavisi-destegi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/varis-hemoroid-suluk-tedavisi-bilimsel-perspektif/",
    anchor: "Yalova varis desteği ve sülük uygulaması rehberi",
  },
  "hemoroid-tedavisi-destegi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/varis-hemoroid-suluk-tedavisi-bilimsel-perspektif/",
    anchor: "Yalova hemoroid desteği için bilimsel perspektif",
  },
  hacamat: {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/hacamat-nedir-bilimsel-perspektif/",
    anchor: "Yalova hacamat hakkında bilimsel rehber",
  },
  "suluk-tedavisi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/varis-hemoroid-suluk-tedavisi-bilimsel-perspektif/",
    anchor: "Yalova tıbbi sülük uygulaması bilimsel rehberi",
  },
  akupunktur: {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/kronik-yorgunluk-sendromunda-akupunktur/",
    anchor: "Yalova akupunktur ve kronik yorgunluk rehberi",
  },
  "ozon-tedavisi": {
    url: "https://www.yalovamedikalestetik.com.tr/yazilar/kilo-verme-surecinde-ozon-ve-hacamat-destegi/",
    anchor: "Yalova ozon ve bütüncül destek yaklaşımları",
  },
};

export const serviceDetailTemplate = {
  breadcrumbs: {
    home: "Ana Sayfa",
    services: "Hizmetler",
  },
  introSuffix:
    "Uygunluk ve uygulama planı, kişinin sağlık durumu değerlendirildikten sonra hekim tarafından belirlenir.",
  whatIsTitle: "Bu Yaklaşım Nedir?",
  whatIsTemplate:
    "{service}, kişinin sağlık geçmişi, mevcut bulguları ve ihtiyaçları birlikte değerlendirilerek ele alınan bir yaklaşımdır. Süreç; bilgilendirme, uygunluk değerlendirmesi ve gerekli tıbbi izlem adımlarını içerir. Buradaki açıklamalar genel bilgi niteliğindedir.",
  situationsTitle: "Hangi Durumlarda Değerlendirilir?",
  situationsNote:
    "Aşağıdaki maddeler genel bilgilendirme amaçlıdır ve kişiye özel uygunluk anlamına gelmez:",
  relatedTitle: "Tedaviye Eşlik Eden Yaklaşımlar",
  blogLabel: "Yerel rehber",
  blogGuideLabel: "Bilgi yazısı",
  faqTitle: "Sık Sorulan Sorular",
  faqs: [
    {
      question: "Acı verir mi?",
      answer:
        "{service} sırasında hissedilen duyum, kullanılan yönteme ve kişisel hassasiyete göre değişebilir. Süreç öncesinde konforu etkileyen unsurlar hakkında bilgi verilir.",
    },
    {
      question: "Kaç seans sürer?",
      answer:
        "{service} için sabit bir seans sayısı bulunmaz. Planlama; değerlendirme bulguları, yöntem ve kişisel gereksinimlere göre yapılır.",
    },
    {
      question: "Günlük hayata dönüş ne zaman?",
      answer:
        "{service} sonrasında günlük yaşama dönüş süresi yönteme ve kişisel faktörlere göre farklılık gösterebilir. Uygulamaya özgü bilgiler hekim tarafından paylaşılır.",
    },
    {
      question: "Kimler için uygun değildir?",
      answer:
        "{service}; bazı sağlık durumlarında, kullanılan ilaçlara veya kişisel risklere bağlı olarak uygun olmayabilir. Kesin uygunluk ancak hekim değerlendirmesiyle belirlenebilir.",
    },
    {
      question: "Yan etkileri neler olabilir?",
      answer:
        "{service} ile ilişkili olası etkiler ve riskler kullanılan yönteme göre değişir. Kişiye ilişkin riskler işlem veya destek planı öncesinde açıklanır.",
    },
    {
      question: "Diğer tedavilerle birlikte uygulanabilir mi?",
      answer:
        "{service} ile diğer tedavilerin birlikte değerlendirilmesi mevcut sağlık durumu ve tedavi planına bağlıdır. İlgili hekimlerin bilgisi olmadan mevcut tedaviler değiştirilmemelidir.",
    },
  ],
  sourcesTitle: "Bilimsel Dayanak",
  sourcesNote:
    "Aşağıdaki kayıtlar genel bilimsel ve resmî çerçeve sunar; kişiye özel uygunluk, tanı veya sonuç anlamına gelmez.",
  warning:
    "Bu sayfa bilgilendirme amaçlıdır. Tıbbi tavsiye yerine geçmez. Tedavi kararı hekiminizle birlikte alınmalıdır.",
  cta: {
    title: "Bu konuda bilgi almak için randevu oluşturun.",
    description:
      "Genel bilgi ve hekim değerlendirmesi için kliniğimizle iletişime geçebilirsiniz.",
  },
} as const;

export const locationCatalog = [
  {
    slug: "yalova-merkez",
    name: "Yalova Merkez",
    locativeName: "Yalova Merkez'de",
    fromName: "Yalova Merkez'den",
    summary:
      "Merkez içinden Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresine kısa ulaşım, park ve randevu planı.",
    introduction:
      "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki kliniğimiz, Yalova Merkez'de medikal estetik ve bütüncül sağlık alanlarında genel bilgilendirme ve hekim değerlendirmesi sunar. GETAT başlıkları (hacamat, akupunktur, ozon), fibromiyalji / bütüncül sağlık ve medikal estetik değerlendirmesi randevu ile ele alınır. Randevu planı kişinin sağlık geçmişi ve ihtiyaçları incelendikten sonra oluşturulur; bu metin tanı veya sonuç vaadi içermez.",
    access:
      "Merkezde yaşayanlar için klinik, şehir içi ana ulaşım noktalarından Bora Sk. yönüne ilerlenerek erişilebilecek konumdadır. Kısa mesafe, randevu günündeki gidiş ve dönüş planını kolaylaştırır. Görüşme öncesi hazırlık maddeleri için Hazırlık sayfası kullanılabilir.",
    transport:
      "Merkez içi otobüs, minibüs ve taksi seçenekleri kullanılabilir; yürüyüş mesafesi çıkış noktasına göre değişir. Yoğun saatlerde toplu taşıma veya kısa taksi bağlantısı zaman kazandırabilir.",
    parking:
      "Bora Sk. ve yakın çevresindeki park koşulları günün saatine göre değişebilir. Kliniğin ayrılmış bir otoparkı yoktur; araçla gelecek kişilerin güncel otopark bilgisi için randevu öncesinde iletişim kurması önerilir.",
    travelTime: "Yalova Merkez içinden yaklaşık 5–10 dakika",
    travelNote:
      "Tahmini süre başlangıç noktasına ve merkez trafiğine göre değişebilir.",
    popularServiceSlugs: ["botoks", "dolgu", "hacamat", "akupunktur"],
    faqAnswer:
      "Yalova Merkez'den randevu almak için telefon, WhatsApp veya İletişim formu kullanılabilir. Görüşmede talep edilen konu paylaşılır ve uygun değerlendirme zamanı planlanır. Hazırlık için Hazırlık sayfasına bakılabilir.",
  },
  {
    slug: "cinarcik",
    name: "Çınarcık",
    locativeName: "Çınarcık'ta",
    fromName: "Çınarcık'tan",
    summary:
      "Çınarcık sahil hattından Yalova Merkez'deki kliniğe ulaşım seçenekleri ve tahmini süre.",
    introduction:
      "Çınarcık'tan başvuran kişiler için medikal estetik ve bütüncül sağlık konuları Yalova Merkez'deki kliniğimizde hekim değerlendirmesiyle ele alınır. Süreç, genel bilgi verilmesi ve kişisel uygunluğun incelenmesiyle başlar.",
    access:
      "Çınarcık sahil yolundan Yalova Merkez yönüne ilerleyen güzergâh kliniğe erişim için kullanılabilir. Randevu saati belirlenirken yaz dönemi ve hafta sonu yoğunluğunun hesaba katılması yararlı olur.",
    transport:
      "Çınarcık–Yalova arasında çalışan ilçe minibüsleri ve toplu taşıma seçenekleriyle merkeze ulaşım sağlanabilir.",
    parking:
      "Araçla gelenler için klinik çevresindeki park seçenekleri saatlere göre değişir; yoğun günlerde ek süre ayrılması uygun olabilir.",
    travelTime: "Çınarcık'tan yaklaşık 25 dakika",
    travelNote:
      "Sahil yolu trafiği, mevsim ve hareket saatine bağlı olarak süreyi uzatabilir.",
    popularServiceSlugs: [
      "sivi-yuz-germe",
      "sac-dokulmesi-tedavisi",
      "fibromiyalji",
      "hacamat",
    ],
    faqAnswer:
      "Çınarcık'tan gelecek kişiler telefon veya WhatsApp aracılığıyla randevu talebi oluşturabilir. Ulaşım süresi dikkate alınarak uygun saat seçilir ve gerekli ön bilgiler paylaşılır.",
  },
  {
    slug: "termal",
    name: "Termal",
    locativeName: "Termal'de",
    fromName: "Termal'den",
    summary:
      "Termal'den Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresine yaklaşık 20 dk erişim, park ve randevu planı.",
    introduction:
      "Termal'den Yalova Merkez'e gelen kişiler, Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki kliniğimizde medikal estetik ve bütüncül sağlık yaklaşımları hakkında bilgi alabilir. GETAT (hacamat, akupunktur, ozon), fibromiyalji bilgilendirmesi ve hekim değerlendirmesi randevu ile ele alınır. Her yaklaşım öncesinde sağlık durumu ve uygunluk incelenir; tanı veya sonuç vaadi verilmez.",
    access:
      "Termal–Yalova yolu üzerinden merkeze doğrudan ulaşım mümkündür. İlçenin turizm hareketliliği nedeniyle özellikle tatil ve kaplıca dönemlerinde yola çıkış saatinin önceden planlanması önerilir. Görüşme öncesi sorular için Hazırlık sayfası kullanılabilir.",
    transport:
      "Termal ile Yalova Merkez arasında çalışan minibüsler ve bölgesel toplu taşıma seçenekleri kullanılabilir. Sefer saatleri yolculuk öncesi güncel kaynaklardan doğrulanmalıdır.",
    parking:
      "Merkeze ulaşıldığında Bora Sk. çevresindeki güncel park imkânları değerlendirilebilir; kliniğin ayrılmış bir otoparkı bulunmamaktadır.",
    travelTime: "Termal'den yaklaşık 20 dakika",
    travelNote:
      "Tahmin normal trafik koşulları içindir ve çıkış noktasına göre farklılaşabilir.",
    popularServiceSlugs: [
      "mezoterapi",
      "kronik-yorgunluk-sendromu",
      "akupunktur",
      "ozon-tedavisi",
    ],
    faqAnswer:
      "Termal'den randevu için telefon, WhatsApp veya İletişim formu kullanılabilir. Değerlendirme konusu belirtildikten sonra yol süresine uygun bir görüşme saati belirlenir.",
  },
  {
    slug: "armutlu",
    name: "Armutlu",
    locativeName: "Armutlu'da",
    fromName: "Armutlu'dan",
    summary:
      "Armutlu'dan kıyı güzergâhıyla Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresine yaklaşık 75 dk plan.",
    introduction:
      "Armutlu'dan gelen kişiler için değerlendirmeler Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki kliniğimizde randevulu olarak yürütülür. GETAT bilgilendirmesi, fibromiyalji / bütüncül sağlık ve medikal estetik hekim değerlendirmesi hakkında genel bilgi alınabilir. Uzun yol planı göz önünde bulundurularak bilgilendirme görüşme sırasında yapılır; tanı veya sonuç vaadi yoktur.",
    access:
      "Armutlu'dan Çınarcık üzerinden Yalova yönüne uzanan kıyı güzergâhı kullanılabilir. Mesafe diğer ilçelere göre daha uzun olduğundan randevu saatinden önce yeterli yol payı bırakılması önemlidir. Hazırlık maddeleri için Hazırlık sayfasına bakılabilir.",
    transport:
      "İlçeler arası minibüs ve otobüs seferleri kullanılabilir; sefer saatlerinin yolculuk öncesinde güncel kaynaklardan kontrol edilmesi gerekir.",
    parking:
      "Yalova Merkez'e araçla varıldığında klinik çevresindeki genel park ve otopark seçenekleri değerlendirilebilir; ayrılmış klinik otoparkı yoktur.",
    travelTime: "Armutlu'dan yaklaşık 75 dakika",
    travelNote:
      "Kıyı yolu, mevsimsel yoğunluk ve hava koşulları tahmini süreyi etkileyebilir.",
    popularServiceSlugs: [
      "fibromiyalji",
      "bel-fitiklari-omurga-sagligi",
      "hacamat",
      "suluk-tedavisi",
    ],
    faqAnswer:
      "Armutlu'dan gelecek kişiler randevu talebinde yolculuk süresini belirtmelidir. Telefon, WhatsApp veya İletişim formu ile uygun saat ve görüşme öncesi hazırlık bilgileri paylaşılabilir.",
  },
  {
    slug: "ciftlikkoy",
    name: "Çiftlikköy",
    locativeName: "Çiftlikköy'de",
    fromName: "Çiftlikköy'den",
    summary:
      "Çiftlikköy'den Yalova Merkez'e kısa ulaşım, toplu taşıma ve park planlaması.",
    introduction:
      "Çiftlikköy'den kliniğimize ulaşan kişiler için medikal estetik ve bütüncül sağlık başlıkları bilimsel değerlendirme çerçevesinde ele alınır. Yalova Merkez'e yakınlık, randevu ve gerekli kontrollerin planlanmasını kolaylaştırabilir.",
    access:
      "Çiftlikköy'den Yalova Merkez yönündeki ana kara yolu ve sahil bağlantıları kliniğe erişimde kullanılabilir. İş giriş ve çıkış saatlerindeki trafik yoğunluğu planlamada dikkate alınmalıdır.",
    transport:
      "Çiftlikköy–Yalova hattındaki belediye otobüsleri, minibüsler ve taksi seçenekleriyle merkeze ulaşım sağlanabilir.",
    parking:
      "Kliniğin bulunduğu mahalledeki park durumu saate göre değişir. Araçla gelenler yakın çevredeki genel otopark seçeneklerini kullanabilir.",
    travelTime: "Çiftlikköy'den yaklaşık 15 dakika",
    travelNote:
      "Süre, ilçedeki başlangıç noktası ve şehir girişindeki trafiğe bağlıdır.",
    popularServiceSlugs: [
      "botoks",
      "dolgu",
      "kilo-verme-destegi",
      "diyabet-yonetimi-destegi",
    ],
    faqAnswer:
      "Çiftlikköy'den randevu almak için telefon ya da WhatsApp kanalı kullanılabilir. Yakın mesafe sayesinde uygunluk durumuna göre görüşme saatleri birlikte planlanır.",
  },
  {
    slug: "altinova",
    name: "Altınova",
    locativeName: "Altınova'da",
    fromName: "Altınova'dan",
    summary:
      "Altınova–Yalova kara yolu üzerinden kliniğe ulaşım ve görüşme öncesi hazırlık bilgileri.",
    introduction:
      "Altınova'dan Yalova Merkez'deki kliniğimize gelen kişiler, hizmetler hakkında genel bilgi ve hekim değerlendirmesi alabilir. Yaklaşım seçimi sağlık geçmişi, mevcut tedaviler ve kişisel riskler birlikte incelenerek yapılır.",
    access:
      "Altınova'dan Yalova yönüne ana kara yolu kullanılarak merkeze ulaşılabilir. Sanayi ve feribot bağlantılarındaki dönemsel yoğunluk nedeniyle yol süresine ek pay bırakılması uygun olur.",
    transport:
      "Altınova ile Yalova arasında çalışan ilçe minibüsleri ve şehirler arası hatların uygun seferleri değerlendirilebilir.",
    parking:
      "Merkezdeki park koşulları değişken olduğundan araçla ulaşımda çevredeki açık veya kapalı genel otoparklar tercih edilebilir.",
    travelTime: "Altınova'dan yaklaşık 30 dakika",
    travelNote:
      "Tersane bölgesi, ana yol ve şehir girişi yoğunluğu süreyi değiştirebilir.",
    popularServiceSlugs: [
      "lazer",
      "ip-aski",
      "hipertansiyon-destegi",
      "akupunktur",
    ],
    faqAnswer:
      "Altınova'dan randevu oluşturmak için kliniğe telefon veya WhatsApp üzerinden ulaşılır. Yol planı ve değerlendirme konusu dikkate alınarak uygun zaman belirlenir.",
  },
  {
    slug: "orhangazi",
    name: "Orhangazi",
    locativeName: "Orhangazi'de",
    fromName: "Orhangazi'den",
    summary:
      "Orhangazi'den Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresine yaklaşık 35 dk bölgesel ulaşım.",
    introduction:
      "Bursa sınırındaki Orhangazi'den gelen kişiler için Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki kliniğimiz değerlendirme imkânı sunar. GETAT (hacamat, akupunktur, ozon), fibromiyalji / bütüncül sağlık ve medikal estetik konuları sonuç vaadi olmadan, bilgilendirme ve uygunluk incelemesi temelinde ele alınır.",
    access:
      "Orhangazi'den Yalova yönüne kara yolu bağlantısı kullanılarak merkeze ulaşılır. İl sınırı geçişi kısa olmakla birlikte hafta sonu ve tatil trafiği randevu planına eklenmelidir. Görüşme öncesi hazırlık için Hazırlık sayfası kullanılabilir.",
    transport:
      "Orhangazi–Yalova yönündeki otobüs ve minibüs seferleri kullanılabilir; güncel saatler ilgili taşıyıcılardan doğrulanmalıdır.",
    parking:
      "Özel araçla gelenler Yalova Merkez'de kliniğe yakın genel park seçeneklerini değerlendirebilir; park yeri önceden ayrılmaz.",
    travelTime: "Orhangazi'den yaklaşık 35 dakika",
    travelNote:
      "Ana yol trafiği ve Orhangazi içindeki başlangıç noktası tahmini süreyi etkiler.",
    popularServiceSlugs: [
      "sivi-yuz-germe",
      "sac-dokulmesi-tedavisi",
      "kronik-yorgunluk-sendromu",
      "ozon-tedavisi",
    ],
    faqAnswer:
      "Orhangazi'den başvuran kişiler telefon, WhatsApp veya İletişim formu ile randevu oluşturabilir. Şehirler arası yol süresi hesaba katılarak değerlendirme saati karşılıklı belirlenir.",
  },
  {
    slug: "gemlik",
    name: "Gemlik",
    locativeName: "Gemlik'te",
    fromName: "Gemlik'ten",
    summary:
      "Gemlik'ten Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresine yaklaşık 55 dk bölgesel ulaşım.",
    introduction:
      "Gemlik'ten Yalova'ya gelen kişiler, Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki kliniğimizde medikal estetik ve bütüncül sağlık yaklaşımlarını hekimle görüşmek üzere randevu planlayabilir. GETAT bilgilendirmesi ve medikal estetik değerlendirmesi mevcut sağlık takibi incelenmeden uygulama kararı verilmeden ele alınır.",
    access:
      "Gemlik'ten Orhangazi bağlantısı üzerinden Yalova yönüne kara yoluyla ulaşım sağlanabilir. Bölgesel trafik ve yol çalışmaları olabileceği için hareket öncesinde güzergâh kontrolü yapılması yararlıdır. Hazırlık listesi için Hazırlık sayfasına bakılabilir.",
    transport:
      "Gemlik–Yalova yönünde hizmet veren şehirler arası otobüs seçenekleri kullanılabilir; terminalden kliniğe şehir içi ulaşım gerekir.",
    parking:
      "Özel araç tercih edildiğinde Yalova Merkez'deki genel otopark ve sokak parkı koşulları dikkate alınmalıdır.",
    travelTime: "Gemlik'ten yaklaşık 55 dakika",
    travelNote:
      "Orhangazi bağlantısındaki trafik ve Gemlik içi çıkış süresi toplam yolculuğu değiştirebilir.",
    popularServiceSlugs: [
      "yuzde-matlik-kirisiklik-leke-tedavisi",
      "mezoterapi",
      "fibromiyalji",
      "suluk-tedavisi",
    ],
    faqAnswer:
      "Gemlik'ten randevu almak isteyen kişiler telefon, WhatsApp veya İletişim formu üzerinden iletişim kurabilir. Şehirler arası yolculuk dikkate alınarak uygun saat hakkında bilgi verilir.",
  },
  {
    slug: "karamursel",
    name: "Karamürsel",
    locativeName: "Karamürsel'de",
    fromName: "Karamürsel'den",
    summary:
      "Karamürsel'den Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresine kara yolu / bölgesel bağlantı planı.",
    introduction:
      "Kocaeli Karamürsel'den gelen kişiler, Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki kliniğimizde GETAT (hacamat, akupunktur, ozon), fibromiyalji / bütüncül sağlık ve medikal estetik hekim değerlendirmesi hakkında genel bilgi alabilir. Uygunluk, sağlık geçmişi incelendikten sonra planlanır; tanı veya sonuç vaadi yoktur.",
    access:
      "Karamürsel'den Yalova Merkez'e kara yolu veya dönemsel deniz / bölgesel bağlantılar kullanılabilir. Çıkış noktası, beklemeler ve trafik süreyi değiştirdiği için randevu saatinden önce güncel güzergâh kontrolü önerilir. Görüşme öncesi Hazırlık sayfası kullanılabilir.",
    transport:
      "Kara yolu bağlantıları ile birlikte, güne ve sefere bağlı olarak deniz veya bölgesel aktarma seçenekleri değerlendirilebilir. Sefer ve hat bilgileri ilgili işletmelerden doğrulanmalıdır.",
    parking:
      "Yalova Merkez'e varıldığında Bora Sk. çevresindeki genel park ve otopark koşulları saate göre değişir; ayrılmış klinik otoparkı yoktur.",
    travelTime: "Karamürsel'den yaklaşık 45–70 dakika",
    travelNote:
      "Tahmini süre çıkış noktası, trafik ve varsa iskele / aktarma beklemelerine göre değişir.",
    popularServiceSlugs: [
      "hacamat",
      "akupunktur",
      "ozon-tedavisi",
      "fibromiyalji",
    ],
    faqAnswer:
      "Karamürsel'den randevu için telefon, WhatsApp veya İletişim formu kullanılabilir. Yol planı belirtildiğinde uygun görüşme saati birlikte seçilir.",
  },
  {
    slug: "istanbul-feribot",
    name: "Pendik–Kartal Feribot / İstanbul Anadolu Yakası",
    locativeName: "İstanbul Anadolu Yakası'nda",
    fromName: "Pendik–Kartal feribot hattından",
    summary:
      "Pendik–Kartal feribot hattından Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresine deniz + kara yolu planı.",
    introduction:
      "İstanbul Anadolu Yakası'ndan (Pendik–Kartal feribot hattı ve yakın iskeleler) Yalova'ya gelen kişiler, Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindeki kliniğimizde GETAT bilgilendirmesi, fibromiyalji / bütüncül sağlık ve medikal estetik hekim değerlendirmesi hakkında genel bilgi alabilir. Süreç bilgilendirme ve uygunluk incelemesiyle sınırlıdır; tanı veya sonuç vaadi yoktur.",
    access:
      "Pendik veya Kartal iskelelerinden Yalova feribot hatları kullanıldığında, deniz yolculuğu sonrası merkeze kısa bir kara yolu / taksi / toplu taşıma bağlantısı gerekir. Feribot saatinin randevu talebinde belirtilmesi planlamayı kolaylaştırır. Hazırlık için Hazırlık sayfasına bakılabilir.",
    transport:
      "Feribot sonrası Yalova iskele / terminal bölgesinden merkez yönüne taksi, minibüs veya kısa mesafeli özel araç kullanılabilir. Sefer saatleri ve iskele duyuruları yolculuk öncesi doğrulanmalıdır.",
    parking:
      "Özel araçla devam edenler için Yalova Merkez'deki genel otopark ve sokak parkı koşulları saate göre değişir; klinik otoparkı ayrılmamıştır.",
    travelTime: "Feribot + aktarma ile yaklaşık 60–100 dakika",
    travelNote:
      "Toplam süre feribot seferi, iskele beklemesi, deniz yolculuğu ve şehir içi aktarmaya göre değişir.",
    popularServiceSlugs: ["botoks", "dolgu", "hacamat", "akupunktur"],
    faqAnswer:
      "Pendik–Kartal feribot hattından gelecek kişiler telefon, WhatsApp veya İletişim formu ile randevu talebi oluşturabilir. Feribot saati paylaşıldığında uygun görüşme zamanı birlikte planlanır.",
  },
  {
    slug: "esenkoy",
    name: "Esenköy",
    locativeName: "Esenköy'de",
    fromName: "Esenköy'den",
    summary:
      "Çınarcık'a bağlı Esenköy beldesinden Yalova Merkez'e minibüs, yaz nüfusu ve randevu zamanı.",
    introduction: "Esenköy beldesinden merkeze ulaşım ve randevu planı.",
    access: "Ayrıntı belde sayfasındadır.",
    transport: "Minibüs saatleri belediye duyurusundan doğrulanır.",
    parking: "Merkezde park koşulları saate göre değişir.",
    travelTime: "Mesafe belediye metninde 32 km olarak yazılır; süre trafik ile değişir.",
    travelNote: "Yaz hafta sonu sahil yoğunluğu süreyi uzatır.",
    popularServiceSlugs: ["hacamat", "botoks", "lazer", "akupunktur"],
    faqAnswer: "Ayrıntılı yanıtlar belde sayfasındaki sık sorulan sorulardadır.",
  },
  {
    slug: "koru",
    name: "Koru",
    locativeName: "Koru'da",
    fromName: "Koru'dan",
    summary:
      "Çınarcık Koru beldesinden sahil aksı, mesafe kaynakları ve yaz trafiğiyle randevu planı.",
    introduction: "Koru beldesinden merkeze yol planı.",
    access: "Ayrıntı belde sayfasındadır.",
    transport: "Sahil aksı üzerinden merkeze gidilir.",
    parking: "Merkezde park koşulları saate göre değişir.",
    travelTime: "Belediye metni Yalova'ya 13 km yazar; süre trafik ile değişir.",
    travelNote: "Yazın plaj günleri sahil yolunu yavaşlatır.",
    popularServiceSlugs: ["dolgu", "lazer", "hacamat", "kilo-verme-destegi"],
    faqAnswer: "Ayrıntılı yanıtlar belde sayfasındaki sık sorulan sorulardadır.",
  },
  {
    slug: "kaytazdere",
    name: "Kaytazdere",
    locativeName: "Kaytazdere'de",
    fromName: "Kaytazdere'den",
    summary:
      "Altınova Kaytazdere'den devlet yolu, vardiya saati ve Hat 700 ile merkeze plan.",
    introduction: "Kaytazdere'den devlet yolu ve vardiya planı.",
    access: "Ayrıntı belde sayfasındadır.",
    transport: "Devlet yolu ve Hat 700 durakları kullanılır.",
    parking: "Merkezde park koşulları saate göre değişir.",
    travelTime: "Süre vardiya çıkışı ve devlet yolu yoğunluğuna göre değişir.",
    travelNote: "Tersane bölgesi ile belde merkezi aynı sokak değildir.",
    popularServiceSlugs: ["ozon-tedavisi", "akupunktur", "hacamat", "dolgu"],
    faqAnswer: "Ayrıntılı yanıtlar belde sayfasındaki sık sorulan sorulardadır.",
  },
  {
    slug: "gokcedere",
    name: "Gökçedere",
    locativeName: "Gökçedere'de",
    fromName: "Gökçedere'den",
    summary:
      "Termal'in Gökçedere mahallesinden kaplıca tesisi trafiği ayrımı ve merkeze yol.",
    introduction: "Gökçedere mahallesinden Termal yolu.",
    access: "Ayrıntı mahalle sayfasındadır.",
    transport: "Termal–Yalova yolu paylaşılır.",
    parking: "Merkezde park koşulları saate göre değişir.",
    travelTime: "İlçe merkezi için kaynaklar yaklaşık 12 km yazar; mahalle çıkışı süreyi değiştirir.",
    travelNote: "Kaplıca sezonu aynı yolu yavaşlatır.",
    popularServiceSlugs: ["hacamat", "akupunktur", "lazer", "fibromiyalji"],
    faqAnswer: "Ayrıntılı yanıtlar mahalle sayfasındaki sık sorulan sorulardadır.",
  },
] as const;

export const locationPageContent = {
  list: {
    eyebrow: "Hizmet Bölgeleri",
    title: "Yalova Merkez, İlçeler ve Yakın Bölgeler",
    description:
      "Yalova Merkez, ilçeler, Karamürsel ve Pendik–Kartal feribot hattından kliniğimize ulaşım bilgilerini ve bölgelere göre genel hizmet başlıklarını inceleyin.",
  },
  travelTimeTitle: "Tahmini Ulaşım Süresi",
  popularServicesTitle: "Bu Bölgeden İncelenen Hizmet Başlıkları",
  faqTitle: "Sık Sorulan Sorular",
  appointmentTitle: "Yalova Merkez'deki kliniğimiz için randevu oluşturun",
  appointmentDescription:
    "Ulaşım ve değerlendirme süreci hakkında genel bilgi almak için iletişime geçebilirsiniz.",
  disclaimer:
    "Ulaşım süreleri yaklaşık değerlerdir; trafik, hava ve çıkış noktasına göre değişebilir.",
} as const;

export const serviceLocationCombinations = [
  {
    servicePathSlug: "fibromiyalji-tedavisi",
    serviceSlug: "fibromiyalji",
    locationSlug: "yalova-merkez",
    localFocus:
      "Merkez içindeki kısa ulaşım, değerlendirme ve gerekli kontrollerin farklı günlere planlanmasını kolaylaştırabilir.",
  },
  {
    servicePathSlug: "fibromiyalji-tedavisi",
    serviceSlug: "fibromiyalji",
    locationSlug: "cinarcik",
    localFocus:
      "Çınarcık sahil yolundaki dönemsel yoğunluk dikkate alınarak yorgunluk ve hareket güçlüğü yaşayan kişiler için uygun saat seçimi yapılabilir.",
  },
  {
    servicePathSlug: "fibromiyalji-tedavisi",
    serviceSlug: "fibromiyalji",
    locationSlug: "termal",
    localFocus:
      "Termal güzergâhından gelen kişiler için yol süresi ve günlük enerji düzeyi görüşme planında birlikte ele alınabilir.",
  },
  {
    servicePathSlug: "hacamat",
    serviceSlug: "hacamat",
    locationSlug: "yalova-merkez",
    localFocus:
      "Merkezden kısa sürede erişim, uygulama öncesi değerlendirme ile işlem sonrası bilgilendirmenin aynı randevu akışında yürütülmesine yardımcı olur.",
  },
  {
    servicePathSlug: "hacamat",
    serviceSlug: "hacamat",
    locationSlug: "cinarcik",
    localFocus:
      "Çınarcık'tan gelecek kişiler için dönüş yolculuğu ve işlem sonrası öneriler randevu öncesinde açıkça planlanır.",
  },
  {
    servicePathSlug: "hacamat",
    serviceSlug: "hacamat",
    locationSlug: "ciftlikkoy",
    localFocus:
      "Çiftlikköy'ün merkeze yakınlığı, uygunluk değerlendirmesi ve gerekli görülürse kontrol görüşmesi için ulaşımı kolaylaştırabilir.",
  },
  {
    servicePathSlug: "botoks-uygulamasi",
    serviceSlug: "botoks",
    locationSlug: "yalova-merkez",
    localFocus:
      "Yalova Merkez'den gelen kişilerde yüz anatomisi değerlendirmesi, işlem kapsamı ve günlük yaşama dönüş bilgileri görüşmede ele alınır.",
  },
  {
    servicePathSlug: "botoks-uygulamasi",
    serviceSlug: "botoks",
    locationSlug: "termal",
    localFocus:
      "Termal'den planlanan ziyarette turizm yoğunluğu ve yol süresi hesaba katılarak değerlendirme için yeterli zaman ayrılır.",
  },
  {
    servicePathSlug: "sac-dokulmesi-tedavisi",
    serviceSlug: "sac-dokulmesi-tedavisi",
    locationSlug: "yalova-merkez",
    localFocus:
      "Merkezdeki görüşmede saç dökülmesinin süresi, saçlı deri bulguları ve gerekli olabilecek tıbbi incelemeler birlikte değerlendirilir.",
  },
  {
    servicePathSlug: "kilo-verme-destegi",
    serviceSlug: "kilo-verme-destegi",
    locationSlug: "yalova-merkez",
    localFocus:
      "Merkez içinden düzenli erişim, kilo yönetiminde izlem görüşmeleri ve yaşam biçimi başlıklarının sürdürülebilir biçimde ele alınmasını destekler.",
  },
  {
    servicePathSlug: "kilo-verme-destegi",
    serviceSlug: "kilo-verme-destegi",
    locationSlug: "cinarcik",
    localFocus:
      "Çınarcık'tan gelen kişiler için takip sıklığı, ulaşım süresi ve günlük yaşam düzeni dikkate alınarak gerçekçi bir görüşme planı oluşturulur.",
  },
  {
    servicePathSlug: "akupunktur",
    serviceSlug: "akupunktur",
    locationSlug: "yalova-merkez",
    localFocus:
      "Yalova Merkez'deki değerlendirmede akupunkturun mevcut sağlık takibine nasıl eşlik edebileceği ve sınırlılıkları açıklanır.",
  },
  {
    servicePathSlug: "suluk-tedavisi",
    serviceSlug: "suluk-tedavisi",
    locationSlug: "yalova-merkez",
    localFocus:
      "Merkezdeki randevuda kanama riski, kullanılan ilaçlar ve tıbbi sülük uygulamasına özgü hijyen koşulları öncelikle incelenir.",
  },
  {
    servicePathSlug: "ozon-tedavisi",
    serviceSlug: "ozon-tedavisi",
    locationSlug: "yalova-merkez",
    localFocus:
      "Yalova Merkez'den başvuran kişiler için ozon yaklaşımının yöntemi, kanıt sınırları ve uygunluk ölçütleri görüşmede açıklanır.",
  },
  {
    servicePathSlug: "sivi-yuz-germe",
    serviceSlug: "sivi-yuz-germe",
    locationSlug: "yalova-merkez",
    localFocus:
      "Merkezde yapılan yüz anatomisi değerlendirmesinde hacim oluşturmadan sıkılaşma hedefi ve uygulanabilecek yöntemlerin sınırları konuşulur.",
  },
  {
    servicePathSlug: "sivi-yuz-germe",
    serviceSlug: "sivi-yuz-germe",
    locationSlug: "termal",
    localFocus:
      "Termal'den gelen kişiler için uygulama öncesi değerlendirme ve dönüş yolculuğunda dikkat edilecek noktalar randevu akışına eklenir.",
  },
  {
    servicePathSlug: "bel-fitiklari",
    serviceSlug: "bel-fitiklari-omurga-sagligi",
    locationSlug: "yalova-merkez",
    localFocus:
      "Merkezdeki değerlendirmede mevcut görüntüleme sonuçları, hareket kapasitesi ve ilgili branş takipleri birlikte gözden geçirilir.",
  },
  {
    servicePathSlug: "bel-fitiklari",
    serviceSlug: "bel-fitiklari-omurga-sagligi",
    locationSlug: "cinarcik",
    localFocus:
      "Çınarcık'tan yolculukta oturma süresi ve hareket kısıtlılığı dikkate alınarak görüşme saati ile ulaşım planı birlikte ele alınır.",
  },
] as const;

export const serviceLocationPageContent = {
  approachTitle: "Yaklaşım Hakkında Genel Bilgi",
  accessTitle: "İlçeden Kliniğe Ulaşım",
  nearbyServicesTitle: "Yakındaki Diğer Hizmet Başlıkları",
  linksTitle: "İlgili Ana Sayfalar",
  faqTitle: "Sık Sorulan Sorular",
  appointmentTitle: "Yalova Merkez'de değerlendirme randevusu oluşturun",
  appointmentDescription:
    "Hizmet, ulaşım ve randevu süreci hakkında genel bilgi için kliniğimizle iletişime geçebilirsiniz.",
  generalDisclaimer:
    "Bu içerik genel bilgilendirme amaçlıdır; kişiye özel tıbbi tavsiye veya sonuç vaadi değildir.",
} as const;

export const serviceDocumentTitles: Partial<
  Record<
    ServiceSlug,
    { title: string; description: string; metaTitle?: string }
  >
> = {
  botoks: {
    title: "Botulinum Toksini Uygulaması",
    metaTitle: "Yalova Botoks Yapan Yerler: Hekim Değerlendirmesi",
    description:
      "Yalova'da botoks (botulinum toksini) yaptırmayı düşünenler için: hangi bölgelerde değerlendirilir, etki süresi, kimlere uygulanmaz ve muayene süreci.",
  },
  dolgu: {
    title: "Dolgu ile Yüzde Hacimlendirme",
    metaTitle: "Yalova Dolgu: Hyaluronik Asit Bilgilendirme",
    description:
      "Yalova'da hyaluronik asit dolgu nedir? Anatomi, güvenlik, kimlere uygulanmaz ve muayene süreci. Hekim değerlendirmesi esastır.",
  },
  mezoterapi: {
    title: "Mezoterapi",
    metaTitle: "Yalova Mezoterapi: Cilt ve Saç Bilgilendirme",
    description:
      "Mezoterapi nedir, cilt ve saçta nasıl değerlendirilir? Yalova'da hekim bilgilendirmesi, uygunluk ve SSS. Sonuç vaadi yoktur.",
  },
  "sac-dokulmesi-tedavisi": {
    title: "Saç Dökülmesi Tedavisi",
    metaTitle: "Yalova Saç Dökülmesi: Değerlendirme ve Destek",
    description:
      "Saç dökülmesi nedenleri ve destek yaklaşımları hakkında Yalova bilgilendirmesi. Mezoterapi ve PRP seçenekleri muayenede ele alınır.",
  },
  "suluk-tedavisi": {
    title: "Sülük Tedavisi",
    metaTitle: "Yalova Sülük Tedavisi: Uygulama ve Uygunluk",
    description:
      "Tıbbi sülük tedavisi nedir, kimlere uygulanır? Yalova Merkez'de hekim değerlendirmesi, hijyen ve süreç bilgilendirmesi.",
  },
  fibromiyalji: {
    title: "Fibromiyalji Tedavisi Desteği",
    metaTitle: "Yalova Fibromiyalji Desteği: Uyku, Ağrı ve Takip",
    description:
      "Yalova'da fibromiyalji desteği: yaygın ağrı, uyku ve yaşam alışkanlıkları. GETAT yalnızca uygunsa konuşulur; sonuç vaadi yoktur.",
  },
  "cilt-alti-subdermal-lazer": {
    title: "Cilt Altı (Subdermal) Lazer",
    metaTitle: "Cilt Altı (Subdermal) Lazer Uygulaması Yalova: Nedir, SSS",
    description:
      "Cilt altı subdermal lazer uygulaması nedir, yüzey lazerlerinden farkı nedir, hangi bölgelerde değerlendirilir, kimlere uygulanmaz? Bilgilendirme ve SSS.",
  },
  "ozon-tedavisi": {
    title: "Ozon Tedavisi Nedir?",
    metaTitle: "Ozon Tedavisi Nedir? Yöntemler ve Riskler | Yalova",
    description:
      "Ozon tedavisi, tıbbi ozonla gerçekleştirilen tamamlayıcı bir uygulamadır. Yöntemler, olası yan etkiler ve kimlere uygulanmadığı hakkında bilgilere bakın.",
  },
  akupunktur: {
    title: "Akupunktur Nedir?",
    metaTitle: "Akupunktur Nedir? Seans Süreci ve Riskler | Yalova",
    description:
      "Akupunktur, belirli noktalara ince iğnelerle uygulanan tamamlayıcı bir yöntemdir. Seans süreci, etkinin süresi ve uygunluk değerlendirmesi hakkında bilgi.",
  },
  hacamat: {
    title: "Hacamat Nedir?",
    metaTitle: "Yalova Hacamat: Hekim Değerlendirmesi ve Uygulama Süreci",
    description:
      "Yalova'da hacamat (tıbbi kupa) hakkında hekim bilgilendirmesi: nasıl uygulanır, kimlere uygulanmaz, hazırlık ve hijyen. Uzm. Dr. Yaşar Murat Çokay.",
  },
};

/** Ana sayfa — Bilgilendirme alanları altındaki kısa konu blokları. */
export const homeTopicBlocks = [
  {
    title: "Ozon tedavisi",
    summary:
      "Ozon tedavisi, hekim ortamında ve seçilen yöntemle konuşulan bir GETAT başlığıdır. Uygulama yolları birbirinin yerine geçmez; uygunluk kişiye göre değişir.",
    href: "/hizmetler/ozon-tedavisi",
    anchor: "Yalova'da ozon tedavisi: uygulama yolları ve uygunluk",
  },
  {
    title: "Akupunktur",
    summary:
      "Akupunktur, belirli noktalara ince iğnelerle uygulanan tamamlayıcı bir yaklaşımdır. Seans süreci ve uygunluk hekim değerlendirmesiyle belirlenir.",
    href: "/hizmetler/akupunktur",
    anchor: "Yalova'da akupunktur: seans süreci",
  },
  {
    title: "Hacamat (tıbbi kupa)",
    summary:
      "Hacamat (tıbbi kupa), belirli noktalara vakum uygulanarak konuşulan bir GETAT yöntemidir. Hijyen, uygunluk ve sınırlar muayenede ele alınır.",
    href: "/hizmetler/hacamat",
    anchor: "Yalova hacamat hekim değerlendirmesi",
  },
] as const;

/** Botoks sayfası — SSS öncesi hekim değerlendirme süreci. */
export const botoksEvaluationSteps = [
  "Şikâyet, beklenti ve yüz mimik alışkanlığı dinlenir; işlem talebi tek başına plan sayılmaz.",
  "Hedeflenen bölgeler, kas hareketi ve yüz dengesi muayenede birlikte değerlendirilir.",
  "İlaçlar, gebelik-emzirme, enfeksiyon ve nöromüsküler hastalık gibi uygunluğu etkileyen başlıklar sorulur.",
  "Uygulamanın kapsamı, sınırları, olası etkileri ve izlem çerçevesi açıkça anlatılır.",
  "Karar ve bilgilendirilmiş rıza sonrasında plan netleştirilir; metin kişiye özel tavsiye yerine geçmez.",
] as const;

export const siteContent = {
  brand: {
    name: doctor.name,
    siteName: doctor.name,
    domain: "uzmdrmuratcokay.com.tr",
    tagline: "Medikal Estetik & Bütüncül Sağlık",
    biography: doctor.shortBio,
    values: ["Bilimsel yaklaşım", "Şeffaf bilgilendirme", "Etik sağlık iletişimi"],
  },
  colors: brandColors,
  services: {
    categories: serviceCategories,
    catalog: serviceCatalog,
    ui: {
      featuredTitle: "Öne Çıkan Hizmetler",
      tabs: {
        "medikal-estetik": "Medikal Estetik",
        "butuncul-saglik": "Bütüncül Sağlık",
      },
      badges: {
        "medikal-estetik": "Estetik",
        "butuncul-saglik": "Bütüncül",
      },
    },
  },
  contact: {
    address: clinicAddress,
    phone: {
      display: "0505 244 51 23",
      href: "tel:+905052445123",
    },
    whatsapp: {
      href: "https://wa.me/905052445123",
    },
    email: {
      display: "muryas2@mynet.com",
      href: "mailto:muryas2@mynet.com",
    },
    workingHours: "Randevu ile hizmet verilmektedir.",
  },
  navigation: [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hizmetler", href: "/hizmetler" },
    { label: "GETAT", href: "/getat" },
    { label: "Bölgeler", href: "/bolgeler" },
    { label: "Hakkımda", href: "/hakkimda" },
    { label: "İletişim", href: "/iletisim" },
  ],
  accessibility: {
    mainNavigation: "Ana menü",
    quickContact: "Hızlı iletişim",
    openMenu: "Menüyü aç",
    doctorPhotoPlaceholder: doctor.nameLong,
  },
  actions: {
    appointment: "Randevu Al",
    appointmentHref: "/#randevu",
    exploreServices: "Hizmetleri İncele",
    detailedInformation: "Detaylı Bilgi",
    whatsapp: "WhatsApp",
    phone: "Ara",
  },
  footer: {
    servicesTitle: "Hizmetler",
    legalTitle: "Yasal",
    contactTitle: "İletişim",
    workingHoursTitle: "Çalışma Saatleri",
    legalLink: "Yasal Bilgilendirme",
    legalNotice:
      "Bu site bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez.",
    copyright:
      "© 2025 Uzm. Dr. Yaşar Murat Çokay. Tüm hakları saklıdır.",
  },
  seo: {
    siteUrl: "https://www.uzmdrmuratcokay.com.tr",
    description:
      "Uzm. Dr. Yaşar Murat Çokay'ın Yalova merkezli bilgilendirme sitesi.",
  },
  pages: {
    home: {
      seo: {
        title: "Ozon Tedavisi, Akupunktur ve Hacamat | Yalova Dr. Çokay",
        description:
          "Ozon tedavisi ve akupunktur nedir, nasıl uygulanır? Yalova Merkez'de Dr. Yaşar Murat Çokay; hacamat ve medikal estetik hakkında hekim bilgilendirmesi.",
      },
      hero: {
        eyebrow: "Uzm. Dr. Yaşar Murat Çokay",
        title: "Yalova'da Medikal Estetik ve Bütüncül Sağlık",
        description:
          "Bilimsel değerlendirme, açık bilgilendirme ve kişiye özel sağlık yaklaşımı.",
        photoPlaceholder: "Profesyonel doktor fotoğrafı",
      },
      trustTitle: "Klinik yaklaşımı ve deneyim",
      trustBadges: [
        {
          icon: "hospital",
          text: "Yalova Devlet Hastanesi ve Çınarcık Devlet Hastanesi deneyimi",
        },
        {
          icon: "stethoscope",
          text: "Sağlık Bakanlığı onaylı sertifikalar",
        },
        {
          icon: "microscope",
          text: "Bilimsel ve kanıta dayalı yaklaşım",
        },
        {
          icon: "location",
          text: "Merkez Yalova'da kolay ulaşım",
        },
      ],
      services: {
        eyebrow: "Hizmet Alanları",
        title: "Bilgilendirme ve uygulama alanları",
        description:
          "Her uygulama, hekim değerlendirmesi sonrasında kişiye özel tıbbi gereklilikler gözetilerek ele alınır.",
      },
      whyClinic: {
        eyebrow: "Hekim Hakkında",
        title: "Neden Bu Klinik?",
        description: doctor.biographyParagraphs[0],
        detail:
          "Hastane deneyimi ile geleneksel ve tamamlayıcı tıp alanındaki birikimini; bilimsel değerlendirme, açık bilgilendirme ve etik sağlık iletişimi ilkeleriyle bir araya getirir.",
      },
      appointment: {
        eyebrow: "Randevu",
        title: "Değerlendirme randevusu talebi",
        description:
          "Alan, konu ve zaman tercihini adım adım seçin. Talep kaydedilmez; bilgiler doğrudan klinik e-posta adresine iletilir. Uygunluk ve saat hekim tarafından bildirilir.",
      },
      contactCta: {
        title: "Yalova Merkez'deki kliniğimizde randevu alın",
        description:
          "Kısa bir talep oluşturun. Bilgiler klinik e-posta adresine iletilir; uygunluk hekim tarafından bildirilir.",
      },
    },
    services: {
      title: "Hizmetler",
      seo: {
        title: "Hizmetler",
        description:
          "Yalova'da medikal estetik ve geleneksel ve tamamlayıcı tıp uygulamaları hakkında genel bilgilendirme.",
      },
      detail: {
        eyebrow: "Hizmet Bilgilendirmesi",
        whatIsTitle: "Bu Tedavi Nedir?",
        whatIsDescription:
          "Bu uygulama, kapsamı ve yöntemi kişinin sağlık durumu ile hekim değerlendirmesine göre ele alınan bir sağlık hizmetidir. Buradaki içerik yalnızca genel bilgilendirme amaçlıdır; tanı, tedavi önerisi veya sonuç vaadi değildir.",
        processTitle: "Nasıl Uygulanır?",
        processSteps: [
          {
            title: "Ön değerlendirme",
            description:
              "Sağlık geçmişi, mevcut durum ve uygulamaya uygunluğu etkileyebilecek faktörler hekim tarafından değerlendirilir.",
          },
          {
            title: "Bilgilendirme",
            description:
              "Uygulamanın kapsamı, alternatifleri, sınırlılıkları ve olası riskleri hakkında bilgi verilir.",
          },
          {
            title: "Uygulama",
            description:
              "Planlanan işlem, ilgili tıbbi yöntem ve hijyen standartları çerçevesinde gerçekleştirilir.",
          },
          {
            title: "İzlem",
            description:
              "İşlem sonrası dikkat edilmesi gerekenler açıklanır ve gerekli görülürse kontrol planlanır.",
          },
        ],
        suitabilityTitle: "Kimler İçin Uygundur?",
        suitabilityDescription:
          "Uygunluk; kişinin yaşı, sağlık geçmişi, kullandığı ilaçlar, mevcut hastalıkları ve uygulamaya özgü koşullar birlikte değerlendirilerek hekim tarafından belirlenir. Bu genel bilgiler kişiye özel tıbbi tavsiye yerine geçmez.",
        faqTitle: "Sık Sorulan Sorular",
        faqs: [
          {
            question: "Acıyor mu?",
            answer:
              "Uygulama sırasında hissedilen duyum kişiden kişiye ve kullanılan yönteme göre değişebilir. Süreç öncesinde konforu etkileyen unsurlar hakkında hekim tarafından bilgi verilir.",
          },
          {
            question: "Ne kadar sürer?",
            answer:
              "İşlem süresi uygulamanın kapsamına ve kişisel değerlendirmeye göre değişir. Tahmini süre muayene sonrasında açıklanır.",
          },
          {
            question: "İyileşme süresi nedir?",
            answer:
              "İşlem sonrası süreç uygulamanın türüne ve kişisel faktörlere bağlıdır. Genel öneriler ve gerekli kontroller uygulama sonrasında paylaşılır.",
          },
        ],
        cta: {
          title: "Randevu ve genel bilgi",
          description:
            "Uygunluk değerlendirmesi ve süreç hakkında bilgi almak için kliniğimizle iletişime geçebilirsiniz.",
        },
        metadataTitleSuffix: "Hakkında Bilgi",
      },
    },
    about: {
      title: doctor.nameLong,
      seo: {
        title: "Uzm. Dr. Yaşar Murat Çokay | Yalova Hekim Profili",
        description:
          "Uzm. Dr. Yaşar Murat Çokay kimdir? Mesleki geçmişi, Yalova Merkez muayenehanesi, medikal estetik ve GETAT alanındaki hekim değerlendirmesi ve iletişim.",
      },
      introduction: doctor.biographyParagraphs[0],
      detail: doctor.biographyParagraphs.slice(1).join(" "),
    },
    contact: {
      title: "İletişim",
      description:
        "Kısa bir not yeterlidir. Ayrıntılı sağlık bilgisi ve tetkikler görüşmede ele alınır. Form, WhatsApp veya e-posta yoluyla randevu talebi iletir.",
      seo: {
        title: "İletişim",
        description:
          "Uzm. Dr. Yaşar Murat Çokay'ın Yalova Merkez'deki muayenehanesinin adres ve iletişim bilgileri.",
      },
      form: {
        title: "Mesaj bırakın",
        nameLabel: "Ad soyad",
        phoneLabel: "Telefon",
        topicLabel: "Konu",
        messageLabel: "Kısa not",
        messageHint: "İsteğe bağlı. Tanı veya sonuç talebi yazılmamalıdır.",
        consent:
          "Bu iletinin randevu ve genel bilgi talebi olduğunu, tıbbi tavsiye veya sonuç vaadi içermediğini kabul ediyorum.",
        submitWhatsapp: "WhatsApp ile gönder",
        submitEmail: "Talebi gönder",
        success: "Talebiniz klinik e-posta adresine iletildi.",
        error: "Ad, telefon, konu ve onay alanlarını kontrol edin.",
        topics: [
          "Genel bilgi / randevu",
          "Botulinum toksini veya dolgu",
          "Yüz ve cilt uygulamaları",
          "Saç dökülmesi",
          "Fibromiyalji",
          "Kilo verme desteği",
          "Hacamat, sülük veya akupunktur",
          "Diğer",
        ],
      },
      map: {
        title: "Klinik konumu",
        description:
          "Harita, yalnızca istediğinizde yüklenir; sayfa açılışını yavaşlatmaz.",
        load: "Haritayı göster",
        openExternal: "Google Haritalar’da aç",
        loadedLabel: "Yalova Merkez klinik konumu",
      },
      legalWarning:
        "Bu site bilgilendirme amaçlıdır. Tıbbi tavsiye, tanı veya sonuç vaadi içermez. Uygulama ve destek kararları hekim değerlendirmesiyle birlikte alınmalıdır.",
    },
  },
} as const;
