import type { ServiceSlug } from "@/lib/content";

/** H1 altındaki doğrudan yanıt / featured snippet bloğu (40–60 kelime). */
export const serviceAnswerLead: Record<ServiceSlug, string> = {
  botoks:
    "Botulinum toksini uygulaması, seçilen yüz kaslarının kasılma gücünü geçici olarak azaltmayı konuşan bir işlemdir. Hangi bölgede ve kimde değerlendirileceği muayenede belirlenir. Etki süresi kişiye göre değişir ve önceden bildirilmez. Uygunluk muayene ile netleşir. Bu sayfa süreci ve sınırını anlatır; bir sonuç bildirmez.",
  dolgu:
    "Dolgu uygulaması, yüzde hacim ve kontur konuşulurken anatomiye göre planlanan bir işlemdir. Kullanılacak yöntem ve madde işlemden önce anlatılır. Uygunluk kişiye göre değişir ve muayene olmadan söylenemez. Her hacim isteği otomatik işlem değildir. Bu metin genel bilgilendirmedir, sonuç vaadi değildir.",
  "sivi-yuz-germe":
    "Sıvı yüz germe, hacim eklemeden ciltte sıkılaşma konuşulan bir planlama başlığıdır. Her yüzde aynı yöntem gerekmez. Adaylık doku ve beklentiyle birlikte ele alınır. Sayfa seçeneğin sınırını anlatır; sonuç bildirmez. Bu karar ancak muayeneden sonra kurulur.",
  "yuzde-matlik-kirisiklik-leke-tedavisi":
    "Yüzde matlık, kırışıklık ve leke görünümü farklı nedenlerle ortaya çıkabilir. Yaklaşım cilt tipi, güneş ve leke türüne göre konuşulur. Bu sayfa seçenekleri sıralar. Hangi yöntemin uygun olduğu muayene olmadan söylenemez.",
  "sac-dokulmesi-tedavisi":
    "Saç dökülmesi desteği, olası nedenler ayrılmadan yöntem seçilmemesi gerektiğini anlatır. Eksiklik, hastalık veya cerrahi adaylık önce ele alınır. Mezoterapi veya benzeri seçenekler ancak bundan sonra konuşulur. Sonuç vaadi yoktur. Bu karar ancak muayeneden sonra kurulur.",
  mezoterapi:
    "Mezoterapi, seçilen bölgeye ince iğnelerle içerik uygulanmasının konuşulduğu bir başlıktır. İçerik, bölge ve seans sayısı kişiden kişiye değişir. Bu sayfa genel çerçeveyi verir. Uygunluk ve plan muayenede belirlenir. Bu karar ancak muayeneden sonra kurulur. Sabit bir seans paketi yoktur. Sonuç vaadi yoktur.",
  "cilt-alti-subdermal-lazer":
    "Cilt altı lazer, ince bir lif ile cildin altına lazer enerjisi verilmesinin anlatıldığı bir uygulamadır. Yüzey lazerinden ayrılır. Hangi bölgede konuşulacağı ve kimde erteleneceği muayeneye bağlıdır. Sayfa sonuç bildirmez. Bu karar ancak muayeneden sonra kurulur.",
  lazer:
    "Lazer uygulaması tek cihaz ve tek amaç değildir. Cilt tipi, bronzlaşma ve hedef bölge seçimi değiştirir. Epilasyon ile leke aynı işlem sayılmaz. Bu sayfa sorulacak başlıkları toplar; uygunluk hekim değerlendirmesindedir.",
  "ip-aski":
    "İp askı, yüz dokusunun ip ile desteklenmesinin konuşulduğu bir yaklaşımdır. Cerrahi germenin yerine geçmez. Adaylık doku kalitesi ve sarkma derecesine göre ele alınır. Bu metin sınırı anlatır, sonuç vaat etmez.",
  fibromiyalji:
    "Fibromiyalji desteği, yaygın ağrı, uyku ve yorgunluk yakınmalarının mevcut takip ile birlikte ele alınmasını anlatır. Tamamlayıcı seçenekler tanının yerine konmaz. Bu sayfa yönetim çerçevesini özetler. Kişiye özel plan muayenededir. Bu karar ancak muayeneden sonra kurulur. Tanı bu sayfada konmaz. Sonuç vaadi yoktur.",
  "kilo-verme-destegi":
    "Kilo verme desteği, beslenme, hareket ve sağlık geçmişinin birlikte okunduğu bir bilgilendirmedir. Hızlı incelme vaadi yoktur. İlaç veya hastalık takibi sürer. Bu sayfa konuşulabilecek başlıkları sıralar; tartı hedefi koymaz. Bu karar ancak muayeneden sonra kurulur.",
  "kronik-yorgunluk-sendromu":
    "Kronik yorgunluk sendromu desteği, uzun süren yorgunluğun tek bir nedene bağlanmadan ele alınmasını anlatır. Tetkik ve ilgili hekim takibi ertelenmez. Bu sayfa olası etkenleri ve sınırını özetler. Tanı koymaz. Bu karar ancak muayeneden sonra kurulur.",
  "bel-fitiklari-omurga-sagligi":
    "Bel ve omurga desteği, bel ağrısının her zaman aynı nedenden gelmediğini ve kırmızı bayraklarda acil değerlendirmenin önceliğini anlatır. Tamamlayıcı yaklaşımlar cerrahinin yerine geçmez. Sayfa bu sınırı açıklar. Bu karar ancak muayeneden sonra kurulur.",
  "diyabet-yonetimi-destegi":
    "Diyabet yönetimi desteği, mevcut ilaç ve ölçüm takibinin yanında yaşam biçiminin konuşulabileceğini anlatır. İlaç değişimi veya insülin ayarı bu sayfanın konusu değildir. Metin genel bilgilendirmedir ve sonuç bildirmez. Bu karar ancak muayeneden sonra kurulur.",
  "hipertansiyon-destegi":
    "Hipertansiyon desteği, tansiyon izleminin yanında uyku, tuz ve hareketin birlikte değerlendirilebileceğini anlatır. İlaç kararı ilgili hekimdedir. Bu sayfa eşlik eden başlıkları özetler. Ölçüm hedefi veya sonuç vaadi yoktur. Bu karar ancak muayeneden sonra kurulur.",
  "varis-tedavisi-destegi":
    "Varis desteği, bacak damar yakınmalarında önce dolaşım değerlendirmesinin gerektiğini anlatır. Tıbbi sülük her dolaşım yakınması için uygun değildir. Bu sayfa destek yaklaşımının sınırını çizer. Tanı veya sonuç vaadi yoktur. Bu karar ancak muayeneden sonra kurulur.",
  "hemoroid-tedavisi-destegi":
    "Hemoroid desteği, yakınmanın kanama ve anemi riski açısından ayrıştırılması gerektiğini anlatır. Cerrahi adaylık ertelenmez. Tamamlayıcı seçenek ancak bu ayrımın ardından konuşulur. Sayfa genel bilgilendirmedir. Bu karar ancak muayeneden sonra kurulur.",
  hacamat:
    "Hacamat (tıbbi kupa), belirli anatomik noktalara vakum uygulanarak yapılan geleneksel ve tamamlayıcı tıp yöntemidir. Hekim değerlendirmesi sonrasında uygun bölgelerde, hijyen koşulları gözetilerek uygulanır. Kimlere uygulanacağı ve kimlere uygulanmayacağı muayene ile belirlenir. Bu metin genel bilgilendirmedir; tanı veya sonuç vaadi içermez.",
  "suluk-tedavisi":
    "Tıbbi sülük uygulaması, kaynağı belli sülükle ve hijyen koşullarında konuşulan bir GETAT başlığıdır. Her dolaşım yakınması için uygun değildir. Kanama riski önce ele alınır. Bu sayfa süreci anlatır, sonuç bildirmez.",
  akupunktur:
    "Akupunktur, vücuttaki belirli noktalara ince iğneler yerleştirilerek uygulanan geleneksel ve tamamlayıcı bir tıp yöntemidir. Seans öncesinde hekim hastanın öyküsünü, kullandığı ilaçları ve mevcut takibini değerlendirir. Seans sayısı ve görülen etki kişiden kişiye değişir; herkes için uygun olmayabilir. Bu sayfa sonuç bildirmez.",
  "ozon-tedavisi":
    "Ozon tedavisi, tıbbi ozonun hekim tarafından belirli yöntemlerle uygulandığı geleneksel ve tamamlayıcı bir tıp yaklaşımıdır. Uygulamadan önce hekim sağlık geçmişini ve kullanılan ilaçları değerlendirir; yöntem, olası yan etkiler ve kişiye uygunluk buna göre belirlenir. Herkes için uygun değildir ve standart tedavilerin yerine geçmez.",
};
