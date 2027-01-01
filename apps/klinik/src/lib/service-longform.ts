export type ServiceFaq = { question: string; answer: string };

export type ServiceProcedure = {
  bodyLocation: string;
  howPerformed: string;
  preparation: string;
  followup: string;
  contraindication: string;
};

export type ServiceLongform = {
  lead: readonly string[];
  sections: readonly {
    id: string;
    title: string;
    paragraphs: readonly string[];
    subsections?: readonly { title: string; paragraphs: readonly string[] }[];
  }[];
  faqs: readonly ServiceFaq[];
  procedure: ServiceProcedure;
};

export const serviceLongform = {
  botoks: {
    lead: [
      "Botulinum toksini uygulaması, seçilen kasın kasılma gücünü geçici olarak azaltmayı amaçlayan bir enjeksiyon işlemidir. Amerikan Dermatoloji Akademisi'nin halka yönelik özetinde, kaş arası çizgiler, göz kenarı çizgileri ve bazı kişilerde koltuk altı terlemesi için ruhsatlı kullanımlar sayılır; etki süresi çoğu kişide yaklaşık 3–4 ay olarak belirtilir ve bazen daha uzun sürebilir.",
      "Bu sayfa o özeti ve yayımlanmış çalışmaları aktarır. Kişide ne yapılacağı, muayene olmadan belirlenemez ve burada bir sonuç vaadi yoktur.",
    ],
    sections: [
      {
        id: "nedir",
        title: "Botulinum toksini uygulaması nedir?",
        paragraphs: [
          "Botulinum toksini uygulaması, botulinum toksini tip A içeren bir ürünün kas içine verilmesidir. Kaş arası çizgiler için yapılan çift kör, plasebo kontrollü bir çalışmada 264 kişi izlenmiş; 20 ünite uygulanan grupta çizgi şiddeti plaseboya göre her kontrolde daha düşük bulunmuş ve etki birçok kişide 120. güne kadar sürmüştür (PMID 12063480).",
          "Aynı çalışmada toksin grubunda çoğunlukla hafif seyreden göz kapağı düşüklüğü oranı yüzde 5,4 olarak bildirilmiştir. Bu rakam bir klinik vaadi değil, o araştırmanın güvenlik gözlemidir.",
          "Amerikan Dermatoloji Akademisi, dermatolojide ruhsatlı kullanımlar arasında kaş arasındaki çizgileri, göz kenarı çizgilerini ve cilt tedavisi yetersiz kaldığında koltuk altı aşırı terlemesini sayar. İşlemin tek muayene ziyaretinde yapılabildiğini ve çoğu kişinin günlük etkinliklerin büyük bölümüne kısa sürede dönebildiğini de aynı özet belirtir.",
        ],
      },
      {
        id: "bolgeler",
        title: "Hangi bölgelerde değerlendirilir?",
        paragraphs: [
          "Halka yönelik AAD özetinin saydığı ruhsatlı dermatolojik başlıklar kaş arası, göz kenarı ve koltuk altı terlemesidir. Alın ve diğer mimik bölgeleri, 2016 tarihli estetik uzlaşı derlemesinde glabella dışındaki kullanımlar arasında tartışılır; bu derleme etki süresini yaklaşık 3–4 ay olarak özetler (PMID 26910696).",
          "Hangi kasın ele alınacağı yüzün hareketine ve beklentiye göre muayenede konuşulur. Bu sayfa bir bölge listesini kişiye uygunluk olarak sunmaz.",
        ],
      },
      {
        id: "masseter",
        title: "Çene kası (masseter) değerlendirmesi",
        paragraphs: [
          "Çene köşesindeki masseter kasının büyümesi ayrı bir başlıktır. 2022 sistematik derlemesi, 28 çalışmada 748 kişinin masseter hipertrofisi için izlendiğini; üç ayda kas kalınlığı azalmasının enjeksiyon noktası sayısına göre değiştiğini ve çalışmaların heterojenliği ile yanlılık riskinin teknikleri karşılaştırmayı zorlaştırdığını yazar (PMID 34620536).",
          "2013 Cochrane derlemesi, o tarihte iki taraflı iyi huylu masseter hipertrofisinde plaseboya karşı uygun randomize çalışma bulamadığını ve yüksek düzeyli kanıtın eksik olduğunu belirtir (PMID 24018587). AAD'nin yukarıda saydığı ruhsatlı dermatolojik liste masseteri içermez. Bu nedenle çene kası, ancak muayenede ve kanıtın bu sınırı söylenerek konuşulabilir.",
        ],
      },
      {
        id: "sure",
        title: "Etki süresi ne kadardır?",
        paragraphs: [
          "AAD özeti, düzelmenin yaklaşık 3–4 ay sürdüğünü ve bazen daha uzun olabildiğini yazar. PMID 12063480, kaş arası çalışmada etkinin birçok kişide 120. güne kadar korunduğunu bildirir. PMID 26910696, estetik kullanımlarda süreyi yaklaşık 3–4 ay olarak özetler ve 20 ünitelik kaş arası tedavisinde yanıt verenlerin yarısından fazlasında 4 aylık klinik yararı aktaran bir meta-analize atıf yapar.",
          "Bu süreler çalışma ortalamalarıdır. Kişide etkinin ne kadar kalacağı önceden söylenemez. Erken günlerdeki görünüm, çalışmalardaki izlem takviminin yerine geçmez.",
        ],
      },
      {
        id: "yan-etki",
        title: "Olası yan etkiler",
        paragraphs: [
          "PMID 12063480, kaş arası uygulamasında çoğunlukla hafif göz kapağı düşüklüğünü yüzde 5,4 oranında bildirir. PMID 26910696, işlem sonrası morarma ve şişliği azaltmak için kısa süreli soğuk uygulamasını anar; kan sulandırıcılar, nonsteroid ağrı kesiciler ve balık yağı gibi ürünlerin morarmayı artırabileceğini, ancak bunların tek başına uygulamaya engel sayılmadığını yazar.",
          "Derleme, cilt yüzeyini delen hiçbir işlemin tam steril olmadığını ve makyajın temizlenmesi ile cilt temizliğinin bulaş riskini azaltmak için önerildiğini de belirtir. Burada sayılmayan etkiler olmadığı anlamına gelmez; kişiye ait risk muayenede konuşulur.",
        ],
      },
      {
        id: "kontrendikasyon",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "Bu sayfanın dayandığı AAD özeti bir dışlama listesi yayımlamaz. PMID 26910696, morarmayı artırabilecek ilaçların kullanılmasının kendiliğinden engel olmadığını yazar. Gebelik, emzirme, uygulama yerinde enfeksiyon veya nöromüsküler hastalık gibi başlıklar ürün kısa ürün bilgisine aittir; bu metin o belgeyi tekrar etmez ve bu durumları uygunluk kararı gibi sunmaz.",
          "Uygunluk, kullanılan ilaçlar ve sağlık öyküsü birlikte okunarak hekim tarafından belirlenir. Bu sayfa bir tarama listesinin yerini tutmaz.",
        ],
      },
      {
        id: "sonrasi",
        title: "Uygulama sonrası",
        paragraphs: [
          "AAD, çoğu kişinin işlemin ardından günlük etkinliklerin büyük bölümüne dönebildiğini yazar. PMID 26910696, enjeksiyon sonrası kısa süreli soğuk uygulamanın şişlik ve morarmayı azaltmaya yardımcı olabileceğini belirtir. Aynı metin, cilt temizliğinin işlemden önce, sırasında ve sonra sürdürülmesini önerir.",
          "Kontrol gerekip gerekmediği ve bir sonraki zamanlama, etki süresi kişiden kişiye değiştiği için muayene bulgusuna bırakılır. Sabit bir tekrar takvimi bu sayfada yoktur.",
          "Muayene; hareketli ve dinlenik çizginin ayrılması, kullanılan ilaçlar ve beklentinin konuşulmasıyla başlar. AAD, birçok kişide sonucun 3–7 günde görüldüğünü yazar. Bu aralık da bir çalışma özetidir; ilk günlerdeki görünümden tek başına sonuç çıkarılmaz.",
          "Ürün birimlerinin başka bir botulinum toksini ürününün birimine çevrilemeyeceği, glabella çalışmalarının gelişimini özetleyen bir derlemede ürün bilgisindeki uyarı olarak anılır (PMID 37499082). Bu sayfa doz şeması vermez.",
          "Sayfada karşılaştırmalı işlem görseli, fiyat ve üstünlük cümlesi yoktur. Sağlık hizmetlerinde tanıtım kuralları bu unsurları bilgilendirme metninin dışında bırakır. Metnin işlevi, okurun muayenede soracağı başlıkları kaynaklarıyla görmesidir.",
        ],
      },
      {
        id: "surec",
        title: "Muayene süreci",
        paragraphs: [
          "Süreç bir ürün seçtirme listesi değildir. Önce sağlık öyküsü ve ilaçlar, sonra hareketli çizgi ile dinlenik çizginin ayrımı konuşulur. AAD, işlemin tek ziyarette yapılabildiğini ve çoğu kişinin günlük etkinliklerin büyük bölümüne dönebildiğini yazar. Bu cümle herkes için aynı günü tarif etmez.",
          "Kaş arası çalışmasında izlem 120 güne kadar kurulmuştur (PMID 12063480). Masseter için 2022 derlemesi üç aylık kalınlık ölçümlerini özetler ve karşılaştırmanın güç olduğunu belirtir (PMID 34620536). İki başlık aynı takvime bağlanmaz.",
          "Kişi, ruhsatlı ürün kullanılıp kullanılmadığını ve birimlerin başka bir ürüne çevrilip çevrilemeyeceğini sorabilir. PMID 37499082, birimlerin birbirine dönüştürülemeyeceği uyarısını glabella çalışmalarının özetinde anar. Doz bu metinde yoktur.",
        ],
      },
    ],
    faqs: [
      {
        question: "Botulinum toksini uygulaması nedir?",
        answer:
          "Seçilen kasa yapılan ve kasılma gücünü geçici azaltmayı amaçlayan bir enjeksiyondur. Kaş arası çizgiler için plasebo kontrollü bir çalışmada etki birçok kişide 120. güne kadar izlenmiştir (PMID 12063480). Kişiye özel plan muayene gerektirir.",
      },
      {
        question: "Etki ne kadar sürer?",
        answer:
          "Amerikan Dermatoloji Akademisi düzelmenin yaklaşık 3–4 ay sürdüğünü ve bazen daha uzun olabildiğini yazar. 2016 uzlaşı derlemesi de süreyi yaklaşık 3–4 ay olarak özetler (PMID 26910696). Süre her kişide aynı değildir.",
      },
      {
        question: "Hangi bölgeler ruhsatlı dermatolojik kullanımlar arasında sayılır?",
        answer:
          "AAD özeti, kaş arası çizgileri, göz kenarı çizgilerini ve cilt tedavisi yetersiz kaldığında koltuk altı aşırı terlemesini sayar. Masseter bu listede yer almaz.",
      },
      {
        question: "Çene kasına uygulama hakkında ne bilinir?",
        answer:
          "2022 derlemesi masseter kalınlığında çalışma bazında azalma bildirmiş, ancak heterojenlik ve yanlılık nedeniyle teknik karşılaştırmasının güç olduğunu yazmıştır (PMID 34620536). 2013 Cochrane derlemesi o tarihte uygun randomize çalışma bulamamıştır (PMID 24018587).",
      },
      {
        question: "Göz kapağı düşüklüğü bildirilmiş midir?",
        answer:
          "PMID 12063480, kaş arası çalışmasında toksin grubunda çoğunlukla hafif göz kapağı düşüklüğünü yüzde 5,4 oranında bildirmiştir. Bu oran her uygulamada aynı sonucu göstermez.",
      },
      {
        question: "Kan sulandırıcı kullanmak engel midir?",
        answer:
          "PMID 26910696, bu ürünlerin morarmayı artırabileceğini ancak tek başına uygulamaya engel sayılmadığını yazar. İlaç kararı, ilacı başlayan hekimle birlikte değerlendirilir.",
      },
      {
        question: "İşlemden sonra günlük yaşama dönülür mü?",
        answer:
          "AAD, çoğu kişinin günlük etkinliklerin büyük bölümüne dönebildiğini yazar. Şişlik ve morarma için kısa süreli soğuk uygulama, 2016 uzlaşı metninde anılır (PMID 26910696).",
      },
      {
        question: "Bu sayfa kişisel bir plan mıdır?",
        answer:
          "Değildir. Metin yayımlanmış özet ve çalışmaları aktarır. Uygunluk, doz ve tekrar kararı yüz yüze değerlendirmeye aittir.",
      },
    ],
    procedure: {
      bodyLocation:
        "AAD özetinde kaş arası, göz kenarı ve koltuk altı terlemesi sayılır. Masseter ayrı literatürdedir ve bu listede yoktur.",
      howPerformed:
        "Hekim muayenesinden sonra kas içine enjeksiyon. AAD, işlemin tek ziyarette yapılabildiğini yazar.",
      preparation:
        "PMID 26910696 makyajın temizlenmesini ve cilt temizliğini önerir. Morarmayı artırabilecek ilaçlar engel sayılmaz; liste muayenede gözden geçirilir.",
      followup:
        "AAD süre için yaklaşık 3–4 ay der. Kısa süreli soğuk uygulama aynı uzlaşı metninde şişlik ve morarma için anılır. Kontrol ihtiyacı kişiye göre belirlenir.",
      contraindication:
        "Bu sayfadaki AAD özeti dışlama listesi yayımlamaz. Antikoagülan kullanımı PMID 26910696'ya göre tek başına engel değildir. Kişiye özel engel muayenede belirlenir.",
    },
  },
  "cilt-alti-subdermal-lazer": {
    lead: [
      "Cilt altı (subdermal) lazer, 2024 sistematik derlemesinin incelediği yöntemde 1470 nm diyot lazer enerjisinin bir optik lif ile doku içine verilmesidir. Derleme bunu yüzeyden uygulanan lazerlerden ayırır: enerji cilt yüzeyine değil, lif aracılığıyla doku içine iletilir (PMID 38886198).",
      "Aynı derleme ve 2025 kapsam derlemesi, protokollerin değişken olduğunu ve kontrollü çalışmalara ihtiyaç bulunduğunu yazar. Bu sayfa o sınırı saklamaz ve bir sonuç vaadi kurmaz.",
    ],
    sections: [
      {
        id: "nedir",
        title: "Cilt altı lazer nedir?",
        paragraphs: [
          "PMID 38886198, yöntemi intralezyonel 1470 nm diyot lazer ve buna bağlı bir lif olarak tanımlar. Derleme, 23 çalışmayı yüz ve boyun gevşekliği, kırışıklık ile çene altı, karın, uyluk ve kolda lokal yağ başlıkları dahil olmak üzere gruplamıştır. Çalışmalardaki istenmeyen etkiler hafif ve kendi sınırlanan nitelikte özetlenmiş; yazarlar kontrol grubu ve daha geniş örneklem gerektiğini belirtmiştir.",
          "PMID 40116960 kapsam derlemesi 26 yayını incelemiş, protokoller arasında belirgin değişkenlik bulmuş ve uzun dönem için ek araştırma gerektiğini yazmıştır. Ticari cihaz adı bu sayfada kullanılmaz.",
        ],
      },
      {
        id: "fark",
        title: "Yüzey lazerlerinden farkı nedir?",
        paragraphs: [
          "Yüzey lazerleri enerjiyi cilt üzerine uygular. PMID 38886198'in tanımladığı yöntemde enerji, cilt altına ilerletilen bir lif ile verilir. Bu, iki uygulamanın aynı işi gördüğü veya birinin diğerinden üstün olduğu anlamına gelmez. Derlemeler karşılaştırma için yeterli kontrollü veri olmadığını açıkça yazar.",
        ],
      },
      {
        id: "bolgeler",
        title: "Hangi bölgelerde değerlendirilir?",
        paragraphs: [
          "2024 derlemesinin dahil ettiği çalışmalarda yüz, boyun, çene altı, karın, uyluk ve kol bölgeleri yer alır. Bazı çalışmalarda göz kapağı ve kaş konumu da incelenmiştir. Bu liste, her bölgenin her kişide ele alınacağı anlamına gelmez. Bölge seçimi cilt muayenesine bağlıdır.",
        ],
      },
      {
        id: "surec",
        title: "Süreç nasıl anlatılır?",
        paragraphs: [
          "Derlemeler tek bir standart seans tarifesi vermez. PMID 40116960, tedavi protokollerinin çalışmadan çalışmaya değiştiğini vurgular. Bu nedenle seans sayısı, enerji düzeyi veya bir tarih bu sayfada yoktur. Süreç; değerlendirme, bilgilendirme ve kişinin onayı ile sınırlıdır.",
        ],
      },
      {
        id: "iyilesme",
        title: "İyileşme dönemi",
        paragraphs: [
          "PMID 38886198, incelenen çalışmalarda istenmeyen etkileri hafif ve kendi sınırlanan olarak özetler. Gün sayısı veya sosyal yaşama dönüş için ortak bir takvim yayımlamaz. PMID 40116960 de uzun dönem sonuçların ayrıca çalışılması gerektiğini yazar. Kişide izlem, o ziyaretin bulgusuna göre planlanır.",
        ],
      },
      {
        id: "uygulanmaz",
        title: "Kimlere uygulanmaz?",
        paragraphs: [
          "İki derleme de tek bir dışlama listesi koymaz. Kontrollü veri sınırlı olduğu için gebelik, yara, enfeksiyon veya ilaç kullanımı gibi başlıklar bu metinde uydurma bir liste halinde yazılmaz. Uygun olmayan durumlar muayenede, cilt ve sağlık öyküsüyle belirlenir.",
        ],
      },
    ],
    faqs: [
      {
        question: "Cilt altı lazer nedir?",
        answer:
          "PMID 38886198, 1470 nm diyot lazer enerjisinin bir lif ile doku içine verildiği uygulamaları derler. Ticari marka adı bu sayfada kullanılmaz.",
      },
      {
        question: "Yüzey lazerinden farkı nedir?",
        answer:
          "Enerji cilt yüzeyine değil, lif aracılığıyla cilt altına verilir. Derlemeler bunun üstünlük anlamına gelmediğini, kontrollü karşılaştırmanın eksik olduğunu yazar (PMID 38886198, PMID 40116960).",
      },
      {
        question: "Hangi bölgeler literatürde geçer?",
        answer:
          "2024 derlemesi yüz, boyun, çene altı, karın, uyluk ve kol çalışmalarını içerir. Kişide hangi bölgenin konuşulacağı muayeneye aittir.",
      },
      {
        question: "Kaç seans gerekir?",
        answer:
          "Ortak bir seans sayısı yoktur. PMID 40116960 protokollerin değişken olduğunu belirtir.",
      },
      {
        question: "İyileşme ne kadar sürer?",
        answer:
          "Derleme, istenmeyen etkileri hafif ve kendi sınırlanan olarak özetler; herkes için bir gün sayısı vermez (PMID 38886198).",
      },
      {
        question: "Kimlere uygulanmaz?",
        answer:
          "Derlemeler tek bir dışlama listesi koymaz. Uygunluk cilt muayenesi ve sağlık öyküsüyle belirlenir.",
      },
      {
        question: "Kanıt düzeyi nedir?",
        answer:
          "Her iki derleme de çalışmaların çoğunun düşük düzeyli olduğunu ve kontrollü, daha geniş araştırmaya ihtiyaç bulunduğunu yazar.",
      },
    ],
    procedure: {
      bodyLocation:
        "Derlemedeki çalışmalarda yüz, boyun, çene altı, karın, uyluk ve kol geçer (PMID 38886198).",
      howPerformed:
        "1470 nm diyot lazer enerjisi bir optik lif ile cilt altına verilir. Yüzey lazerinden farkı uygulama yoludur; üstünlük iddiası yoktur.",
      preparation:
        "Standart bir hazırlık tarifesi derlemelerde yoktur. Değerlendirme ve onam muayene sırasında yapılır.",
      followup:
        "İstenmeyen etkiler derlemede hafif ve kendi sınırlanan olarak özetlenir. Ortak bir gün sayısı yayımlanmamıştır.",
      contraindication:
        "Derlemeler tek bir dışlama listesi koymaz. Uygunluk kişiye özel değerlendirmeyle belirlenir.",
    },
  },
  hacamat: {
    lead: [
      "Hacamat, kupa ile ciltte emme oluşturulan geleneksel bir uygulamadır. Kuru hacamatta cilt delinmez; yaş hacamatta cilt delinir ve kan kupaya akar. Bu ayrımı ABD Ulusal Tamamlayıcı ve Bütünleyici Sağlık Merkezi böyle tanımlar.",
      "Türkiye'de uygulama, Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği çerçevesinde ve Sağlık Bakanlığı'nın 2025 Kupa Uygulama Kılavuzu'ndaki dışlama koşullarıyla konuşulur. Ağrı veya başka bir yakınma için yeterli yüksek nitelikli kanıt olduğu sonucu bu sayfada kurulmaz.",
    ],
    sections: [
      {
        id: "nedir",
        title: "Hacamat nedir?",
        paragraphs: [
          "NCCIH, kupayı cilt üzerine yerleştirerek negatif basınç oluşturulduğunu; alev veya bir emme düzeneği kullanılabildiğini yazar. Yaş hacamatta cilt delinir. Kuruda delinme yoktur.",
          "Aynı kurum, kupanın ağrıyı azaltabileceğine dair araştırmalar bulunduğunu ancak kanıtın güçlü olmadığını; diğer durumlar için yüksek nitelikli araştırma yetersiz olduğu için sonuca varılamadığını belirtir. Bu sayfa o sınırı tekrarlar.",
          "Kılavuz, kuru ve yaş ayrımını kayıt formunda işaretletir. NCCIH aynı ayrımı emme ve cildin delinmesi üzerinden kurar. Yaş uygulamada kan kaybı, anemi uyarısının gerekçelerinden biridir. Kuru uygulamada da ekipman istemeden kanla kirlenebilir; NCCIH hepatit uyarısını bu nedenle her iki türe yayar. Hijyen sorusu yalnızca yaş hacamata ait değildir.",
        ],
      },
      {
        id: "nasil",
        title: "Hacamat nasıl yapılır?",
        subsections: [
          {
            title: "Hazırlık",
            paragraphs: [
              "Sağlık Bakanlığı kılavuzunun izlem formunda, uygulamadan önce kişinin uygunluğunun değerlendirilmesi, işlemin anlatılması ve aydınlatılmış onamın alınması yazar. Onam yoksa uygulamaya geçilmez.",
            ],
          },
          {
            title: "Uygulama",
            paragraphs: [
              "Kılavuz, kuru ve yaş hacamatı ayrı uygulama tipleri olarak kaydeder. Boyun, göbek, kasık, fıtık kesesi ve varisli damar üzerine uygulama yapılmayacağı aynı metinde belirtilir. Bu sayfa kesi derinliği veya evde denenecek bir tarife vermez.",
            ],
          },
          {
            title: "Sonrası",
            paragraphs: [
              "Kılavuz, uygulama sırasında ve sonrasında izlem notu tutulmasını ister. NCCIH, geçici cilt izlerinin sağlık çalışanına açıklanması gerektiğini, çünkü bu izlerin travma sanılabileceğini yazar.",
            ],
          },
        ],
        paragraphs: [
          "GETAT Yönetmeliği, uygulamanın yetki ve kayıt çerçevesini belirler. Evde veya yetkisiz ortam bu sayfanın önerisi değildir.",
          "Kılavuzdaki izlem başlıkları; endikasyon, yöntem, bölge, planlanan seans sayısı ve uygulama sonrası nottur. Bunlar bir paket programı değil, kaydın unsurlarıdır. Seans sayısı formda kişiye göre doldurulur, bu sayfada sabitlenmez.",
          "NCCIH, kuru ve yaş uygulamayı aynı güvenlik başlığı altında ele alır: iz geçicidir, ekipman kanda kirlenebilir ve paylaşılırsa hepatit B ile C riski doğar. Bu nedenle malzeme ve ortam sorusu, işlemin kendisi kadar konuşulur.",
        ],
      },
      {
        id: "uygulanmaz",
        title: "Hacamat kimlere yapılmaz?",
        paragraphs: [
          "2025 kılavuzu gebelikte uygulamayı hem özel gruplarda hem mutlak engeller arasında sayar. Mutlak engeller arasında hemoglobin düzeyi 9 mg/dl altında olmak, cilt enfeksiyonu, apse, ülser, açık yara ve güneş yanığı, kooperasyon kurulamayan kişi, acil müdahale gerektiren tansiyon düşüklüğü veya yüksekliği, tromboflebit, ileri organ yetersizliği, kanama veya pıhtılaşma bozukluğu, kemoterapi, organ nakli ve tıbbi aciller vardır.",
          "Göreli başlıklar arasında kontrolsüz diyabet, kontrolsüz kalp-damar hastalığı ve pil, onkolojik hastalık, kan yoluyla bulaşan enfeksiyonlar, antiagregan ve antikoagülan kullanımı, yeni ameliyat, lohusalık ve âdet, yakın kan bağışı ve 74 yaş üzeri sayılır. Kılavuz bu gruplarda uzman görüşü veya erteleme çerçevesi kurar. Liste, muayene formunun yerine geçmez.",
          "Formun sağlık öyküsü kutularında anemi, ritim bozukluğu, hemofili veya pıhtılaşma bozukluğu, iskemik kalp hastalığı, âdet durumu, kalp yetersizliği ve 65 yaş üzeri de işaretlenir. Yerel kutularda ben, fıtık, yara izi, varis, enfeksiyon, tromboflebit ve vitiligo vardır. İşaret, otomatik red değildir; kılavuzun mutlak ve göreli ayrımıyla birlikte okunur.",
          "Çocuk, gebe, emziren ve kronik hastalığı olan kişiler kılavuzda duyarlı grup olarak ayrıca anılır. Bu sayfa o gruplar için bir istisna tarif etmez.",
        ],
      },
      {
        id: "yan-etki",
        title: "Olası yan etkiler",
        paragraphs: [
          "NCCIH; kalıcı renk değişikliği, iz, yanık ve enfeksiyonu, egzama veya sedefin kötüleşebileceğini yazar. Nadir bildirilen ağır etkiler arasında saçlı deride uygulama sonrası kafatası içi kanama ve tekrarlayan yaş hacamat sonrası kan kaybına bağlı anemi vardır.",
          "Aynı metin, kanla kirlenen malzemenin sterilize edilmeden başka kişide kullanılmasının hepatit B ve C bulaştırabileceğini belirtir. Kılavuz da anemi, baş ağrısı, baş dönmesi ve bülleri istenmeyen etkiler arasında anar.",
        ],
      },
      {
        id: "mevzuat",
        title: "Sağlık Bakanlığı çerçevesi",
        paragraphs: [
          "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği, hacamatın hekim yetkisi ve birim koşullarıyla ilişkili yasal zeminidir. 2025 Kupa Uygulama Kılavuzu hazırlık, onam, dışlama ve izlem başlıklarını ayrıntılandırır. Bilimsel kanıtın sınırlı olduğu yerde kılavuz, kararın kanıt ve onamla birlikte alınmasını bekler.",
          "NCCIH'nin 'kanıt güçlü değil' cümlesi, yönetmeliğin yetki kuralını kaldırmaz. Yetki, etkinlik vaadi değildir.",
          "Bilgilendirme yazısı, uygulamanın bilimsel sınırını ayrıntılandırır. Klinik sayfasındaki bilgi kartı o yazıya gider. Niş sitedeki hacamat bilgilendirme sayfası da aynı yazıya ve bu hizmet sayfasına bağlanır. Üç metin aynı iddiayı büyütmek için değil, yetki ile kanıt sınırını ayrı yerlerde tutmak için durur.",
          "Sayfada fiyat, hasta yorumu, karşılaştırmalı işlem görseli ve sıralama yoktur. Tanıtım yönetmeliği bu unsurları sağlık bilgilendirmesinin dışında bırakır. Okur, kılavuzdaki engel listesini ve NCCIH güvenlik notunu muayene öncesi soru haline getirebilir.",
          "Kılavuzun mutlak listedeki hemoglobin eşiği 9 mg/dl olarak yazılmıştır. Birim, kılavuzdaki ifadenin aynısıdır; laboratuvar sonucu bu sayfada yorumlanmaz. Anemi kutusu öykü formunda ayrıca durur. NCCIH, tekrarlayan yaş hacamat sonrası kan kaybına bağlı anemi olgularını nadir ağır etkiler arasında sayar. İki cümle birlikte, kan sayımının neden sorulduğunu anlatır.",
          "Göreli listedeki 74 yaş ve formdaki 65 yaş aynı kapı değildir. Kılavuz, 74 yaş ve üzerinde uygulamayı uzman görüşüne bağlar; öykü formunda 65 yaş üzeri işaretlenir. Bu sayfa yaş için bir kesme değeri icat etmez, iki kaydı yan yana koyar.",
          "Uygulama sonrası bakım, kılavuzda izlem notu ve istenmeyen durum kaydıdır. NCCIH geçici iz, renk değişikliği, yanık ve enfeksiyonu sayar. Ateş, yayılan kızarıklık veya beklenenden uzun süren kanama bu metinde normal kabul edilmez; kişiye nasıl başvuracağı muayenede söylenir. Evde kupa, sterilizasyon uyarısı nedeniyle önerilmez.",
          "Kılavuz, kontrolsüz kalp-damar hastalığı ve pil kullanımını göreli başlıkta tutar. Onkolojik hastalık, kan yoluyla bulaşan enfeksiyon, yeni ameliyat ve yakın kan bağışı da aynı gruptadır. Bu başlıklar 'asla' diye tek cümlede kapanmaz; kılavuz uzman görüşü veya erteleme ister. Kemoterapi, organ nakli, kanama bozukluğu ve ileri organ yetersizliği ise mutlak listededir. İki listenin karıştırılması, bir ilacı kendiliğinden yasak veya serbest saymak olur.",
          "NCCIH, saçlı deride kupa sonrası kafatası içi kanama bildirimini nadir ağır etki olarak anar. Kılavuz boyun bölgesini zaten uygulama dışı bırakır. Bu iki kayıt, bölge seçiminin neden serbest bırakılmadığını gösterir. Yüz, saçlı deri veya boyun için bu sayfadan bir öneri çıkmaz.",
        ],
      },
      {
        id: "yalova",
        title: "Yalova hacamat",
        paragraphs: [
          "Yalova hacamat araması bu hizmet sayfasında toplanır. Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresinde ilk adım hekim değerlendirmesidir. Kuru ve yaş ayrımı, ilaç listesi ve kan sayımı aynı görüşmede konuşulur. Telefonla uygunluk kilitlenmez.",
          "Hazırlık, kimlere yapılmayacağı ve işlem sonrası bakım ayrı yazılarda durur. Bu sayfa o yazıların yerine geçmez; yerel sorunun yanıtını tek yerde tutar. Fiyat, yorum ve sıralama yoktur.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hacamat nedir?",
        answer:
          "Kupa ile ciltte emme oluşturulan bir uygulamadır. Yaş hacamatta cilt delinir ve kan kupaya akar; kuru hacamatta delinme yoktur. Tanım NCCIH cupping sayfasındadır.",
      },
      {
        question: "Ağrıyı geçirir mi?",
        answer:
          "NCCIH, ağrı için bazı araştırmalar bulunduğunu ancak kanıtın güçlü olmadığını yazar. Bu sayfa ağrının geçeceğini söylemez.",
      },
      {
        question: "Uygulama öncesi ne yapılır?",
        answer:
          "Sağlık Bakanlığı kılavuzu uygunluk değerlendirmesi, bilgilendirme ve aydınlatılmış onam ister. Onam olmadan işlem tanımlanmaz.",
      },
      {
        question: "Gebelikte yapılır mı?",
        answer:
          "2025 kılavuzu gebelikte uygulamayı engeller arasında sayar. Lohusalık için kadın doğum görüşmesi çerçevesi kurar.",
      },
      {
        question: "Kan sulandırıcı kullanan kişiye yapılır mı?",
        answer:
          "Kılavuz antikoagülan ve antiagregan kullanımını göreli engel başlığında kaydeder. Karar, ilacı izleyen hekimle birlikte verilir.",
      },
      {
        question: "Anemi engel midir?",
        answer:
          "Kılavuz, hemoglobin 9 mg/dl altında mutlak engel yazar. NCCIH, tekrarlayan yaş hacamat sonrası kan kaybına bağlı anemi bildirimlerini anar.",
      },
      {
        question: "Hangi cilt bölgelerine uygulanmaz?",
        answer:
          "Kılavuz boyun, göbek, kasık, fıtık kesesi ve varisli damar üzerine uygulamayı dışlar. Enfeksiyon, açık yara ve güneş yanığı da mutlak engeller arasındadır.",
      },
      {
        question: "Evde yaptırılır mı?",
        answer:
          "Önerilmez. NCCIH, sterilize edilmeyen malzemenin hepatit B ve C bulaştırabileceğini yazar. Türkiye'de çerçeve GETAT yönetmeliği ve bakanlık kılavuzudur.",
      },
    ],
    procedure: {
      bodyLocation:
        "Kılavuz boyun, göbek, kasık, fıtık kesesi ve varisli damar üzerine uygulamayı dışlar. Bölge muayenede seçilir.",
      howPerformed:
        "Kuru hacamatta emme vardır, cilt delinmez. Yaş hacamatta cilt delinir (NCCIH). Ev tarifi verilmez.",
      preparation:
        "Uygunluk değerlendirmesi, bilgilendirme ve aydınlatılmış onam (Sağlık Bakanlığı Kupa Uygulama Kılavuzu, 2025).",
      followup:
        "Uygulama sırası ve sonrası izlem notu kılavuzda istenir. Geçici izler NCCIH'ye göre sağlık çalışanına açıklanmalıdır.",
      contraindication:
        "Gebelik, hemoglobin 9 mg/dl altı, cilt enfeksiyonu veya açık yara, kanama bozukluğu, antikoagülan kullanımı ve kılavuzdaki diğer mutlak ya da göreli başlıklar.",
    },
  },
  fibromiyalji: {
    lead: [
      "Fibromiyalji, yaygın ağrı, dinlendirmeyen uyku ve yorgunlukla tarif edilen bir tablodur. Benzer yakınmalar başka hastalıklarda da görülebilir; bu yüzden ayırıcı değerlendirme tamamlayıcı seçenekten önce gelir.",
      "Bu sayfa yönetim çerçevesini anlatır. Tanı koymaz, ilaç değiştirmez ve sonuç vaat etmez.",
    ],
    sections: [
      {
        id: "nedir",
        title: "Fibromiyalji nedir?",
        paragraphs: [
          "Yaygın kas-iskelet ağrısı, sabah tutukluğu, uyku bölünmesi ve dikkat güçlüğü sık tarif edilir. Tablo tek bir laboratuvar sonucuyla kapanmaz. Benzer belirtiler tiroit hastalığı, vitamin eksikliği veya inflamatuvar romatizma ile de örtüşebilir.",
          "NICE kronik ağrı kılavuzu, değerlendirmede kişinin işlevselliğini, uykusunu ve eşlik eden durumları birlikte ele almayı önerir. Bu sayfa o çerçeveyi genel dilde aktarır.",
        ],
      },
      {
        id: "nasil",
        title: "Fibromiyalji desteği nasıl ilerler?",
        paragraphs: [
          "İlk adım öykü, mevcut tetkikler ve devam eden branş takibidir. Uyku, hareket ve günlük yük birlikte konuşulur. Tamamlayıcı bir seçenek ancak uygunluk ve kanıt sınırı anlatıldıktan sonra gündeme gelebilir.",
          "Mevcut romatoloji, fizik tedavi veya psikiyatri izlemi varsa bu izlem bozulmaz. Sabit bir seans listesi veya herkese aynı program bu sayfada yoktur.",
        ],
      },
      {
        id: "uygulanmaz",
        title: "Fibromiyalji desteğinde kimlere acele edilmez?",
        paragraphs: [
          "Ateş, açıklanamayan kilo kaybı, ilerleyici güç kaybı veya yeni nörolojik bulgu varsa önce ilgili branş gerekir. Tamamlayıcı başlık bu kırmızı bayrakların önüne geçmez.",
          "Tanı netleşmeden 'hemen uygulama' dili kullanılmaz. Gebelik, kanama riski veya seçilen yönteme özgü engeller ayrıca sorulur.",
        ],
      },
      {
        id: "yalova",
        title: "Yalova fibromiyalji",
        paragraphs: [
          "Yalova fibromiyalji araması bu hizmet sayfasında toplanır. Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA adresinde görüşme, yakınmanın süresini ve mevcut takibi sorarak başlar. Amaç eksik halkayı anlamaktır; herkese aynı uygulama önerilmez.",
          "İlgili bilgilendirme yazıları uyku, yorgunluk ve günlük yaşam başlıklarını ayrı tutar. Bu sayfa onları iptal etmez; yerel destek sorusunun birincil yanıtıdır.",
        ],
      },
    ],
    faqs: [
      {
        question: "Fibromiyalji nedir?",
        answer:
          "Yaygın ağrı, uyku bozukluğu ve yorgunlukla tarif edilen bir tablodur. Benzer belirtiler başka hastalıklarda da görülebilir; ayırıcı değerlendirme gerekir.",
      },
      {
        question: "Fibromiyalji desteği tanının yerine geçer mi?",
        answer:
          "Hayır. Destek, mevcut tıbbi takiple birlikte konuşulur. Tanı ve ilaç kararı bu sayfanın konusu değildir.",
      },
      {
        question: "Tamamlayıcı yöntem herkese uygun mudur?",
        answer:
          "Hayır. Uygunluk, kırmızı bayraklar ve seçilen yöntemin kendi engelleri muayenede değerlendirilir.",
      },
      {
        question: "Yalova'da fibromiyalji için ilk adım nedir?",
        answer:
          "İlk adım hekim görüşmesidir. Yakınma süresi, uyku, ilaçlar ve devam eden branş takibi birlikte okunur.",
      },
    ],
    procedure: {
      bodyLocation:
        "Yaygın ağrı yakınması. Bölgesel bir işlem alanı bu sayfada sabitlenmez.",
      howPerformed:
        "Önce öykü ve mevcut takip okunur. Tamamlayıcı seçenek ancak uygunluk sonrası konuşulur.",
      preparation:
        "Eski tetkikler, ilaç listesi ve varsa branş notu görüşmeye getirilir.",
      followup:
        "İşlevsellik, uyku ve yük izlenir. Sonuç vaadi yoktur.",
      contraindication:
        "Kırmızı bayraklarda ilgili branş ertelenmez. Seçilen yöntemin kendi engelleri ayrıca değerlendirilir.",
    },
  },
} as const satisfies Record<string, ServiceLongform>;

export type LongformSlug = keyof typeof serviceLongform;
