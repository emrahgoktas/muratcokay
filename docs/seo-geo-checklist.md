# SEO ve GEO kontrol listesi

Yeni veya güncellenen sağlık sayfaları için tekrar kullanılabilir liste. Dil bilgilendirmedir: tedavi vaadi, «en iyi», «yapan/alan yerler», fiyat, hasta yorumu ve önce/sonra görseli yoktur.

## SEO

- JSON-LD: `MedicalWebPage` veya blogda `Article`/`BlogPosting`. İşlem sayfasında `MedicalProcedure` (`procedureType`, uygunsa `bodyLocation`, `howPerformed`, `preparation`, `followup`, `contraindication`). `Physician`: `name` «Yaşar Murat Çokay», `honorificPrefix` «Uzm. Dr.», `jobTitle` «Uzman Doktor»; uzmanlık dalı yazılmaz. `FAQPage` görünür SSS ile aynıdır. `BreadcrumbList` vardır.
- Kanonik adres mutlak ve sayfanın kendisidir. 301 kaynakları site haritasında yoktur. Değişen sayfaların `lastmod` değeri vardır.
- Tek H1. H2/H3 sırası atlamaz.
- `<title>` benzersiz ve 60 karakteri geçmez. Meta açıklama 160 karakteri geçmez. `og:title`, `og:description`, `twitter:title`, `twitter:description` aynı metinleri taşır. Marka soneki, sahip bu sayfa için istemediyse eklenmez.
- Sayfa ana sayfa hizmet listesinden ve `/hizmetler` üzerinden en fazla iki tıklamadadır.
- Çapa: «Tedaviye Eşlik Eden Yaklaşımlar» kartları ve «İlgili içerikler» içindeki «Rehber» kartları hedef H1 kullanır. Varis sayfasındaki iki çapraz bağlantı sahip metnini kullanır. Hekim adı yalnızca logo ve ana sayfa bağlantısındadır. «yapan/alan yerler» ve «en iyi» bu iki bölümün dışında çapa olmaz.
- `next/image` veya eşdeğeri `sizes` ile kullanılır. Görünür kayma (CLS) yoktur. `viewport` meta etiketi vardır.
- Görünür «Son güncelleme», «Tıbbi içerik: Uzm. Dr. Yaşar Murat Çokay» (ad bağlantı metni değildir), kaynak listesi ve sorumluluk reddi.

## GEO

- Üç sitede `llms.txt` değişen sayfayı tek satırlık nötr özet ve kanonik adresle listeler. 301 olan adresler listeden çıkar. `llms-full.txt` ajan özetidir; `llms.txt` buna pointer verir.
- H1 altında 2–3 cümlelik düz tanım. Soru biçimli H2’ler. Kısa paragraflar. İddia, doğrulanmış kaynağa bağlanır.
- `FAQPage`, `dateModified` ve gözden geçiren hekim şemada vardır. NAP ve hekim kimliği sayfalar arasında aynıdır.
- `robots.txt` şunları engellemez: GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot.

## Doldurulmuş tablo (2026-11-29)

Lighthouse mobil, yerel üretim derlemesi. INP laboratuvar koşusunda ölçülmez; tabloda TBT vardır.

| Sayfa | Madde | Sonuç |
| --- | --- | --- |
| /hizmetler/cilt-alti-subdermal-lazer | JSON-LD MedicalWebPage + MedicalProcedure + FAQPage (7) + Breadcrumb | geçti |
| /hizmetler/cilt-alti-subdermal-lazer | Title 57, meta 152, og/twitter aynı, marka soneki yok | geçti |
| /hizmetler/cilt-alti-subdermal-lazer | Tek H1, soru H2’leri, kanonik mutlak, lastmod 2026-11-29 | geçti |
| /hizmetler/cilt-alti-subdermal-lazer | Görünür metinde Endolift yok (dosya adlarında cihaz yolu durur) | geçti |
| /hizmetler/cilt-alti-subdermal-lazer | Lighthouse perf 100, SEO 100, a11y 96, LCP 0.9s, CLS 0, TBT 70ms | a11y: link rengi |
| /hizmetler/botoks | Gövde yaklaşık 1162 kelime (1100–1300) | geçti |
| /hizmetler/botoks | Title 58, meta 159, og/twitter aynı | geçti |
| /hizmetler/botoks | JSON-LD + 8 SSS görünür listeyle aynı | geçti |
| /hizmetler/botoks | Lighthouse perf 96, SEO 100, a11y 96, LCP 0.9s, CLS 0, TBT 210ms | a11y: link rengi |
| /hizmetler/hacamat | Gövde yaklaşık 1173 kelime | geçti |
| /hizmetler/hacamat | Title 54, meta 155, og/twitter aynı | geçti |
| /hizmetler/hacamat | Bilgi kartı hacamat-nedir yazısına gider; yapan-yerler iç bağlantısı yok | geçti |
| /hizmetler/hacamat | Lighthouse perf 100, SEO 100, a11y 96, LCP 0.9s, CLS 0, TBT 70ms | a11y: link rengi |
| /yazilar/botoks-kimler-icin-uygundur/ | Title tam sahip metni, 65 karakter | 60 sınırını aşar |
| /yazilar/botoks-kimler-icin-uygundur/ | Meta 138, og/twitter title ile aynı, marka soneki yok | geçti |
| /yazilar/botoks-kimler-icin-uygundur/ | BlogPosting + Physician + FAQ, lastmod 2026-11-29 | geçti |
| /yazilar/botoks-kimler-icin-uygundur/ | «Uygulama öncesi nelere dikkat edilmeli?» bölümü var | geçti |
| /yazilar/botoks-kimler-icin-uygundur/ | Lighthouse perf 100, SEO 100, a11y 95, LCP 0.9s, CLS 0, TBT 70ms | a11y: kontrast |
| /yazilar/yalovada-hacamat-yapan-yerler/ | 301 hedefi hacamat-nedir; site haritasında yok | geçti |
| /hizmetler/ozon-tedavisi | Title ve meta sahip metni, og/twitter aynı, sonek yok | geçti |
| /hizmetler/akupunktur | Title ve meta sahip metni, og/twitter aynı, sonek yok | geçti |
| Üç site | robots.txt AI botlarına Allow | geçti |
| Üç site | llms.txt güncel; llms-full.txt port edildi | kontrol et |

Erişilebilirlik notu: klinik sayfalarında metin içi bağlantılar yalnızca renkle ayrılıyor (`link-in-text-block`). Blogda bir kontrast uyarısı var. Performans, SEO, CLS ve LCP eşikleri geçildi.
