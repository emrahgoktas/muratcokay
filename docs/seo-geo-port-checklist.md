# SEO / GEO — main port checklist (ölçüm + GEO + E-E-A-T)

Bu dal, Kasım 2026 stack PR’larından (#7 / #9 / #10 / #11) `main`’de hâlâ eksik olan yüksek değerli kodu tek PR’da toplar. Eski stack merge edilmez; PR #6’ya dokunulmaz.

## Kodda tamamlananlar

| Madde | Kaynak | Konum |
| --- | --- | --- |
| GA4/GTM kimlik doğrulama + lazy yükleme | #7 | `@muratcokay/seo` analytics; klinik/niş/blog |
| `phone_click` / `whatsapp_click` / `contact_click` / `form_submit` / `ai_referral` | #7 (+ genişletme) | `packages/seo/src/analytics.ts` |
| `/llms-full.txt` + `llms.txt` pointer | #9 | üç site `public/` |
| `Accept: text/markdown` müzakeresi + 404 markdown | #9 | klinik/niş/blog middleware |
| Ana sayfa `data-geo-cite` özet | #9 | klinik + blog |
| Organization / WebSite `alternateName` + `knowsAbout` | #9 | klinik schema |
| Güvenilir host dofollow kaynak listesi | #10 | `ScientificSources` |
| Öncelik kümeleri (hacamat / akupunktur / fibromiyalji / botoks) | #10 | `PriorityAuthority` |
| `PhysicianCard` | #11 | hizmet + hibrit sayfalar |

## Bilinçli atlananlar (zaten main’de veya obsolete)

| Madde | Neden |
| --- | --- |
| Niş `noindex` / uydu politika (PR #6) | Obsolete; Dec consolidation sonrası niş → klinik GETAT 301 |
| `MedicalWebPage` + `dateModified` / `lastReviewed` / `reviewedBy` | `main`’de `healthWebPage` + GETAT şeması |
| Sitemap `lastModified` / image sitemap hijyeni | `main`’de `lastmod.ts` + robots |
| `ContentRevisionNote` | `HealthReviewNotice` + `contentReviewDate` zaten var |
| Blog `lastUpdated` bump | Authority dosyaları `contentReviewDate` kullanıyor |
| Niş sitemap `images` satırı | Niş sitemap bilinçli boş (301 kapısı) |
| Speakable / HowTo | Tıbbi iletişim riski |

## Manuel ops (kod dışı)

1. Vercel: blog `PUBLIC_GA_ID`, niş `NEXT_PUBLIC_GA_ID` (boşken tracking yüklenmez)
2. GA4 dönüşümler: `phone_click`, `whatsapp_click`, `contact_click`, `form_submit`, `ai_referral`
3. GSC üç property + sitemap
4. GBP NAP = `Fevzi Çakmak Mah. Bora Sk. No:17/A Merkez YALOVA`
