import { clinicAddress } from "./catalog";
import { contact, doctor, sites } from "./identity";

const nap = clinicAddress;
const getatUrl = `${sites.klinik}/getat`;

export function klinikHomeMarkdown() {
  return `# ${doctor.name} — Yalova Medikal Estetik ve GETAT

> Siteler genel bilgilendirme içindir; tanı, kişiye özel tavsiye veya sonuç vaadi değildir.

## Özet

Yalova Merkez’de medikal estetik ve Geleneksel ve Tamamlayıcı Tıp (GETAT) değerlendirmesi sunulur. Uygunluk yüz yüze hekim görüşmesiyle belirlenir.

## NAP

- Adres: ${nap}
- Telefon: ${contact.phone.display}
- E-posta: ${contact.email.display}

## Ne zaman bu siteyi kullanın

- Randevu, hekim varlığı, hizmet kapsamı veya NAP
- Hizmet sayfaları: ${sites.klinik}/hizmetler
- GETAT bilgilendirme: ${getatUrl}
- Bilgi niyeti → blog: ${sites.blog}/rehberler/

## Sınırlar

- Fiyat, hasta yorumu, önce-sonra ve üstünlük iddiası yoktur.
- Mevcut ilaç veya branş takibinin yerine geçilmez.

## Güven

- Hakkımda: ${sites.klinik}/hakkimda
- İletişim: ${sites.klinik}/iletisim
- llms.txt: ${sites.klinik}/llms.txt
- llms-full.txt: ${sites.klinik}/llms-full.txt
`;
}

export function blogHomeMarkdown() {
  return `# Yalova Medikal Estetik ve Bütüncül Sağlık Rehberi

> Bilimsel, tarafsız bilgilendirme. Tanı veya kişiye özel tavsiye değildir.

## Özet

Medikal estetik, bütüncül sağlık ve GETAT konularında pillar/cluster rehberler. Yazar: ${doctor.name}.

## Ne zaman bu siteyi kullanın

- Nedir / kimler için / bilimsel sınır
- Randevu → klinik: ${sites.klinik}
- GETAT özeti → ${getatUrl}

## Ana rehberler

- ${sites.blog}/rehberler/medikal-estetik/
- ${sites.blog}/rehberler/butuncul-saglik/
- ${sites.blog}/rehberler/getat/
- ${sites.blog}/rehberler/yalova-saglik/

## NAP (klinik)

${nap} — ${contact.phone.display}

## Güven

- Yazar: ${sites.blog}/yazar/
- llms.txt: ${sites.blog}/llms.txt
- llms-full.txt: ${sites.blog}/llms-full.txt
`;
}

export function nisHomeMarkdown() {
  return `# Yalova Bütüncül Sağlık — yönlendirme

> Bu alan adı klinik sitesindeki GETAT bilgilendirme kapısına yönlenir. Tanı veya sonuç vaadi yoktur.

## Özet

«Yalova bütüncül sağlık» araması için kanonik kapı: ${getatUrl}

## NAP

- Adres: ${nap}
- Telefon: ${contact.phone.display}

## Ne zaman bu siteyi kullanın

- Eski niş URL’ler → klinik GETAT / ilgili hizmet sayfası
- Derin rehber → ${sites.blog}/rehberler/butuncul-saglik/
- Randevu → ${sites.klinik}/iletisim

## Sınırlar

- Branş takibinin yerine geçmez.
- Fiyat, yorum, önce-sonra yoktur.

## Güven

- Kanonik GETAT: ${getatUrl}
- Klinik: ${sites.klinik}
- llms.txt: ${sites.nis}/llms.txt
- llms-full.txt: ${sites.nis}/llms-full.txt
`;
}
