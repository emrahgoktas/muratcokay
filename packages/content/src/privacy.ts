import { contact, doctor, sites } from "./identity";

const updatedAtDisplay = "31 Aralık 2026" as const;

/**
 * Üç sitede ortak KVKK / gizlilik metni.
 * Adres, telefon ve e-posta yalnızca `contact` paketinden gelir.
 */
export const privacyPolicy = {
  path: "/gizlilik",
  updatedAt: "2026-12-31",
  updatedAtDisplay,
  title: "KVKK / Gizlilik Politikası",
  seo: {
    title: "KVKK ve Gizlilik Politikası",
    description:
      "6698 sayılı KVKK kapsamında kişisel verilerin işlenmesi, saklanması, aktarımı ve ilgili kişi hakları. Uzm. Dr. Yaşar Murat Çokay muayenehanesi bilgilendirmesi.",
  },
  intro:
    "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında genel bilgilendirme amaçlıdır. Tıbbi tavsiye, tanı veya sonuç vaadi içermez.",
  clinicContactPath: `${sites.klinik}/iletisim`,
  sections: [
    {
      id: "veri-sorumlusu",
      heading: "Veri sorumlusu",
      paragraphs: [
        `Veri sorumlusu: ${doctor.name}.`,
        `Adres: ${contact.address}.`,
        `Telefon: ${contact.phone.display}. E-posta: ${contact.email.display}.`,
      ],
    },
    {
      id: "islenen-veriler",
      heading: "Hangi kişisel veriler işlenir?",
      paragraphs: [
        "İletişim formu, telefon veya WhatsApp üzerinden tarafınızca paylaşılan ad soyad, telefon numarası ve mesaj içeriği işlenebilir.",
        "Web sitesi kullanımı sırasında, yapılandırılmışsa Google Analytics 4 (GA4) ve Google Tag Manager (GTM) aracılığıyla çerez ve benzeri teknolojilerle cihaz/tarayıcı bilgileri, sayfa görüntüleme ve etkileşim verileri toplanabilir.",
        "Sağlık verisi talep edilmez; iletişim formuna tanı, tetkik veya sağlık öyküsü yazılmamalıdır. Böyle bir içerik iletilirse yalnızca talebinizi yanıtlamak için gerekli olduğu ölçüde ele alınır.",
      ],
    },
    {
      id: "amac-ve-hukuki-sebepler",
      heading: "İşleme amaçları ve hukuki sebepler",
      paragraphs: [
        "Kişisel veriler; randevu ve iletişim taleplerinin alınması, yanıtlanması, muayenehane işleyişinin yürütülmesi, site güvenliği ve (açık rıza veya meşru menfaat kapsamında) site kullanımının ölçülmesi amaçlarıyla işlenir.",
        "Hukuki sebepler; KVKK m.5 kapsamında ilgili kişinin açık rızası, bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması ve veri sorumlusunun meşru menfaatleri (site güvenliği, iletişim süreçleri) olabilir. Zorunlu olmayan çerez/analitik için açık rıza aranır; zorunlu teknik işlemler hizmetin sunulması için gerekli olduğu ölçüde yürütülür.",
      ],
    },
    {
      id: "aktarim",
      heading: "Verilerin aktarımı",
      paragraphs: [
        "Barındırma ve içerik dağıtımı için Vercel; analitik ve etiket yönetimi için Google (GA4 / GTM, yapılandırılmışsa) gibi hizmet sağlayıcılar kullanılabilir. Bu aktarımlar, hizmetin sunulması için gerekli olduğu ölçüde ve ilgili sağlayıcıların sözleşmesel/güvenlik taahhütleri çerçevesinde yapılır.",
        "Yasal zorunluluk olmadıkça veriler üçüncü kişilere satılmaz veya pazarlama listelerine aktarılmaz.",
      ],
    },
    {
      id: "saklama",
      heading: "Saklama süresi",
      paragraphs: [
        "İletişim ve randevu taleplerine ilişkin veriler, talebin sonuçlandırılması ve yasal yükümlülüklerin gerektirdiği süre boyunca; analitik veriler ise ilgili araçların saklama ayarları ve işleme amacının gerektirdiği makul süreyle sınırlı olarak tutulur. Süre sonunda veriler silinir, yok edilir veya anonim hale getirilir.",
      ],
    },
    {
      id: "haklar",
      heading: "İlgili kişinin hakları (KVKK m.11)",
      paragraphs: [
        "KVKK m.11 uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, KVKK’da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi nedeniyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.",
      ],
    },
    {
      id: "basvuru",
      heading: "Başvuru yolu",
      paragraphs: [
        `Haklarınızı kullanmak için ${contact.email.display} adresine e-posta gönderebilir, ${contact.phone.display} numarayı arayabilir veya ${sites.klinik}/iletisim üzerinden başvuru iletebilirsiniz.`,
        "Başvurularda kimlik doğrulaması için gerekli asgari bilgiler istenebilir. Yanıtlar, KVKK’da öngörülen süreler içinde verilir.",
      ],
    },
    {
      id: "cerezler",
      heading: "Çerezler ve analitik",
      paragraphs: [
        "Sitelerde, yapılandırma açık olduğunda Google Analytics 4 ve/veya Google Tag Manager yüklenebilir. Bu araçlar performans ve kullanım ölçümü için çerez veya benzeri tanımlayıcılar kullanabilir.",
        "Tarayıcı ayarlarından çerezleri sınırlayabilir veya silebilirsiniz; bazı ölçüm işlevleri etkilenebilir. Zorunlu teknik çerezler sitenin temel çalışması için gerekli olabilir.",
      ],
    },
    {
      id: "guncelleme",
      heading: "Güncelleme",
      paragraphs: [
        `Bu politika ${updatedAtDisplay} tarihinde güncellenmiştir. Önemli değişikliklerde metin yenilenir; güncel sürüm bu sayfada yayımlanır.`,
      ],
    },
  ],
} as const;

export type PrivacySection = (typeof privacyPolicy.sections)[number];
