import type { ClusterContent, ExternalSource } from "./types";

const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";
const updated = "2026-12-24";

const kaynak = {
  aadPrep: {
    title: "Botulinum toxin therapy: Preparation",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-preparation",
  },
  aadFaq: {
    title: "Botulinum toxin therapy: FAQs",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs",
  },
  aadToxin: {
    title: "Botulinum toxin therapy: Overview",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview",
  },
  fdaToxin: {
    title: "FDA warning on illegal marketing of unapproved botulinum toxin products",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/news-events/press-announcements/fda-warns-companies-over-illegal-marketing-botox-and-related-products",
  },
  fdaFillers: {
    title: "Dermal Fillers (Soft Tissue Fillers)",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers",
  },
  aadFillerPrep: {
    title: "Fillers: Preparation",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/wrinkles/fillers-preparation",
  },
  ha: {
    title: "Hyaluronic acid: A key molecule in skin aging",
    publisher: "Dermato-Endocrinology / PMID 23467280",
    url: "https://pubmed.ncbi.nlm.nih.gov/23467280/",
  },
  meso: {
    title: "An Update on Facial Skin Rejuvenation Effectiveness of Mesotherapy",
    publisher: "Journal of Craniofacial Surgery / PMID 34516073",
    url: "https://pubmed.ncbi.nlm.nih.gov/34516073/",
  },
  haSkin: {
    title:
      "The Effectiveness of Injectable Hyaluronic Acid in the Improvement of the Facial Skin Quality: A Systematic Review",
    publisher: "International Journal of Molecular Sciences / PMID 37038447",
    url: "https://pubmed.ncbi.nlm.nih.gov/37038447/",
  },
  prp: {
    title:
      "A Review of Platelet-Rich Plasma: History, Biology, Mechanism of Action, and Classification",
    publisher: "Skin Appendage Disorders / PMID 29457008",
    url: "https://pubmed.ncbi.nlm.nih.gov/29457008/",
  },
  aadHair: {
    title: "Hair loss: Diagnosis and treatment",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat",
  },
  cochraneHair: {
    title: "Interventions for female pattern hair loss",
    publisher: "Cochrane / DOI 10.1002/14651858.CD007628.pub4",
    url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD007628.pub4/full",
  },
  prpFace: {
    title: "Platelet rich plasma for facial rejuvenation: an overview of systematic reviews",
    publisher: "Blood Transfusion / PMID 38557322",
    url: "https://pubmed.ncbi.nlm.nih.gov/38557322/",
  },
  tanitim: {
    title: "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği",
    publisher: "T.C. Resmî Gazete, 12.11.2025",
    url: "https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-3.htm",
  },
  getat: {
    title: "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği",
    publisher: "T.C. Resmî Gazete, 27.10.2014",
    url: "https://www.resmigazete.gov.tr/eskiler/2014/10/20141027-3.htm",
  },
} satisfies Record<string, ExternalSource>;

function sayfa(
  input: Omit<ClusterContent, "pillarSlug" | "category" | "lastUpdated">,
): ClusterContent {
  return {
    ...input,
    pillarSlug: "medikal-estetik",
    category: "estetik",
    lastUpdated: updated,
  };
}

export const clusters: ClusterContent[] = [
  sayfa({
    slug: "botulinum-toksini-oncesi-ve-sonrasi",
    metaTitle: "Botulinum Öncesi ve Sonrası",
    title: "Botulinum Toksini Uygulaması Öncesi ve Sonrası Nelere Dikkat Edilir?",
    description:
      "Botulinum toksini uygulamasında hazırlık, ilaç listesi ve sonrası bakım birlikte konuşulur. Kişisel talimat hekimden gelir. Bu metin genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    keywords: [
      "botulinum toksini öncesi",
      "botulinum toksini sonrası dikkat",
      "botulinum toksini hazırlık",
      "botulinum toksini bakım",
    ],
    introduction: [
      "Botulinum toksini uygulaması, iğnenin girdiği dakika ile biten bir işlem değildir. Öncesinde ilaç, hastalık, gebelik ve beklenti konuşulur. Sonrasında ise ovuşturma, spor ve erken ayna kararı, ürünün hedeflenen kasta kalması için ayrıca ele alınır. Aramalarda botoks diye geçen sözcük bu cümlede bir kez anılır; metnin geri kalanı jenerik adı kullanır. Marka adı yazılmaz.",
      "Yalnızca işlem sonrası listeyi ezberlemek, hazırlığı eksik bırakır. Yalnızca hazırlık sorularını bilmek de ilk saatlerdeki bakımı yerine koymaz. Bu sayfa iki dönemi birlikte anlatır. Daha kısa bir işlem sonrası özet, ilgili yazıda durur. Buradaki metin genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Hekim değerlendirmesinin yerini tutmaz.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz kasları, özellikle alın, glabella ve göz çevresi",
      howPerformed:
        "Hekim muayenesi ve bilgilendirilmiş onam sonrasında, seçilen kaslara uygulanan tıbbi bir işlemdir. Evde uygulama anlatılmaz.",
      preparation:
        "İlaç, takviye, nöromüsküler hastalık, gebelik, emzirme ve önceki yüz işlemleri görüşmede sorulur. İlaç hekime sorulmadan kesilmez.",
      followup:
        "İlk saatlerde ovuşturma, bastırarak makyaj ve ağır efor genellikle ertelenir. Erken uyarı bulgusu beklenmeden bildirilir.",
      contraindication:
        "Gebelik, emzirme, uygulama yerinde enfeksiyon ve bazı nöromüsküler hastalıklarda işlem öncesi durulur.",
    },
    sections: [
      {
        id: "hazirlik",
        title: "İşlemden önce hangi bilgiler paylaşılır?",
        paragraphs: [
          "Amerikan Dermatoloji Akademisi, botulinum toksini öncesinde hekime tüm ilaçların söylenmesini ister. Ağrı kesici, kan sulandırıcı, reçetesiz alınan aspirin, bitkisel ürün, vitamin ve mineral de listeye girer. Bir süre önce bırakılmış takviye bile unutulmamalıdır. Bu paylaşım, ilacı kendiliğinden kesmek anlamına gelmez. Hangi ilacın devam edeceğine ilgili hekim karar verir.",
          "Aynı görüşmede gebelik, gebelik planı ve emzirme sorulur. Akademi, gebelikte güvenliğin net olmadığını belirtir; bu belirsizlik işlem gününü erteletebilir. Daha önce yapılmış yüz cerrahisi, dolgu, lazer veya botulinum toksini uygulaması da anlatılır. Utanılacak bir ayrıntı değildir. Eksik öykü, kas seçimini ve sonraki izlemi bozar.",
          "Kişi, randevuya gelirken kullandığı ilaç kutularını veya güncel bir listeyi yanında getirebilir. Göz damlası, migren ilacı ve kas gevşetici gibi unutulan başlıklar da söylenir. Geçirilmiş yüz felci, yutma güçlüğü veya nefes darlığı öyküsü ayrıca sorulur. Bu bilgiler tanı koydurmaz; hekimin riski kişiye göre konuşmasını sağlar.",
        ],
      },
      {
        id: "erteleme",
        title: "Hangi durumda işlem ertelenir?",
        paragraphs: [
          "Gebelik, emzirme, uygulama bölgesinde uçuk veya başka bir aktif enfeksiyon ve bazı nöromüsküler hastalıklar, işlem konuşulurken durdurucu başlıklardandır. Liste kapalı değildir. Kontrolsüz beklenti, örneğin yüzün hiç hareket etmemesi isteği, de erteleme nedeni olabilir. Uygun olmayan talep reddedilebilir. Ret, eksik hizmet değil güvenlik kararıdır.",
          "Aynı gün diş işlemi, yüz peelingi veya başka bir enjeksiyon planlandıysa takvim çakışması tek başına yeterli gerekçedir. Üst üste binen işlemlerin sırası, ilgili hekimler arasında netleştirilir. Ateşli bir enfeksiyon döneminde estetik randevu sıkıştırılmaz. Önce genel sağlık durumu konuşulur.",
          "Amerikan Gıda ve İlaç Dairesi, lisanssız kaynaktan alınan veya tıbbi ortam dışında uygulanan botulinum toksini ürünlerine karşı uyarı yayımlamıştır. Ev, salon veya yetkisiz ortam bu sayfanın konusu değildir. Ürünün nereden geldiği ve uygulamayı kimin yapacağı, işlem öncesinde sorulabilir. Anlaşılmayan bir onam, onam sayılmaz.",
        ],
      },
      {
        id: "beklenti",
        title: "Beklenti işlem öncesinde nasıl netleşir?",
        paragraphs: [
          "Hekim, durağan ve hareketli yüzü birlikte okur. Alın çizgisi, kaş arası ve göz çevresi aynı kas planı değildir. Hacim kaybı, botulinum toksini uygulamasıyla düzelmez. Derin bir oluk veya sarkma başka bir değerlendirme gerektirebilir. Bu ayrım, işlem gününden önce yapılır; iğne girdikten sonra değil.",
          "Kişi neyin değişmesini istediğini kendi cümlesiyle anlatır. Hiç mimik kalmasın isteği ile yorgun bakışı yumuşatma isteği aynı plan değildir. Filtreli bir fotoğraf tıbbi hedef olamaz. Akademi, kişinin hekime komplikasyon riskini ve başka bir yaklaşımın daha uygun olup olmadığını sormasını önerir. Bu sorular sonuç sözü istemek için değil, sınırı anlamak içindir.",
          "Önceki uygulamada asimetri, kapak düşüklüğü veya beklenenden zayıf etki yaşandıysa bu da söylenir. Yeni plan, eski dozu tahmin ederek kurulmaz. Kontrol tarihi, etki oturduktan sonraki bir görüşme olarak konuşulabilir; bu zorunlu bir paket değildir. Erken dönemde 'olmamış' hükmü, kas yanıtı henüz oturmadığı için yanıltıcı olabilir.",
        ],
      },
      {
        id: "ilk-saatler",
        title: "İlk saatlerde neden ovuşturma ve spor ertelenir?",
        paragraphs: [
          "Akademi, işlem yerinin ovulmamasını ve bastırılarak masaj yapılmamasını ister. Makyaj sürülecekse ürünün ezilmeden, nazikçe uygulanması hatırlatılır. Amaç, henüz dağılmamış etkinin komşu kasa kaymasını azaltmaktır. Bu, herkese aynı saat listesini dayatmak değildir. Size söylenen süre, sosyal medyadaki başka bir listeyle değiştirilmez.",
          "Ağır kaldırma, yoğun spor, sauna ve ters duruş aynı gün için sık ertelenen başlıklardır. Gerekçe daha iyi bir görünüm vaadi değil, morarma ve ürünün yer değiştirmesi riskini artırmamaktır. Yürüyüş gibi hafif hareket, size ayrıca yasaklanmadıysa genellikle ayrı konuşulur. Yüzüstü uyku, sıkı bir bant ve kask çene bağı da iğne yerini ovuşturmakla benzer risk taşıyabilir.",
          "Termal ilçesindeki kaplıca programı, işlem çıkışına eklenmemelidir. Isı, uzun yol ve minibüste yastığa basılı uyku, ilk gün planını bozar. Randevu, dönüşü rahat bir saate konursa izlem daha sakin olur. Çıkış notunu kaybettiyseniz tahmin yürütmek yerine muayenehaneyi arayın. Yazılı not ile internet listesi çelişirse yazılı not esas alınır.",
        ],
      },
      {
        id: "uyari",
        title: "Hangi bulgu haber verilmelidir?",
        paragraphs: [
          "İğne yerinde küçük bir morluk, hafif kızarıklık veya kısa süreli baş ağrısı görülebilir. Bunlar her uygulamada olur diye de söylenemez. Morluğun hızla büyümesi, şiddetli ağrı, çift görme veya kapakta beklenmeyen düşüklük beklenen bir iğne izi değildir. Bu bulgularda fotoğraf karşılaştırması yapılmaz; hekime sorulur.",
          "Yutma güçlüğü, konuşma bozukluğu, nefes darlığı veya yaygın kas güçsüzlüğü, düzenleyici uyarılarda uzak yayılım başlığı altında anılır. Böyle bir tabloda Termal dönüşü veya ertesi sabah beklenmez. 112, ani ve ağır durumda geçerlidir. Bu sayfa evde düzeltme tarifi vermez.",
          "Etkinin birkaç gün gecikmesi, tek başına yan etki sayılmaz. Kas yanıtı oturmadan ek doz istemek, fazla gevşeme riskini büyütür. Ek doz ancak kontrol değerlendirmesinde konuşulur. Başka bir ilde yapılmış uygulama için bu yazı uzaktan düzeltme sunmaz. Uygulamayı yapan hekime, ona ulaşılamıyorsa bir hekime başvurulur.",
        ],
      },
      {
        id: "yalova",
        title: "Yalova'da hazırlık ve izlem nerede netleşir?",
        paragraphs: [
          `Değerlendirme ${adres} adresindeki muayenehanede randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. İlaç listesi, mimik muayenesi ve çıkış talimatı yüz yüze netleşir. Telefonla doz veya süre sözü verilmez. Çınarcık veya Termal yolundan gelenlerde kontrol günü, işlem gününe yapıştırılmayabilir.`,
          "12 Kasım 2025 tarihli tanıtım yönetmeliği, sonuç vaadi ve üstünlük iddiasını bu metnin dışına iter. Öncesi ve sonrası bakımın dürüst çerçevesi bu sınırın içindedir: hazırlık öyküyle başlar, sonrası bakım hekim talimatıyla yürür, tekrar kararı yeni bir muayeneye bağlıdır. İkinci görüş hakkı saklıdır.",
          "İşlem sonrası daha dar bir bakım özeti, sitedeki ilgili yazıda ayrıca durur. Bu sayfa ise hazırlık ile bakımı aynı süreçte tutar. Kan sulandırıcı, yakın zamanda geçirilmiş yüz işlemi veya gerçekçi olmayan beklenti varsa randevu ertelenebilir. Adres kaydı Fevzi Çakmak Mahallesi Bora Sokak No:17/A'dır. Nefes darlığı veya hızla yayılan döküntü olursa not beklenmeden acil yardım istenir.",
        ],
      },
    ],
    sources: [kaynak.aadPrep, kaynak.aadFaq, kaynak.fdaToxin, kaynak.tanitim],
    faqs: [
      {
        question: "İşlemden önce ilaçlar kesilir mi?",
        answer:
          "Kendiliğinden kesilmez. Kanamayı etkileyen ilaç, takviye ve bitkisel ürün hekime söylenir. Karar ilgili hekimle birlikte verilir.",
      },
      {
        question: "Gebelikte botulinum toksini uygulanır mı?",
        answer:
          "Gebelik ve emzirme döneminde işlem rutin bir seçenek olarak sunulmaz. Güvenlik belirsizliği işlem öncesi konuşulur.",
      },
      {
        question: "İşlem sonrası yüze masaj yapılır mı?",
        answer:
          "İlk saatlerde ovuşturma ve bastırarak masaj önerilmez. Ürünün komşu kasa yayılması istenmez. Talimat hekimden gelir.",
      },
      {
        question: "Aynı gün spor yapılır mı?",
        answer:
          "Ağır efor, sauna ve ters duruş genellikle ertelenir. Size söylenen süre, genel listelerin önündedir.",
      },
      {
        question: "Etki hemen görünmezse ek doz gerekir mi?",
        answer:
          "Hayır. Kas yanıtı günler sürebilir. Ek doz ancak kontrol değerlendirmesinde konuşulur.",
      },
      {
        question: "Bu sayfa kişisel bakım listesi midir?",
        answer:
          "Hayır. Sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Kişisel talimat muayene ve işlem çıkışında verilir.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/botoks`, title: "Botulinum Toksini Uygulaması" },
      {
        href: `${blog}/yazilar/botulinum-toksini-sonrasi-dikkat/`,
        title: "Botulinum Toksini Uygulaması Sonrası Nelere Dikkat Edilir?",
      },
      {
        href: `${blog}/yazilar/botulinum-toksini-etkisi-ne-kadar-surer/`,
        title: "Botulinum Toksini Uygulamasının Etkisi Ne Kadar Sürer?",
      },
      {
        href: `${blog}/yazilar/botoks-kimler-icin-uygundur/`,
        title: "Botulinum Toksini Uygulaması Kimler İçin Uygundur?",
      },
    ],
  }),
  sayfa({
    slug: "hyaluronik-asit-dolgu-mezoterapi-farki",
    metaTitle: "Dolgu ve Mezoterapi Farkı",
    title: "Hyaluronik Asit Dolgu ile Mezoterapi Arasındaki Fark Nedir?",
    description:
      "Hyaluronik asit dolgu hacim ve kontura, mezoterapi ise cilt kalitesi veya saç desteğine yönelik ayrı yaklaşımlardır. Hekim değerlendirmesinde nelere bakıldığı anlatılır. Bu metin genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    keywords: [
      "hyaluronik asit dolgu mezoterapi farkı",
      "dolgu mu mezoterapi mi",
      "mezoterapi nedir",
      "dolgu hekim değerlendirmesi",
    ],
    introduction: [
      "Hyaluronik asit dolgu ile mezoterapi, aynı iğne başlığı altında toplanamaz. Dolgu, seçilmiş bölgelerde hacim ve kontur desteği için konuşulur. Mezoterapi ise yüz veya saçlı deriye, daha yüzeysel ve çok noktalı bir yaklaşım olarak ayrı değerlendirilir. İkisinde de hyaluronik asit adı geçebilir; bu ad, işlemleri eşitlemez.",
      "Kişi 'cildim mat, hangisi gerekir' diye sorduğunda önce şikâyetin hacim mi, kalite mi, yoksa saç dökülmesi mi olduğu ayrılır. Yanlış araç, yüzü şişirmeden sorunu yerinde bırakabilir. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Karar, hekim muayenesinden sonra konuşulur.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz yumuşak dokusu veya saçlı deri; bölge işleme göre ayrılır",
      howPerformed:
        "Hekim muayenesi ve bilgilendirilmiş onam sonrasında, seçilen bölgeye uygulanan tıbbi bir işlemdir. Evde dolgu veya mezoterapi anlatılmaz.",
      preparation:
        "Şikâyetin türü, eski ürün kaydı, alerji, enfeksiyon, ilaç ve gebelik durumu sorulur. İçerik açıklanmadan onam tamamlanmış sayılmaz.",
      followup:
        "Şişlik, morarma ve nadir uyarı bulguları işleme göre anlatılır. Renk değişikliği veya artan ağrı beklenmeden bildirilir.",
      contraindication:
        "Aktif enfeksiyon, ağır alerji, gebelik ve emzirmede estetik dolgu veya mezoterapi rutin seçenek olarak sunulmaz.",
    },
    sections: [
      {
        id: "dolgu-nedir",
        title: "Hyaluronik asit dolgu neyi hedefler?",
        paragraphs: [
          "Amerikan Gıda ve İlaç Dairesi, yumuşak doku dolgularını yüz ve el sırtında belirli kullanımlar için onaylanmış tıbbi cihaz olarak tanımlar. Hyaluronik asit içeren dolgular emilebilir grupta yer alır. Etkinin süresi maddeye ve bölgeye göre değişir; bu sayfa ay sayısı kilitlemez. Amaç, kaybolan desteği ölçülü biçimde konuşmaktır. Yüze yabancı bir maske eklemek değildir.",
          "PMID 23467280 numaralı derleme, hyaluronik asidin cilt yaşlanmasındaki su tutma rolünü anlatır. Bu molekül bilgisi, her dolgunun aynı çapraz bağa, aynı derinliğe ve aynı riske sahip olduğunu göstermez. Dudak, yanak, çene ve göz altı ayrı anatomi taşır. Daire, damar içine kaçma halinde doku hasarı, görme değişikliği ve inme gibi ciddi olayları kamu metninde sayar. Bu risk, işlem adının dolgu olmasıyla kaybolmaz.",
          "Dolgu, kırışıklığın her türünü silmez. Mimik kaynaklı bir çizgi botulinum toksini değerlendirmesine, sarkma ise başka bir plana ait olabilir. Amerikan Dermatoloji Akademisi, dolgu öncesinde alerji, kanama eğilimi, uçuk öyküsü ve önceki estetik işlemlerin söylenmesini ister. Bilinmeyen eski bir madde üzerine yeni ürün eklemek güvenli kabul edilmez.",
        ],
      },
      {
        id: "mezoterapi-nedir",
        title: "Mezoterapi dolgudan nasıl ayrılır?",
        paragraphs: [
          "Mezoterapi, tek bir dolgu kütlesi yerleştirmek değildir. Yüzde genellikle daha yüzeysel, çok sayıda küçük girişle konuşulan bir yaklaşımdır. Saçlı deride ise amaç cilt kalitesi değil, dökülme desteğidir. Yüz mezoterapisi ile saç mezoterapisi aynı karışım, aynı derinlik ve aynı uygunluk ölçütünü paylaşmaz.",
          "PMID 34516073 numaralı güncelleme derlemesi, yüz gençleştirme amaçlı mezoterapinin kanıtının hâlâ yetersiz olduğunu ve rutin uygulama için temkin gerektiğini yazar. Bu, mezoterapinin hiç konuşulamayacağı anlamına gelmez. Konuşulabilir olması, dolgunun yerine geçtiği anlamına da gelmez. Kanıt düzeyi abartılmaz. Kişi bu belirsizliği bilerek karar vermelidir.",
          "Karışım içeriği kişiye açıklanır. Vitamin, hyaluronik asit veya başka bir madde adı tek başına güvenlik belgesi değildir. Alerji, gebelik, emzirme ve aktif enfeksiyon planı durdurabilir. Mezoterapi, kilo yönetimi veya leke silme yöntemi olarak sunulmaz. Bu iddialar tanıtım diline kayar ve bu metinde yer almaz.",
        ],
      },
      {
        id: "hekim-neye-bakar",
        title: "Hekim değerlendirmesinde nelere bakılır?",
        paragraphs: [
          "İlk bakılan şey, kişinin rahatsız olduğu görünümün adıdır. Elmacık desteğinin azalması hacim sorusudur. Matlık, ince kırışıklık ve nem görünümü daha çok cilt kalitesi sorusudur. Saçta seyrelme ise ayrı bir öykü ister: demir, tiroit, ilaç ve dökülme tipi araştırılmadan işlem seçilmez. Aynı yüzde hem hacim hem kalite konuşulabilir; bu, iki işlemin aynı gün yapılacağı anlamına gelmez.",
          "Cilt kalınlığı, ışık altındaki gölge, asimetri, uçuk eğilimi, diş veya sinüs enfeksiyonu ve eski dolgu kaydı birlikte okunur. Göz çevresi ve burun, dudaktan daha dar bir damar komşuluğu taşır. Bu bölgeler talep üzerine otomatik açılmaz. Daire, lisanslı ve deneyimli bir hekim seçilmesini, ürünün kullanım alanının sorulmasını ve erken uyarıda acil başvuru gerektiğini belirtir.",
          "PMID 37038447 numaralı sistematik derleme, enjekte edilen hyaluronik asidin cilt kalitesi üzerindeki etkisini özetler; her formülün, her derinliğin ve her kişinin aynı yanıtı verdiğini söylemez. Hekim, dolgu mu yoksa mezoterapi mi konuşulacağını bu belirsizlikle birlikte tartar. Uygun bulunmayan talep reddedilebilir. İkinci görüş hakkı saklıdır.",
        ],
      },
      {
        id: "ayni-gun",
        title: "Aynı gün iki işlem konuşulur mu?",
        paragraphs: [
          "Aynı gün hem dolgu hem mezoterapi otomatik paket değildir. İğne yükü, şişlik, kanama eğilimi ve izlem kapasitesi birlikte düşünülür. Yüzde taze bir dolgu varken aynı bölgeye çok noktalı giriş eklemek, ödemi ve enfeksiyon kapısını büyütebilir. Sıra ve ara, muayenede konuşulur.",
          "Saç mezoterapisi ile yüz dolgusu aynı randevuya sıkıştırıldığında kişi yorgun düşebilir. Kanama eğilimi olan ilaç kullanan kişide morarma riski ayrıca artar. İlaç estetik randevu için gizlenmez ve hekim sormadan kesilmez. Sosyal olay öncesi acele randevu, şişlik payı bırakmadan kabul edilmemelidir.",
          "Akademi, dolgu sonrası ağır eforun genellikle ertesi güne bırakılmasını, güneş ve solaryumdan kaçınılmasını ve hekim söylemedikçe bölgeye dokunulmamasını hatırlatır. Mezoterapi sonrası bakım da giriş yerleri kapanana kadar benzer bir sakinlik ister. Saat ve gün sayısı bu sayfada kilitlenmez; çıkış notu genel çerçevenin önüne geçer.",
        ],
      },
      {
        id: "risk",
        title: "Olası etkiler neden ayrı anlatılır?",
        paragraphs: [
          "Dolguda sık konuşulanlar morarma, şişlik, hassasiyet ve kısa süreli asimetridir. Daha seyrek olanlar enfeksiyon, nodül ve damar tıkanıklığına bağlı doku hasarıdır. Ağrıyla birlikte solukluk, mor-mavi ağsı renk veya görme değişikliği beklenen ödem değildir. Bu tablo aynı gün değerlendirilir. Hyalüronidaz gibi müdahaleler yalnızca hekim kararıdır; evde uygulanmaz.",
          "Mezoterapide giriş yerinde kızarıklık, küçük morluk ve geçici hassasiyet görülebilir. Yaygın şişlik, ateş veya akıntı beklenmez. Karışım alerjisi ayrıca sorulur. Her iki işlemde de 'hiç iz kalmaz' cümlesi kurulmaz. Sıklık bu sayfada oran olarak yazılmaz.",
          "Geç dönemde başlayan şişlik, sertlik veya kızarıklık işlem gününün ödemi değildir. Kendi kendine eritici, kortizon veya sert masaj denenmez. Diş işlemi, ağız çevresine yeni dolgu ile çakışabilir. Diş hekimine yeni uygulama söylenir. Bu not korkutmak için değil, kişinin seçebilmesi içindir.",
        ],
      },
      {
        id: "yalova",
        title: "Yalova'da bu ayrım nerede konuşulur?",
        paragraphs: [
          `Görüşme ${adres} adresinde randevu ile yapılır. Uzm. Dr. Yaşar Murat Çokay, şikâyetin hacim mi kalite mi olduğunu yüz yüze ayırır. Ürün kutusu, eski işlem yılı ve ilaç listesi masaya gelir. Telefonla 'dolgu mu mezoterapi mi' kararı kilitlenmez.`,
          "12 Kasım 2025 tarihli tanıtım yönetmeliği, karşılaştırmalı işlem görseli ve üstünlük iddiasını yasaklar. Bu sayfada bu unsurlar yoktur. Anlatılan şey, iki yaklaşımın farkı ve hekimin baktığı başlıklardır. Termal tarafından gelen kişi, kaplıca programını işlem gününe bağlamamalıdır. Isı ve havuz, taze giriş yeri için ayrıca konuşulur.",
          "Dolgu hizmet sayfası hacim planını, mezoterapi sayfası ise içerik ve bölge ayrımını taşır. Bu yazı ikisinin yerine geçmez. Başka kentte başlanmış belirsiz bir işlem üzerine ekleme yapılmayabilir. Kayıt yoksa ertelemek meşru bir karardır. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır.",
        ],
      },
    ],
    sources: [kaynak.fdaFillers, kaynak.ha, kaynak.meso, kaynak.tanitim],
    faqs: [
      {
        question: "Hyaluronik asit dolgu ile mezoterapi aynı işlem midir?",
        answer:
          "Değildir. Dolgu hacim ve kontura, mezoterapi ise bölgeye göre cilt kalitesi veya saç desteğine yönelik ayrı yaklaşımlardır.",
      },
      {
        question: "İkisinde de hyaluronik asit varsa fark kalır mı?",
        answer:
          "Kalır. Madde adı, derinlik, miktar, bölge ve hedef aynı işlem demek değildir. Seçim muayeneye aittir.",
      },
      {
        question: "Mat ciltte önce hangisi konuşulur?",
        answer:
          "Önce şikâyetin hacim mi kalite mi olduğu ayrılır. Matlık tek başına dolgu gerekçesi değildir.",
      },
      {
        question: "Aynı gün iki işlem yapılır mı?",
        answer:
          "Otomatik yapılmaz. İğne yükü, şişlik ve izlem birlikte değerlendirilir. Karar hekime aittir.",
      },
      {
        question: "Mezoterapi dolgunun yerine geçer mi?",
        answer:
          "Hacim eksikliği mezoterapi ile kapatılmaz. Yanlış araç seçimi muayenede konuşulur.",
      },
      {
        question: "Bu sayfa kişiye özel plan mıdır?",
        answer:
          "Değildir. Sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/dolgu`, title: "Dolgu ile Yüzde Hacimlendirme" },
      { href: `${clinic}/hizmetler/mezoterapi`, title: "Mezoterapi" },
      {
        href: `${blog}/yazilar/dolgu-kimlere-uygulanmaz/`,
        title: "Dolgu Uygulaması Kimlere Uygulanmaz?",
      },
      {
        href: `${blog}/yazilar/sac-dokulmesinde-mezoterapi-prp/`,
        title: "Saç Dökülmesinde Mezoterapi ve PRP",
      },
    ],
  }),
  sayfa({
    slug: "yuz-sac-prp-hazirlik-seans",
    metaTitle: "Yüz ve Saç PRP Hazırlık",
    title: "Yüz ve Saç PRP Uygulamasında Hazırlık ve Seans Aralığı Nasıl Konuşulur?",
    description:
      "Yüz ve saç PRP uygulamasında hazırlık, kan alma ve seans aralığı kişiye göre konuşulur. Sabit kür vaadi yoktur. Bu metin genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    keywords: [
      "yüz PRP hazırlık",
      "saç PRP seans aralığı",
      "PRP öncesi dikkat",
      "PRP kimlere uygulanmaz",
    ],
    introduction: [
      "Plateletten zengin plazma, yani PRP, kişinin kendi kanından ayrılan bir kısmın yüze veya saçlı deriye verilmesidir. Yüz uygulaması cilt kalitesi sorusuna, saç uygulaması ise dökülme desteğine aittir. Aynı kan ürünü adı, iki bölgeyi aynı plan yapmaz. Hazırlık, seans aralığı ve izlem bu yüzden ayrı konuşulur.",
      "Saçta kaç seans sorusu, dökülmenin nedeni bilinmeden kilitlenemez. Yüzde ise leke, aktif akne veya yakın zamanda geçirilmiş lazer, takvimi değiştirebilir. Bu sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Sabit kür, paket veya sonuç sözü içermez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz cildi veya saçlı deri",
      howPerformed:
        "Kan alma ve ayırma işleminden sonra, hekim uygun bulursa yüze veya saçlı deriye uygulanır. Evde kan ürünü hazırlanmaz. Başkasının kanı kullanılmaz.",
      preparation:
        "İlaç, trombosit öyküsü, enfeksiyon, gebelik ve bölgeye özgü nedenler seans sayısından önce sorulur. Aç ve uykusuz gelinmemesi konuşulur.",
      followup:
        "Seans aralığı yanıt, tahammül ve laboratuvar bulgusuna göre konuşulur. Ateş, akıntı veya yaygın şişlik aynı gün bildirilir.",
      contraindication:
        "Trombosit düşüklüğü, aktif enfeksiyon, bazı kan hastalıkları ve gebelikte PRP ertelenir.",
    },
    sections: [
      {
        id: "yuz-sac",
        title: "Yüz PRP ile saç PRP neden ayrı okunur?",
        paragraphs: [
          "PMID 29457008 numaralı derleme, PRP'yi kişinin kendi kanından elde edilen, platelet yoğunluğu taban değerin üzerinde olan bir plazma kısmı olarak tanımlar. Aynı metin, dermatolojide yara bakımı, skar ve saç dökülmesi gibi farklı başlıkların aynı ürün adıyla anıldığını gösterir. Bu ortak ad, yüzdeki ince kırışıklık ile saçlı derideki seyrelmenin aynı hedef olduğunu söylemez.",
          "Yüzde hekim cilt kalınlığı, leke eğilimi, akne, uçuk ve önceki lazer veya dolguyu okur. Saçta ise dökülmenin tipi, çekme testi, demir, tiroit ve ilaç öyküsü öne çıkar. Yüz için planlanan bir seans, saç dökülmesini tedavi etmiş sayılmaz. Saç için yapılan bir uygulama da yüzdeki hacim kaybını kapatmaz.",
          "PMID 38557322 numaralı şemsiye derleme, yüz gençleştirmede PRP kanıtının sistematik derlemeler düzeyinde yetersiz kaldığını ve bağlayıcı bir yargı için veri olmadığını yazar. Bu belirsizlik saklanmaz. Amerikan Dermatoloji Akademisi, saç dökülmesinde önce nedenin bulunmasını, bazı kişilerde işlemin hiç gerekmeyebileceğini belirtir. Neden ayrılmadan PRP ilk kapı olamaz.",
        ],
      },
      {
        id: "hazirlik",
        title: "İşlemden önce hangi hazırlık konuşulur?",
        paragraphs: [
          "PRP, kan alma ile başlar. Aç ve uykusuz gelmek bayılma ihtimalini artırır. Kan sulandırıcı, aspirin benzeri ilaçlar ve platelet işlevini değiştiren takviyeler listeye yazılır. İlaç, estetik veya saç randevusu için gizlenmez ve hekim sormadan kesilmez. Bitkisel ürünler de söylenir.",
          "Aktif sivilce, uçuk, saçlı deri enfeksiyonu veya yaygın egzama varken giriş yerleri enfeksiyon kapısı olabilir. Yakın zamanda geçirilmiş yüz işlemi, boya veya peeling takvimi değiştirir. Gebelikte yüz veya saç için PRP rutin bir seçenek olarak sunulmaz. Emzirme de ayrıca sorulur. Karar tek cümlelik yasak listesiyle değil, öyküyle verilir.",
          "Saç dökülmesinde laboratuvar gerekebilir. Demir eksikliği veya tiroit bozukluğu dururken enjeksiyon o eksiği kapatmaz. Cochrane'in kadın tipi dökülme derlemesi, incelenen müdahalelerin kanıt düzeyinin başlık başlık değiştiğini gösterir. Bu, seans sayısının bilimde kilitli olmadığı anlamına gelir. Aynı gün hem kapsamlı tetkik hem kan alma her zaman uygun olmayabilir; plan iki zamana bölünebilir.",
        ],
      },
      {
        id: "seans",
        title: "Seans aralığı neden kişide değişir?",
        paragraphs: [
          "Kanın platelet içeriği, saçlı derinin durumu, yüzdeki tahammül ve dökülmenin hızı aynı değildir. Bir kişide birkaç görüşme konuşulurken diğerinde hiç uygulanmaması mümkün olmalıdır. Sayı, satış paketinden değil bulgudan çıkar. Akademi'nin saç sayfasında tekrar aralığına dair genel bir çerçeve geçer; bu çerçeve herkese kilitlenen bir takvim değildir. Bu sayfa da kilitlemez.",
          "Yanıt, ikinci seanstan önce ayna ile ilan edilmez. Saç döngüsü aylar sürer. Yüzde ise erken şişlik, kalıcı kalite değişimi diye okunmaz. Erken fotoğraf, yeni çıkan teli veya gerçek cilt dokusunu değil ışığı gösterebilir. İzlem, sonuç vaadi taşımaz.",
          "Aralık uzarsa bu, başarısızlık ilanı değildir. Laboratuvar, enfeksiyon veya kişinin toparlanması aralığı açabilir. Aralık kısaltılmak isteniyorsa gerekçe tahammül ve bulgudur; acele değildir. Aynı haftaya yüz lazeri, dolgu veya yoğun peeling eklemek izlemi karıştırabilir. Sıra muayenede konuşulur.",
        ],
      },
      {
        id: "gun",
        title: "Seans günü ve sonrasında nelere dikkat edilir?",
        paragraphs: [
          "Saçlı deride aynı gün sert yıkama, havuz, sauna ve boya genellikle ertelenir. Yüzde ise giriş yerleri kapanmadan bastırarak makyaj, havuz ve yoğun spor ayrı konuşulur. Giriş yerleri açıkken kirli tarak, paylaşılan bone veya ortak makyaj fırçası enfeksiyon kapısıdır. Ağrı ve küçük nokta kanamaları görülebilir.",
          "Yaygın şişlik, ateş, akıntı veya giderek artan kızarıklık beklenmez. Böyle bir tabloda evde antibiyotik başlanmaz; hekime veya acil servise başvurulur. Baş ağrısı tek başına panik nedeni olmayabilir; ateş ve halsizlikle birleşirse beklenmez. Termal kaplıca, deniz veya hamam programı seans çıkışına eklenmemelidir.",
          "Başkasının kanı kullanılmaz. Cihazın kapalı sistem olup olmadığı işlem öncesi anlatılır. Kişi, kendi kanının alındığını ve ayrıldığını görme ve sorma hakkına sahiptir. Anlaşılmayan bir onam, onam değildir. Çıkış notu, bu genel metnin önüne geçer.",
        ],
      },
      {
        id: "kimlere",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Trombosit sayısı düşük olan, aktif yüz veya saçlı deri enfeksiyonu bulunan ve bazı kan hastalıkları olan kişilerde PRP ertelenir. Kontrolsüz kanama eğilimi de seansı kapatabilir. Kanser tedavisi sırasında dökülme, onkoloji ekibi olmadan eklenmez. Çocuklarda bu sayfa uygunluk iddiası taşımaz.",
          "Tamamen kapanmış bir saçlı deri alanında olmayan kökten saç beklemek gerçekçi değildir. Yüzde ise belirgin sarkma veya hacim kaybını PRP ile gerilmiş gibi sunmak doğru dil değildir. Uygulanmayacak bölge açıkça söylenir. Gerçekçi olmayan beklenti, teknikten bağımsız düş kırıklığı üretir.",
          "Bağışıklığı baskılayan ilaç kullanan kişide enfeksiyon eşiği yükselir. İlaç estetik randevu için bırakılmaz; ilgili hekime sorulur. Yakın zamanda bayılma öyküsü olan kişide kan alma ayrıca planlanır. İşlem, acil müdahale imkânı olmayan bir ortamda yapılmaz.",
        ],
      },
      {
        id: "yalova",
        title: "Yalova'da hazırlık ve aralık nerede konuşulur?",
        paragraphs: [
          `Değerlendirme ${adres} adresinde randevu ile yapılır. Uzm. Dr. Yaşar Murat Çokay, yüz mü saç mı sorusunu ayırdıktan sonra hazırlığı konuşur. Saçta önce dökülmenin öyküsü, gerekirse tetkik, en son uygunsa PRP gelir. Seans paketi peşin kilitlenmez.`,
          "Saçta kaç seans sorusu, ilgili yazıda ayrıca durur. Bu sayfa o yazının yerine geçmez; yüz ve saç hazırlığını aynı süreçte tutar. Uzak ilçeden gelen kişi, laboratuvar için ayrı gün gerekebileceğini yol planına eklemelidir. Aynı güne hem uzun tetkik turu hem kan ürünü sıkıştırmak bayılma riskini büyütebilir.",
          "12 Kasım 2025 tarihli tanıtım yönetmeliği, sonuç vaadini yasaklar. PRP için dürüst cümle şudur: katkı kişiye ve nedene göre değişebilir; sabit takvim yoktur; karar muayeneden çıkar. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır. Ateş veya akıntı olursa yolculuk tamamlanmadan yardım istenir.",
        ],
      },
    ],
    sources: [kaynak.prp, kaynak.aadHair, kaynak.cochraneHair, kaynak.tanitim],
    faqs: [
      {
        question: "Yüz PRP ile saç PRP aynı hazırlık mıdır?",
        answer:
          "Kan alma ortak olabilir. Bölge, neden araştırması ve sonrası bakım ayrıdır. Aynı seans iki hedefi birden kapatmaz.",
      },
      {
        question: "PRP için sabit seans aralığı var mıdır?",
        answer:
          "Yoktur. Aralık yanıt, tahammül ve laboratuvar bulgusuna göre konuşulur. Paket kilidi kurulmaz.",
      },
      {
        question: "Demir eksikliğinde PRP ilk adım mıdır?",
        answer:
          "Hayır. Eksik bir neden düzeltilmeden enjeksiyon o nedenin yerine geçmez.",
      },
      {
        question: "İşlemden önce ilaç kesilir mi?",
        answer:
          "Kendiliğinden kesilmez. Platelet işlevini etkileyen ilaç ve takviye hekime söylenir.",
      },
      {
        question: "Başkasının plazması kullanılır mı?",
        answer:
          "Hayır. PRP, işlemin yapıldığı kişinin kendi kanından hazırlanır.",
      },
      {
        question: "Bu sayfa kişisel seans sayısı verir mi?",
        answer:
          "Vermez. Sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/sac-dokulmesi-tedavisi`, title: "Saç Dökülmesi Tedavisi" },
      { href: `${clinic}/hizmetler/mezoterapi`, title: "Mezoterapi" },
      {
        href: `${blog}/yazilar/sacta-prp-kac-seans/`,
        title: "Saçta PRP Uygulaması Kaç Seans Planlanır?",
      },
      {
        href: `${blog}/yazilar/sac-dokulmesinde-mezoterapi-prp/`,
        title: "Saç Dökülmesinde Mezoterapi ve PRP",
      },
    ],
  }),
  sayfa({
    slug: "yalovada-medikal-estetik-getat-10-soru",
    metaTitle: "Yalova Görüşmesi İçin 10 Soru",
    title: "Yalova'da Medikal Estetik ve GETAT Görüşmesine Hazırlanırken Hangi 10 Soru Sorulabilir?",
    description:
      "Yalova'da medikal estetik ve GETAT görüşmesine hazırlanırken sorulabilecek 10 soru. Amaç bilgilendirilmiş onamdır. Bu metin genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez.",
    keywords: [
      "Yalova medikal estetik soruları",
      "GETAT görüşmesi soruları",
      "hekim değerlendirmesi soruları",
      "bilgilendirilmiş onam",
    ],
    introduction: [
      "Medikal estetik veya GETAT görüşmesine gitmeden önce soru hazırlamak, işlemi hızlandırmak için değil, sınırı anlamak içindir. Kim uygulayacak, hangi yöntem konuşulacak, hangi ilaç planı değiştirecek ve acil durumda kime ulaşılacak soruları, onamın parçasıdır. Cevabı anlaşılmayan bir görüşme, karar için yeterli sayılmaz.",
      "Bu sayfa Yalova Merkez'deki okura on soruluk bir çerçeve sunar. Sorular reklam karşılaştırması değildir. 12 Kasım 2025 tarihli tanıtım yönetmeliği, üstünlük iddiasını bu dilin dışına iter. Metin genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Kişisel plan, hekim değerlendirmesinden sonra konuşulur.",
    ],
    procedure: {
      procedureType: "https://schema.org/MedicalProcedure",
      bodyLocation: "Yüz, saçlı deri veya GETAT uygulamasına göre değişen bölge",
      howPerformed:
        "Görüşme öykü, muayene ve bilgilendirilmiş onam sırasıyla yürür. Uygulama ancak uygunluk konuşulduktan sonra planlanır. Evde işlem anlatılmaz.",
      preparation:
        "İlaç listesi, önceki işlemler, gebelik durumu ve beklenti görüşmeye getirilir. GETAT ile medikal estetik otomatik birleştirilmez.",
      followup:
        "İzlem yolu, acil uyarı ve kontrol ihtiyacı işlem öncesinde sorulur. Anlaşılmayan nokta yeniden sorulabilir.",
      contraindication:
        "Gebelik, aktif enfeksiyon, kanama eğilimi ve ilgili yönetmelikteki dışlama başlıklarında işlem ertelenebilir.",
    },
    sections: [
      {
        id: "kim-uygular",
        title: "Uygulamayı kim yapacak ve yetki nasıl sorulur?",
        paragraphs: [
          "İlk tema yetkidir. Kişi, iğneyi veya GETAT uygulamasını kimin yapacağını, hekimin o sırada nerede olacağını ve ortamın tıbbi niteliğini sorabilir. Amerikan Dermatoloji Akademisi, botulinum toksini ve dolgu gibi işlemlerin tıbbi bilgi gerektirdiğini ve görüşmede soru sormanın bilgilendirilmiş kararın parçası olduğunu yazar. Salon, ev veya yetkisiz ortam bu çerçevenin dışındadır.",
          "GETAT için 2014 tarihli yönetmelik, uygulamanın yetkili sağlık ortamında ve kayıt altında yapılmasını çerçeveler. Geleneksel kullanım öyküsü, yetki ve hijyen şartını kaldırmaz. Kişi, uygulayıcının hekimliğini ve birimin niteliğini sorma hakkına sahiptir. Bu soru, başka bir merkezi kötülemek için değil, kendi güvenliği içindir.",
          "Aynı seansta birden fazla kişi veya birden fazla yöntem dayatılıyorsa bu da sorulur. Yük, tahammül ve izlem kapasitesi birlikte düşünülür. Yalova dışından gelen kişide yol yorgunluğu da hesabın parçasıdır. Randevu, dönüşü rahat bir saate konabilir; bu bir sonuç iddiası değil, izlem notudur.",
        ],
      },
      {
        id: "yontem",
        title: "Medikal estetikte yöntem ve ürün nasıl sorulur?",
        paragraphs: [
          "İkinci tema, talebin doğru araca gidip gitmediğidir. Botulinum toksini kas hareketine, dolgu hacme, mezoterapi bölgeye göre cilt veya saç desteğine, lazer ise ayrı bir enerji planına aittir. 'Estetik iğne' diye tekilleştirmek, yanlış aracı gizler. Kişi, neden bu yöntemin konuşulduğunu ve hangi yöntemin konuşulmadığını sorabilir.",
          "Amerikan Gıda ve İlaç Dairesi, dolgu öncesinde ürünün kullanım alanının, risklerin ve hasta bilgisinin konuşulmasını ister. Ürün adı, içerik ve son kullanma bilgisi sorulabilir. Bilinmeyen eski bir dolgu üzerine yeni madde eklenip eklenmeyeceği de netleştirilir. Anlaşılmayan içerik, onamı yarım bırakır.",
          "Beklenti de bu temanın parçasıdır. Filtreli fotoğraf tıbbi hedef olamaz. Hekim, talebi olduğu gibi uygulamak zorunda değildir. Reddedilen bölge, ikna turuyla açılmaz. Kişi ikinci görüş alabilir. Bu hak, ilk görüşmeyi küçümsemek değildir.",
        ],
      },
      {
        id: "getat-sinir",
        title: "GETAT için hangi sınır sorulmalıdır?",
        paragraphs: [
          "Üçüncü tema, tamamlayıcı sözcüğünün anlamıdır. GETAT, kanıta dayalı tıbbın ve mevcut ilaç takibinin yerine geçmez. 'Yanında ve uygunsa' ile 'yerine' aynı cümle değildir. Tanısı konmuş bir hastalıkta ilgili hekimlik alanı ertelenemez. Kişi, önerilen uygulamanın mevcut tedavisini değiştirip değiştirmeyeceğini sorabilir.",
          "Kan sulandırıcı, anemi, enfeksiyon, gebelik veya bağışıklık baskılanması bazı GETAT uygulamalarını durdurur. Bu dışlama listesi korkutmak için değil, zarar vermemek için vardır. Kanıt düzeyinin sınırlı olduğu yöntemlerde bu sınır saklanmamalıdır. Kişi, sınırlı kanıtı bildikten sonra karar verebilmelidir.",
          "Medikal estetik ile GETAT aynı seansta otomatik birleştirilmez. Yüz enjeksiyonu ile hacamat veya ozon, ayrı uygunluk ölçütü taşır. Birlikte düşünülecekse güvenlik önce gelir. Aynı gün hem uzun yol hem birden fazla uygulama dayatılmayabilir. Çınarcık veya Termal hattından gelen kişi bunu randevu başında sorabilir.",
        ],
      },
      {
        id: "risk-izlem",
        title: "Risk, onam ve izlem nasıl sorulur?",
        paragraphs: [
          "Dördüncü tema güvenliktir. Olası etkiler, nadir ama ciddi uyarılar ve acil başvuru yolu işlem öncesinde sorulur. Dolgu için damar uyarısı, botulinum toksini için yutma veya nefes bulgusu, PRP için ateş ve akıntı ayrı cümlelerdir. Korkutmak için değil, seçebilsin diye anlatılır. 'Hiçbir şey olmaz' yanıtı yeterli bilgilendirme değildir.",
          "Onam metni okunmadan imzalanmaz. Anlaşılmayan madde yeniden sorulur. Kayıt, ürün kutusu ve sonraki kontrolün kime ait olduğu da netleşir. Gece ulaşamayacağınız bir saate riskli bir işlem sıkıştırılmamalıdır. İzlem, işlemin bittiği an değil sürecin parçasıdır.",
          "İlaç listesi bu temanın içinde kalır. Kanamayı veya bağışıklığı etkileyen ilaç gizlenmez. İlaç, randevu için kendiliğinden bırakılmaz. Gebelik planı, emzirme ve yakın zamanda geçirilmiş işlem de söylenir. Utanılacak ayrıntı yoktur. Eksik öykü, risk konuşmasını bozar.",
        ],
      },
      {
        id: "on-soru",
        title: "Görüşmede sorulabilecek 10 soru nelerdir?",
        paragraphs: [
          "Aşağıdaki liste ezberlenecek bir sınav değildir. Kişi kendi öyküsüne göre sırayı değiştirebilir, madde ekleyebilir veya bir soruyu sonraya bırakabilir. Amaç, hekimle ortak bir dil kurmaktır. Liste, tanı koydurmaz ve uygulama kararı vermez.",
          "Sorular, Yalova'daki bir görüşmede de başka bir kentteki görüşmede de geçerlidir. Yanıt, muayene bulgusuna göre değişir. Telefonla kilitlenen bir plan, bu listenin yerini tutmaz. İkinci görüş alınacaksa ilk görüşmedeki notlar saklanabilir.",
        ],
        bullets: [
          "Uygulamayı kim yapacak, yetkisi ve ortamın niteliği nedir?",
          "Bu talep için medikal estetik mi, GETAT mı, yoksa önce başka bir hekimlik alanı mı konuşulmalı?",
          "Kullanılacak ürün veya yöntemin adı, içeriği ve kullanım çerçevesi nedir?",
          "Hangi hastalık, ilaç, gebelik veya emzirme durumu planı değiştirir?",
          "Hangi bölgelerde veya durumlarda işlem konuşulmaz?",
          "Olası etkiler ve aynı gün bildirilmesi gereken uyarı bulguları nelerdir?",
          "İşlem sonrası kime, hangi yolla ve hangi saatlerde ulaşılır?",
          "GETAT, mevcut tanı ve ilaçların yerine mi geçiyor, yanında mı konuşuluyor?",
          "Kayıt, onam ve ürün bilgisi nasıl saklanır; kişi bunları görebilir mi?",
          "İşlemi erteleme ve ikinci görüş alma hakkı nasıl işler?",
        ],
      },
      {
        id: "yalova",
        title: "Yalova'da görüşme nerede ve nasıl planlanır?",
        paragraphs: [
          `Görüşme ${adres} adresinde randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Hizmet listesi klinik sitedeki hizmetler sayfasında, GETAT çerçevesi GETAT sayfasında, randevu yolu ise iletişim sayfasında durur. Bu yazı o sayfaların yerine geçmez; soru hazırlığı sunar.`,
          "Yalova Merkez, ilçe ve komşu il bağlantıları nedeniyle farklı yol süreleriyle çalışır. Sosyal olay öncesi acele işlem talebi, şişlik ve izlem payı bırakılmadan kabul edilmemelidir. Termal veya yaz sezonu yoğunluğu saati etkileyebilir. Güneş hasarı riski yüksek dönemde bazı cilt işlemleri ertelenebilir. Erteleme keyfi değil, güvenlik tedbiridir.",
          "12 Kasım 2025 tarihli tanıtım yönetmeliği, bu sayfanın dilini de bağlar. Paket ve üstünlük cümlesi yoktur. On soru, kişinin daha nitelikli soru sorması içindir. Karar metinden değil, muayeneden çıkar. Adres kaydı Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır. Anlaşılmayan bir onam yeniden sorulabilir.",
        ],
      },
    ],
    sources: [kaynak.tanitim, kaynak.getat, kaynak.aadPrep, kaynak.fdaFillers],
    faqs: [
      {
        question: "Görüşmeye gitmeden soru listesi hazırlamak gerekir mi?",
        answer:
          "Zorunlu değildir; ancak yetki, yöntem, risk ve izlem soruları bilgilendirilmiş onamı kolaylaştırır.",
      },
      {
        question: "GETAT, mevcut tedavinin yerine geçer mi?",
        answer:
          "Hayır. Tamamlayıcı yaklaşım, tanı ve ilaç takibinin yerine konmaz. Uygunsa yanında konuşulur.",
      },
      {
        question: "Medikal estetik ile GETAT aynı gün yapılır mı?",
        answer:
          "Otomatik yapılmaz. Her birinin kendi uygunluk ölçütü vardır. Birlikte düşünülecekse güvenlik önce gelir.",
      },
      {
        question: "Ürün içeriğini sormak uygun mudur?",
        answer:
          "Evet. Anlaşılmayan içerik veya onam, karar için yeterli sayılmaz.",
      },
      {
        question: "İkinci görüş alınabilir mi?",
        answer:
          "Alınabilir. İkinci görüş hakkı saklıdır. Bu sayfa başka bir hekimin planını kapatmaz.",
      },
      {
        question: "Bu 10 soru kişisel plan mıdır?",
        answer:
          "Değildir. Sayfa genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Plan muayeneden sonra konuşulur.",
      },
    ],
    outgoing: [
      { href: `${clinic}/getat`, title: "Geleneksel ve Tamamlayıcı Tıp" },
      { href: `${clinic}/hizmetler`, title: "Hizmetler" },
      { href: `${clinic}/iletisim`, title: "İletişim" },
      {
        href: `${blog}/rehberler/getat/`,
        title: "Geleneksel ve Tamamlayıcı Tıp Rehberi",
      },
    ],
  }),
];
