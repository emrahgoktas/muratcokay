import type { ClusterContent, ExternalSource } from "./types";

const clinic = "https://www.uzmdrmuratcokay.com.tr";
const blog = "https://www.yalovamedikalestetik.com.tr";
const adres = "Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA";
const updated = "2026-12-04";

const kaynak = {
  glabella: {
    title:
      "A multicenter, double-blind, randomized, placebo-controlled study of botulinum toxin type A for glabellar lines",
    publisher: "Journal of the American Academy of Dermatology / PMID 12063480",
    url: "https://pubmed.ncbi.nlm.nih.gov/12063480/",
  },
  consensus: {
    title: "Global Aesthetics Consensus: Botulinum Toxin Type A — evidence-based review",
    publisher: "Plastic and Reconstructive Surgery / PMID 26910696",
    url: "https://pubmed.ncbi.nlm.nih.gov/26910696/",
  },
  aadToxin: {
    title: "Botulinum toxin overview",
    publisher: "American Academy of Dermatology",
    url: "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview",
  },
  fdaFillers: {
    title: "Dermal Fillers (Soft Tissue Fillers)",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers",
  },
  ha: {
    title: "Hyaluronic acid: A key molecule in skin aging",
    publisher: "Dermato-Endocrinology / PMID 23467280",
    url: "https://pubmed.ncbi.nlm.nih.gov/23467280/",
  },
  tanitim: {
    title: "Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Yönetmeliği",
    publisher: "T.C. Resmî Gazete, 12.11.2025",
    url: "https://www.resmigazete.gov.tr/eskiler/2025/11/20251112-3.htm",
  },
  deontoloji: {
    title: "Tıbbi Deontoloji Tüzüğü",
    publisher: "T.C. mevzuat",
    url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4123&MevzuatTur=2&MevzuatTertip=3",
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

const cinarcik = {
  href: `${clinic}/bolgeler/cinarcik`,
  title: "Çınarcık'ta Medikal Estetik ve Bütüncül Sağlık Hizmeti",
};
const termal = {
  href: `${clinic}/bolgeler/termal`,
  title: "Termal'de Medikal Estetik ve Bütüncül Sağlık Hizmeti",
};

export const clusters: ClusterContent[] = [
  sayfa({
    slug: "botulinum-toksini-etkisi-ne-kadar-surer",
    metaTitle: "Botulinum Toksininde Etki Süresi",
    title: "Botulinum Toksini Uygulamasının Etkisi Ne Kadar Sürer?",
    description:
      "Botulinum toksini uygulamasının etkisi geçicidir ve kişiden kişiye değişir. Süre vaadi yoktur; değerlendirme hekime aittir.",
    keywords: [
      "botulinum toksini etkisi ne kadar sürer",
      "mimik çizgisi ne kadar sürer",
      "botulinum toksini geçici midir",
    ],
    introduction: [
      "Botulinum toksini uygulamasının etkisi kalıcı değildir; kas üzerindeki azalma zamanla geri döner ve bu dönüşün hızı kişiden kişiye değişir. Glabella çizgilerini inceleyen kontrollü çalışmalarda süre, sabit bir ay sözü olarak değil, geçici bir gözlem olarak raporlanmıştır.",
      "Aramalarda botoks diye geçen ifade bu cümlede bir kez anılır; sayfanın geri kalanı jenerik ad olan botulinum toksini uygulamasını kullanır. Marka adı yazılmaz. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz kasları, özellikle glabella ve alın bölgesi",
      howPerformed:
        "Hekim muayenesi ve bilgilendirilmiş rıza sonrasında, seçilen kaslara uygulanan tıbbi bir işlemdir. Evde uygulama anlatılmaz.",
      preparation:
        "İlaç listesi, nöromüsküler hastalık öyküsü, gebelik ve emzirme durumu ve önceki uygulamalar görüşmede sorulur.",
      followup:
        "Etkinin oturması ve azalması kişide izlenir. Süre kilidi veya tekrar tarihi vaadi kurulmaz.",
      contraindication:
        "Gebelik, emzirme, uygulama yerinde enfeksiyon ve bazı nöromüsküler hastalıklarda işlem konuşulmadan önce durulur.",
    },
    sections: [
      {
        id: "ne-zaman",
        title: "Etki ne zaman konuşulmaya başlar?",
        paragraphs: [
          "İşlem günü, çizginin kaybolduğu gün değildir. Kas gevşemesi saatler ve günler içinde oturur; ilk ayna bakışı bu yüzden karar ölçütü yapılmaz. Amerikan Dermatoloji Akademisi, botulinum toksini uygulamasını kırışıklık görünümüne yönelik geçici bir seçenek olarak anlatır ve sonucu kişiye bağlar.",
          "PMID 12063480 numaralı çok merkezli çalışmada glabella çizgileri plasebo ile karşılaştırılmıştır. Çalışma, etkinin her yüzde aynı takvime oturduğunu veya sürdüğünü söylemez. Okurun buradan çıkaracağı cümle şudur: ölçülen şey geçici bir görünüm değişikliğidir, kalıcı bir düzeltme değildir.",
        ],
      },
      {
        id: "neden-degisir",
        title: "Süre neden kişiden kişiye değişir?",
        paragraphs: [
          "Aynı ürün adı, aynı kas gücü anlamına gelmez. Alın, kaş arası ve göz çevresi farklı kas kitleleri taşır. Daha güçlü kasılan bir yüzde etkinin daha erken seyrelmesi şaşırtıcı değildir. Daha önce yapılmış uygulamalar, hedef çizginin derinliği ve kişinin metabolizması da aynı listeye girer.",
          "PMID 26910696 numaralı uzlaşı derlemesi, botulinum toksini tip A için kanıtı gözden geçirir; bir ay sayısı kilitlemez. Bu sayfa da kilitlemez. Üç ay, dört ay veya yaz boyu gibi cümleler reklam diline kaydığı için kullanılmaz. Konuşulabilir cümle, etkinin aylar ölçeğinde azaldığı ve bunun muayenede konuşulduğudur.",
        ],
      },
      {
        id: "azalinca",
        title: "Etki azalınca ne olur?",
        paragraphs: [
          "Etki azalınca çizgi, işlem öncesindeki kas alışkanlığına doğru geri dönebilir. Bu geri dönüş, işlemin bozulduğu anlamına gelmez; ilacın kas üzerindeki geçici etkisinin bittiğini gösterir. Yeni bir uygulama ancak yeni bir değerlendirmeden sonra konuşulur. Takvimden otomatik tekrar çıkmaz.",
          "Azalma döneminde asimetri, kaş pozisyonu veya beklenenden erken hareket fark edilirse bu, kendi kendine doz ayarı yapılacak bir durum değildir. Fotoğraf karşılaştırması da tıbbi karar yerine geçmez. Hekim, hareketli ve durağan yüzü birlikte okur.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Gebelik ve emzirme, uygulama yerinde aktif enfeksiyon ve bazı nöromüsküler hastalıklar işlemi durduran başlıklardandır. Liste kapalı değildir. Kan sulandırıcı kullanım, yakın zamanda geçirilmiş yüz işlemi veya gerçekçi olmayan beklenti de erteleme nedeni olabilir. Kesin dışlama muayene ile konur.",
          "Hiç mimik kalmasın beklentisi, süre sorusundan önce ele alınır. Böyle bir hedef, botulinum toksini uygulamasının anlatıldığı çalışmalardaki ölçümle örtüşmez. Uygun olmayan talep reddedilebilir. Ret, eksik hizmet değil güvenlik kararıdır.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Bildirilen etkiler arasında uygulama yerinde morarma, baş ağrısı, geçici kaş veya kapak pozisyonu değişikliği ve nadiren ilaca bağlı alerjik tepki vardır. Sıklık, doza, kas seçimine ve kişiye göre değişir; bu sayfa bir oran vermez. Şiddetli yutma güçlüğü, nefes darlığı veya yaygın döküntü acil başvuruyu gerektirir.",
          "Göz kapağı düşüklüğü gibi istenmeyen kas etkileri, komşu kasa yayılımla ilişkilendirilmiştir. Bu risk, doğru ellerde sıfır diye kapatılmaz. İşlem öncesi anlatılır. Evde masajla düzeltmeye çalışmak yayılımı artırabilir; talimat hekimden gelir.",
        ],
      },
      {
        id: "yalova",
        title: "Yalova'da bu süre nasıl konuşulur?",
        paragraphs: [
          `Değerlendirme ${adres} adresindeki muayenehanede randevu ile yapılır. Hekim Uzm. Dr. Yaşar Murat Çokay'dır. Süre, yüz hareketi görüldükten sonra konuşulur; telefonla ay sözü verilmez. Çınarcık sahilinden gelenlerde yaz trafiği, kontrol gününü işlem gününe yapıştırmamayı gerektirebilir.`,
          "12 Kasım 2025 tarihli tanıtım yönetmeliği, sonuç vaadi ve üstünlük iddiasını bu metnin dışına iter. Süre sorusunun dürüst yanıtı bu sınırın içindedir: etki geçicidir, takvim kişiye aittir, tekrar kararı yeni bir muayeneye bağlıdır. İkinci görüş hakkı saklıdır; bu yazı başka bir hekimin planını kapatmaz.",
          "Kontrol günü, etkinin oturduğu haftaya denk gelecek biçimde konuşulabilir; bu bir zorunlu paket değildir. Kas hareketi beklenenden erken dönerse veya bir kapak asimetrisi kalırsa ara görüşme öne alınır. Erken dönüş, dozun kendiliğinden artırılacağı anlamına gelmez. Çınarcık yolundaki hafta sonu yoğunluğu, kontrol saatini Cuma akşamına sıkıştırmamayı gerektirir. Muayenehane kaydı Fevzi Çakmak Mahallesi Bora Sokak No:17/A adresindedir ve randevu olmadan süre tahmini yapılmaz.",
          "Kasın yeniden hareketlenmesi, uygulamanın işe yaramadığı anlamına gelmez. Glabella çalışmalarında ölçülen şey, çizginin belirli bir günde hâlâ yumuşamış olup olmadığıdır; bu ölçüm bir sonraki randevunun otomatik tarihi değildir. Alın kası ile göz çevresi aynı hızda dönmeyebilir. Kişi, iki bölgeyi tek takvim sanıp erken ek doz isterse komşu kasın fazla gevşemesi konuşulur. Bu nedenle süre sorusu, hangi kasın hedeflendiği bilinmeden cevaplanmaz.",
        ],
      },
    ],
    sources: [kaynak.glabella, kaynak.consensus, kaynak.aadToxin, kaynak.tanitim],
    faqs: [
      {
        question: "Botulinum toksini uygulaması kalıcı mıdır?",
        answer:
          "Hayır. Kas üzerindeki etki geçicidir ve zamanla azalır. Kalıcı çözüm ifadesi kullanılmaz.",
      },
      {
        question: "Herkeste aynı ay sayısı mı geçerlidir?",
        answer:
          "Hayır. Kas gücü, uygulama bölgesi ve kişisel etkenler süreyi değiştirir. Sabit ay vaadi yoktur.",
      },
      {
        question: "Etki işlem günü mü görülür?",
        answer:
          "Genellikle hayır. Kas etkisi günler içinde oturur. İlk saatler karar ölçütü yapılmaz.",
      },
      {
        question: "Etki azalınca otomatik tekrar yapılır mı?",
        answer:
          "Yapılmaz. Yeni uygulama ancak yeni bir hekim değerlendirmesinden sonra konuşulur.",
      },
      {
        question: "Kimlerde işlem ertelenir?",
        answer:
          "Gebelik, emzirme, uygulama yerinde enfeksiyon ve bazı nöromüsküler hastalıklarda işlem ertelenir veya yapılmaz. Karar muayeneye aittir.",
      },
      {
        question: "Bu sayfa kişisel süre tahmini verir mi?",
        answer:
          "Vermez. Sayfa genel bilgilendirmedir; süre yüz yüze değerlendirmede konuşulur.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/botoks`, title: "Botulinum Toksini Uygulaması" },
      {
        href: `${blog}/yazilar/botulinum-toksini-sonrasi-dikkat/`,
        title: "Botulinum Toksini Uygulaması Sonrası Nelere Dikkat Edilir?",
      },
      cinarcik,
    ],
  }),
  sayfa({
    slug: "botulinum-toksini-sonrasi-dikkat",
    metaTitle: "Botulinum Sonrası Dikkat Edilecekler",
    title: "Botulinum Toksini Uygulaması Sonrası Nelere Dikkat Edilir?",
    description:
      "Botulinum toksini uygulaması sonrası ovuşturma, spor ve erken ayna kararı hakkında genel bilgi. Kişisel talimat hekimden gelir.",
    keywords: [
      "botulinum toksini sonrası",
      "botulinum toksini sonrası spor",
      "botulinum toksini morarma",
    ],
    introduction: [
      "Botulinum toksini uygulamasından sonraki ilk saatlerde amaç, ilacın hedeflenen kasta kalmasına yardım edecek sakin bir dönem bırakmaktır. Bu, herkese aynı yasak listesi dayatmak değildir; ovuşturma, yoğun eğilme ve ağır efor gibi hareketlerin neden ertelendiğini anlatmaktır.",
      "Sonraki günlerde morarma, baş ağrısı veya asimetri görülebilir. Hangisinin beklenen bir iz, hangisinin haber verilmesi gereken bir bulgu olduğu işlem öncesinde konuşulur. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz",
      preparation:
        "Kanamayı etkileyen ilaçlar, takviyeler ve aynı bölgeye yeni yapılmış işlemler gizlenmeden söylenir.",
      followup:
        "İşlem günü ovuşturma ve ağır efor genellikle ertelenir. Erken uyarı bulgusu beklenmeden hekime sorulur.",
      contraindication:
        "Aktif cilt enfeksiyonu, gebelik, emzirme ve bazı nöromüsküler tablolarda işlem sonrası değil, işlem öncesi durulur.",
    },
    sections: [
      {
        id: "ilk-saatler",
        title: "İlk saatlerde neden ovuşturulmaz?",
        paragraphs: [
          "İğne yerini ovmak, makyajla bastırmak veya sıkı bir bant takmak, henüz dağılmamış ürünü komşu kaslara doğru itebilir. Bu itme, kaş veya kapak pozisyonunda istenmeyen bir kaymaya yol açabilir. Amerikan Dermatoloji Akademisi, işlem sonrası bakımı hekim talimatına bağlar; bu sayfa evde uygulanacak bir protokol sıralamaz.",
          "Yatış pozisyonu da aynı mantıkla konuşulur. Her klinik aynı süreyi söylemez. Önemli olan, size söylenen süreyi sosyal medyadaki başka bir listeyle değiştirmemektir. Uçak, spa veya yüzüstü masaj aynı güne sıkıştırılmaz.",
        ],
      },
      {
        id: "spor",
        title: "Spor ve ısı ne zaman konuşulur?",
        paragraphs: [
          "Ağır kaldırma, ters duruş, sauna ve çok sıcak duş, aynı gün için sık ertelenen başlıklardır. Gerekçe daha iyi sonuç vaadi değil, morarma ve ürünün yer değiştirmesi riskini artırmamaktır. Yürüyüş gibi hafif hareket, size ayrıca yasaklanmadıysa genellikle ayrı değerlendirilir.",
          "Termal ilçesindeki kaplıca programı, işlem çıkışına eklenmemelidir. Isı ve uzun yol, baş ağrısını ve şişliği daha belirgin gösterebilir. Randevu, dönüşü rahat bir saate konursa izlem daha sakin olur. Aynı gün ters duruş, ağır çanta ve sauna ayrı ayrı ertelenir; hafif yürüyüş size ayrıca yasaklanmadıysa genellikle ayrı konuşulur.",
        ],
      },
      {
        id: "morarma",
        title: "Morarma ve şişlik ne anlama gelir?",
        paragraphs: [
          "İnce deride iğne, küçük bir damarı çizebilir. Ortaya çıkan morluk günler içinde solar. Bu, her uygulamada olur diye de söylenemez. Kan sulandırıcı, balık yağı veya benzeri ürünler kullanıyorsanız bunu işlemden önce söylemeniz morarma konuşmasını değiştirir. İlacı kendiniz kesmeyin.",
          "Morluğun hızla büyümesi, şiddetli ağrı veya görme değişikliği beklenen bir iğne izi değildir. Bu bulgularda bekleyip fotoğraf karşılaştırmak yerine hekime veya acil servise başvurulur. 112, ani ve ağır tabloda geçerlidir.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Sonrası bakım, uygun olmayan kişiye işlemi güvenli yapmaz. Gebelik, emzirme, uygulama bölgesinde uçuk veya başka bir enfeksiyon ve bazı nöromüsküler hastalıklar daha işlem konuşulurken dışlanır. Kontrolsüz beklenti de dışlama nedenidir.",
          "Aynı gün diş işlemi, yüz peelingi veya başka bir enjeksiyon planlandıysa takvim çakışması tek başına erteleme sebebidir. Üst üste binen işlemlerin hangi sırayla ayrılabileceği hekimler arasında netleştirilir.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Geçici baş ağrısı, iğne yerinde hassasiyet, morarma ve kısa süreli asimetri bildirilen etkilerdir. Kapak düşüklüğü seyrek anlatılır ve genellikle zamanla geriler; yine de görmezden gelinmez. Alerji, nefes darlığı veya yaygın döküntü acil bir tablodur.",
          "Etkinin birkaç gün gecikmesi yan etki değildir. Kas yanıtı oturmadan olmamış diye ek doz istemek, fazla gevşeme riskini büyütür. Ek doz ancak kontrol muayenesinde konuşulur.",
        ],
      },
      {
        id: "nerede",
        title: "Talimat nerede netleşir?",
        paragraphs: [
          `${adres} adresinde işlem yapıldıysa çıkışta size özel cümleler, bu sayfadaki genel çerçevenin önüne geçer. Yazılı not ile sosyal medya listesi çelişirse yazılı not esas alınır. Hekim Uzm. Dr. Yaşar Murat Çokay, süreyi ve kaçınılacak hareketi yüzünüze göre söyler.`,
          "Başka bir ilde yapılmış uygulama için bu sayfa uzaktan düzeltme sunmaz. Asimetri veya beklenmeyen güçsüzlük varsa uygulamayı yapan hekime, ona ulaşılamıyorsa bir hekime başvurulur. İkinci görüş, ilk işlemin dozunu tahmin ederek tamamlamak değildir.",
          "Termal yolundaki kaplıca molası, işlem çıkışının parçası yapılmamalıdır. Sıcak su, sauna ve yüz masajı aynı gün için ayrı ayrı ertelenir. Minibüste uyuyup yüzün yastığa uzun süre basması da ovuşturma sayılır. Çıkış notunu kaybettiyseniz tahmin yürütmek yerine muayenehaneyi arayın. Adres Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır. Nefes darlığı veya hızla yayılan döküntü olursa bu notu beklemeden acil yardım istenir.",
          "Makyaj süngeri, kask çene bağı ve yüzükoyun uyku, iğne yerini ovuşturmakla aynı riski taşır. İlk gün bu temaslar ertelenir. Şapka ise güneş için serbesttir; sıkı bir bant değildir. Baş ağrısı tek başına panik nedeni değildir, fakat giderek artan baş ağrısı, çift görme veya yutma güçlüğü ile birleşirse beklenmez. Böyle bir birleşimde Termal dönüşünü tamamlamayı beklemeyin. Not, acil servisin yerini tutmaz.",
        ],
      },
    ],
    sources: [kaynak.aadToxin, kaynak.consensus, kaynak.glabella, kaynak.deontoloji],
    faqs: [
      {
        question: "İşlemden sonra yüze masaj yapılır mı?",
        answer:
          "İlk saatlerde ovuşturma ve bastırarak masaj önerilmez. Ürünün komşu kasa yayılması istenmez.",
      },
      {
        question: "Aynı gün spor yapılır mı?",
        answer:
          "Ağır efor, sauna ve ters duruş genellikle ertelenir. Size söylenen süre, genel listelerin önündedir.",
      },
      {
        question: "Morarma normal midir?",
        answer:
          "Küçük bir morluk görülebilir ve günler içinde solabilir. Hızla büyüyen morluk veya şiddetli ağrı beklenmez; haber verilir.",
      },
      {
        question: "Makyaj ne zaman konuşulur?",
        answer:
          "İğne yerini bastıran makyaj ilk saatlerde ertelenir. Net saat, işlem çıkışında söylenir.",
      },
      {
        question: "Etki hemen görünmezse ek doz gerekir mi?",
        answer:
          "Hayır. Kas yanıtı günler sürebilir. Ek doz ancak kontrol değerlendirmesinde konuşulur.",
      },
      {
        question: "İlaçlar kendiliğinden bırakılır mı?",
        answer:
          "Bırakılmaz. Kanamayı etkileyen ilaçlar hekime sorulmadan kesilmez.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/botoks`, title: "Botulinum Toksini Uygulaması" },
      {
        href: `${blog}/yazilar/botulinum-toksini-etkisi-ne-kadar-surer/`,
        title: "Botulinum Toksini Uygulamasının Etkisi Ne Kadar Sürer?",
      },
      termal,
    ],
  }),
  sayfa({
    slug: "dolgu-sonrasi-nelere-dikkat-edilir",
    metaTitle: "Dolgu Sonrası Nelere Dikkat Edilir?",
    title: "Dolgu Uygulaması Sonrası Nelere Dikkat Edilir?",
    description:
      "Dolgu sonrası şişlik, morarma ve nadir damarsal uyarı bulguları. Acil işaretler beklenmeden bildirilir. Sonuç vaadi yoktur.",
    keywords: ["dolgu sonrası", "dolgu sonrası şişlik", "dolgu sonrası makyaj"],
    introduction: [
      "Dolgu uygulamasından sonra ilk günlerde şişlik ve hassasiyet görülebilir; bu, hacmin yerleştiği anlamına da son şeklin oluştuğu anlamına da gelmez. Asıl ayrım, beklenen ödem ile cilt renginin bozulduğu, şiddetli ağrının eşlik ettiği nadir damarsal tablo arasındadır.",
      "ABD Gıda ve İlaç Dairesi, yumuşak doku dolgularında enfeksiyon, kümeleşme ve damar tıkanıklığı gibi riskleri kamu metninde sayar. Bu sayfa o riskleri gizlemez ve evde eritme tarifi vermez. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz yumuşak dokusu",
      preparation:
        "Allerji, daha önce kullanılan dolgu maddesi, diş ve sinüs enfeksiyonu ile kanamayı etkileyen ilaçlar sorulur.",
      followup:
        "İlk gece baskı, yoğun spor ve diş işlemi genellikle ertelenir. Renk değişikliği veya artan ağrı aynı gün bildirilir.",
      contraindication:
        "Aktif enfeksiyon, kontrolsüz kanama eğilimi ve madde alerjisi dolgu gününü iptal ettirebilir.",
    },
    sections: [
      {
        id: "odem",
        title: "Şişlik ne zaman beklenen bir ödemdir?",
        paragraphs: [
          "Dudak ve göz altı gibi gevşek bölgeler, iğne ve maddeyle birkaç gün şiş kalabilir. Şişlik simetrik değilmiş gibi durabilir çünkü iki taraf aynı hızda inmez. Bu dönemde ayna, nihai hacmi göstermez. Ertesi sabah ek madde istemek, ödemi kalıcı hacim sanmaktır.",
          "Soğuk uygulama, size ayrıca söylenmediyse bastırarak ve uzun süre yapılmaz. Buz doğrudan cilde konmaz. Amaç damarı açmak veya dolguyu yaymak değildir. Baskı, özellikle yeni enjekte edilmiş bölgede zarar verebilir.",
        ],
      },
      {
        id: "uyari",
        title: "Hangi renk ve ağrı haberdar eder?",
        paragraphs: [
          "FDA metni, dolgu maddesinin bir damara kaçması halinde doku hasarı oluşabileceğini belirtir. Ağrıyla birlikte solukluk, mor-mavi ağsı renk, kabarcık veya hızla yayılan beyazlık beklenen ödem değildir. Bu tablo saatler içinde sorulur; sabah bakarım denmez.",
          "Görme değişikliği, şiddetli baş ağrısı veya gözde ağrı, yüz dolgusunun nadir ama bildirilmiş damarsal komplikasyonları arasında anılır. Böyle bir anda bu sayfayı yeniden okumak yerine acil yardım istenir. Hyalüronidaz gibi müdahaleler yalnızca hekim kararıdır; evde uygulanmaz.",
        ],
      },
      {
        id: "gunluk",
        title: "Makyaj, spor ve diş hekimi nasıl ayrılır?",
        paragraphs: [
          "İğne delikleri kapanmadan ağır makyaj, enfeksiyon kapısı olabilir. Dudak dolgusundan sonra çok sıcak içecek, tekrarlayan baskı ve aynı hafta diş temizliği çakışabilir. Diş hekiminize yeni dolguyu söylemeniz, ağız içi baskının planını değiştirir.",
          "Koşu, ağırlık ve yüzüstü yatış ilk günlerde şişliği artırabilir. Uçuş tek başına yasak değildir; kabin kuruluğu ve basınç hissi şişliği daha belli edebilir. Uzun yol, işlem saati seçilirken konuşulur. Dudakta sıcak içecek ve tekrarlayan emme hareketi de ilk gün ayrıca sorulur.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Maddeye karşı bilinen ağır alerji, uygulama bölgesinde aktif sivilce, uçuk veya başka enfeksiyon ve kontrol edilemeyen kanama eğilimi işlemi durdurur. Gebelik ve emzirme, estetik dolgu için uygun bir dönem olarak sunulmaz. Karar yine de tek cümlelik bir yasak listesiyle değil, öyküyle verilir.",
          "Daha önce bilinmeyen bir maddeyle dolgu yapıldıysa, özellikle kalıcı olduğu söylenen ürünlerde, üzerine yeni madde eklemek güvenli kabul edilmez. Ürün adı ve yıl hatırlanmıyorsa önce kayıt aranır. Kayıt yoksa işlem ertelenebilir.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Sık anlatılanlar morarma, hassasiyet, kısa süreli asimetri ve ele gelen küçük düzensizliktir. Daha seyrek olanlar enfeksiyon, kümeleşme, renk değişikliği ve damarsal olaydır. FDA bu ayrımı kamu sayfasında tutar. Hiçbiri olmaz diye kapatılmaz.",
          "Geç dönemde ortaya çıkan şişlik, sertlik veya kızarıklık, işlem gününün ödemi değildir. Ay sonra başlayan bir reaksiyon da bildirilebilir. Böyle bir değişiklikte kendi kendine eritici, kortizon veya masaj denenmez.",
        ],
      },
      {
        id: "adres",
        title: "Çıkış bilgisi nerede verilir?",
        paragraphs: [
          `${adres} adresinde uygulama yapıldıysa çıkış notu, bu genel metnin önüne geçer. Hekim Uzm. Dr. Yaşar Murat Çokay, hangi bulgunun aynı gün aranacağını işlem bitmeden söyler. Gece ulaşamayacağınız bir saate riskli bir işlem sıkıştırılmaz.`,
          "Altınova yönünden gelen kişi, devlet yolu yoğunluğunu dönüş saatine eklemelidir. Şişlik varken uzun süre ayakta ve sıcakta kalmak konforu düşürür. Bu, sonuca dair bir iddia değil, lojistik bir nottur.",
          "İlk gece yüksek yastık, dudak veya göz altı bölgesine baskıyı azaltabilir; bu herkes için aynı yatış şeması değildir. Ağrı kesiciyi kendiniz seçmeyin, bazı ürünler kanamayı artırır. Ertesi sabah ayna, kalıcı hacmi göstermez. Renk soluklaşır, ağrı zonklamaya döner veya görme değişirse Altınova yolunda beklemeyin, aynı gün değerlendirme isteyin. Muayenehane Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresindedir.",
          "Diş ipi, geniş gülümseme provası ve sıcak çorba, dudak dolgusunun ilk gününde ayrı ayrı konuşulur. Bunlar yasak listesi diye ezberlenmez; baskı ve ısı ödemi büyütebilir diye hatırlanır. Göz altında morluk inmeden kapatıcıyı bastırmak iğne yerini tahriş eder. Küçük bir düzensizlik, ödem inmeden eritme talebine dönüşmemelidir. Eritme kararı, madde hyalüronik asit ise ve bulgu gerçekten yerleşmişse hekim tarafından verilir.",
        ],
      },
    ],
    sources: [kaynak.fdaFillers, kaynak.ha, kaynak.tanitim, kaynak.deontoloji],
    faqs: [
      {
        question: "Dolgu sonrası şişlik hemen iner mi?",
        answer:
          "Genellikle hayır. İlk günlerde ödem görülebilir ve iki taraf aynı hızda inmeyebilir. Ertesi gün ek madde kararı verilmez.",
      },
      {
        question: "Hangi bulguda beklenmez?",
        answer:
          "Ağrıyla birlikte solukluk, mor ağsı renk, kabarcık veya görme değişikliği beklenen ödem değildir. Aynı gün yardım istenir.",
      },
      {
        question: "Makyaj hemen yapılır mı?",
        answer: "İğne yerleri kapanmadan bastırarak makyaj ertelenir. Saat, çıkışta söylenir.",
      },
      {
        question: "Diş hekimi randevusu çakışır mı?",
        answer:
          "Ağız çevresine yeni dolgu ile diş işlemi aynı güne konmamalıdır. Diş hekiminize bilgi verin.",
      },
      {
        question: "Eski dolgunun adı bilinmiyorsa ekleme yapılır mı?",
        answer:
          "Ürün ve yıl bilinmiyorsa, özellikle kalıcı denmiş bir madde varsa, yeni ekleme ertelenebilir.",
      },
      {
        question: "Evde dolgu eritilir mi?",
        answer:
          "Hayır. Enzimatik müdahale yalnızca hekim tarafından, uygun maddede ve uygun ortamda konuşulur.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/dolgu`, title: "Dolgu ile Yüzde Hacimlendirme" },
      {
        href: `${blog}/yazilar/dolgu-kimlere-uygulanmaz/`,
        title: "Dolgu Uygulaması Kimlere Uygulanmaz?",
      },
      {
        href: `${clinic}/bolgeler/altinova`,
        title: "Altınova'da Medikal Estetik ve Bütüncül Sağlık Hizmeti",
      },
    ],
  }),
  sayfa({
    slug: "dolgu-kimlere-uygulanmaz",
    metaTitle: "Dolgu Kimlere Uygulanmaz? | Yalova",
    title: "Dolgu Uygulaması Kimlere Uygulanmaz?",
    description:
      "Dolgu; aktif enfeksiyon, ağır alerji, kanama eğilimi ve gebelikte rutin bir seçenek değildir. Uygunluk muayene ile belirlenir.",
    keywords: ["dolgu kimlere uygulanmaz", "dolgu yan etkileri", "dolgu damar riski"],
    introduction: [
      "Dolgu uygulaması, her hacim isteyen yüze yapılan nötr bir iğne değildir. Madde bir damara girerse doku beslenmesi bozulabilir; bu risk, aday seçiminin neden reklam cümlesinden önce geldiğini açıklar.",
      "Kimlere uygulanmayacağı, tek bir yaş sınırıyla bitmez. Enfeksiyon, alerji, kanama, gebelik ve daha önce konmuş bilinmeyen maddeler ayrı kapılar açar. Bu sayfa genel bilgilendirme amaçlıdır; tanı ve tedavi yerine geçmez.",
    ],
    procedure: {
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: "Yüz",
      howPerformed:
        "Anatomi muayenesi ve ürün seçimi yapıldıktan sonra, yetkili sağlık ortamında uygulanır. Evde dolgu anlatılmaz.",
      preparation:
        "Ürün alerjisi, otoimmün hastalık, diş-sinüs enfeksiyonu ve eski dolgu kayıtları istenir.",
      contraindication:
        "Aktif enfeksiyon, ağır alerji, kontrolsüz kanama bozukluğu ve gebelikte estetik dolgu ertelenir.",
      followup:
        "Damar tıkanıklığı kuşkusu aynı gün değerlendirilir. Beklenen ödem ile renk değişikliği ayrılır.",
    },
    sections: [
      {
        id: "enfeksiyon",
        title: "Aktif enfeksiyon neden durdurur?",
        paragraphs: [
          "Uçuk, yayılan sivilce, sinüzit veya yeni bir diş apsesi varken cilde madde vermek, bakteriyi veya virüsü daha derin bir plana taşıyabilir. FDA, dolgu komplikasyonları arasında enfeksiyonu sayar. Küçük diye geçiştirilen lezyon, o günün işlemini iptal etmek için yeterlidir.",
          "Bağışıklığı baskılayan ilaç kullanan kişide eşik daha yüksektir. İlacın adı ve dozu söylenmeden risk konuşulmuş sayılmaz. İlaç, estetik randevu için bırakılmaz; ilgili hekime sorulur. Aktif sinüzit veya diş apsesi de aynı günün işlemini kapatır, çünkü enfeksiyon daha derin plana taşınabilir.",
        ],
      },
      {
        id: "alerji",
        title: "Alerji ve madde seçimi neden birlikte okunur?",
        paragraphs: [
          "Hyalüronik asit, lidokain veya daha eski kolajen türevlerine karşı ağır reaksiyon öyküsü, ürün seçimini kapatabilir. PMID 23467280, hyalüronik asidin ciltteki yerini anlatır; her hyalüronik asit ürününün aynı güvenlik profilini taşıdığını söylemez. Çapraz bağ, parçacık ve eklenen anestetik ayrı ayrı sorulur.",
          "Daha önce kalıcı dolgu denmiş bir madde, yıllar sonra da sertlik ve ödem yapabilir. Üzerine yeni bir ürün eklemek, karışık bir reaksiyonun hangi maddeden geldiğini belirsiz bırakır. Kayıt bulunamazsa işlem yapılmaması meşru bir karardır.",
        ],
      },
      {
        id: "kanama",
        title: "Kanama eğilimi ve damar riski nasıldır?",
        paragraphs: [
          "Hemofili, trombosit düşüklüğü veya yeni başlanmış bir pıhtı önleyici ilaç, iğne gününü erteletebilir. İlacı gizleyip morarmayı küçük sanmak, asıl riski örtmez. Asıl risk, kör bir enjeksiyonun damar içine kaçmasıdır. FDA bu olasılığı kamu uyarısında tutar.",
          "Alın, burun ve göz çevresi, damar ağı açısından dudaktan farklı okunur. Her yere aynı dolgu cümlesi anatomiyle çelişir. Uygulanmayan bölge, talep edildi diye açılmaz. Hemofili veya yeni başlanmış pıhtı önleyici ilaç, iğne gününü kendiliğinden açmaz; ilgili not olmadan estetik plan kurulmaz ve ilaç estetik randevu için bırakılmaz.",
        ],
      },
      {
        id: "kimlere-uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Gebelik ve emzirme, aktif cilt veya diş enfeksiyonu, ağır madde alerjisi, kontrolsüz kanama bozukluğu ve işlem bölgesinde kanser veya ışın tedavisi öyküsü bu sayfanın durdurma başlıklarıdır. Çocuklarda estetik dolgu konuşulmaz. Liste, muayenede uzar veya kısalır.",
          "Beden algısının belirgin biçimde bozulduğu veya tekrarlayan işlemlerle tanınmayacak bir yüz istenen durumda hekim işlemi reddedebilir. Ret, ikna edilecek bir pazarlık değildir. Aynı hafta derin peeling veya lazer isteği de adaylığı büyütmez; iyileşme pencereleri çakışır ve takvim ayrılır.",
        ],
      },
      {
        id: "yan-etkiler",
        title: "Olası yan etkiler nelerdir?",
        paragraphs: [
          "Morarma, ödem, asimetri, ele gelen nodül, enfeksiyon, alerjik ödem ve damar tıkanıklığına bağlı doku hasarı bildirilmiştir. Görme ile ilgili nadir olaylar da literatürde ve düzenleyici uyarılarda yer alır. Sıklık bu sayfada yüzde olarak yazılmaz.",
          "Nodül her zaman enfeksiyon değildir; bazıları geç bir reaksiyondur. Ayırıcı tanı hekime aittir. İnternetten alınan eritici veya kortizon, yanlış maddede yanlış sonuç verir.",
        ],
      },
      {
        id: "muayene",
        title: "Uygunluk nerede konuşulur?",
        paragraphs: [
          `${adres} adresindeki görüşmede ürün kutusu, eski epikriz ve ilaç kutusu masaya gelir. Uzm. Dr. Yaşar Murat Çokay, uygulanmayacak bölgeyi de uygulanabilecek bölge kadar açık söyler. İkinci bir estetik işlem aynı güne eklenmez.`,
          "Termal tarafından gelen kişi, kaplıca tesisinin buhar ve havuz programını dolgu gününe bağlamamalıdır. Isı ve havuz, taze iğne yeri için ayrıca konuşulur. Bu not ulaşım yazısı değildir; cilt bariyeri kapanmadan ıslak ortama girilmemesi içindir.",
          "Adaylık görüşmesi, ürün kutusunun fotoğrafı ve eski işlem yılı olmadan yarım kalır. Hatırlanmayan bir madde, o gün yeni bir enjeksiyonun gerekçesi olamaz. Çocuk, gebe ve emziren kişi için estetik dolgu konuşulmaz. Kontrolsüz kanama bozukluğu olan kişide iğne günü, ilgili branş yazısı olmadan açılmaz. Görüşme adresi Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA'dır ve karar telefonla kilitlenmez.",
          "Burun ve göz çevresi, dudaktan daha dar bir damar komşuluğu taşır. Bu bölgeler talep üzerine aynı seansta açılmaz. Işın tedavisi görmüş ciltte madde dağılımı değişebilir; onkoloji notu olmadan estetik plan kurulmaz. Bağışıklığı baskılayan ilaç, enfeksiyon eşiğini yükseltir ve estetik randevu için bırakılmaz. Reddedilen bölge, ikna turuyla açılmaz.",
        ],
      },
    ],
    sources: [kaynak.fdaFillers, kaynak.ha, kaynak.deontoloji, kaynak.tanitim],
    faqs: [
      {
        question: "Gebelikte dolgu yapılır mı?",
        answer:
          "Estetik dolgu gebelik ve emzirme döneminde rutin bir seçenek olarak sunulmaz. Karar, bu dönem dışında yeniden değerlendirilir.",
      },
      {
        question: "Uçuk varken dudak dolgusu olur mu?",
        answer:
          "Aktif uçuk veya yayılan enfeksiyon varken işlem yapılmaz. Lezyon iyileşmeden yeni tarih konuşulur.",
      },
      {
        question: "Kan sulandırıcı kullanmak engel midir?",
        answer:
          "Engel olabilir. İlaç hekime söylenir ve ilgili hekim olmadan kesilmez. Gizlemek morarma ve kanama riskini değiştirir.",
      },
      {
        question: "Eski kalıcı dolgu üzerine eklenir mi?",
        answer:
          "Ürün bilinmiyorsa ekleme genellikle ertelenir. Karışık reaksiyonda hangi maddenin sorumlu olduğu ayırt edilemeyebilir.",
      },
      {
        question: "Damar komplikasyonu evde anlaşılır mı?",
        answer:
          "Şiddetli ağrı, solukluk veya görme değişikliği evde izlenecek bulgular değildir. Aynı gün acil değerlendirme gerekir.",
      },
      {
        question: "Her yüz bölgesine aynı madde uygulanır mı?",
        answer:
          "Hayır. Alın, burun, göz çevresi ve dudak farklı anatomi ve farklı risk taşır. Talep, bölgeyi otomatik açmaz.",
      },
    ],
    outgoing: [
      { href: `${clinic}/hizmetler/dolgu`, title: "Dolgu ile Yüzde Hacimlendirme" },
      {
        href: `${blog}/yazilar/dolgu-sonrasi-nelere-dikkat-edilir/`,
        title: "Dolgu Uygulaması Sonrası Nelere Dikkat Edilir?",
      },
      termal,
    ],
  }),
];
