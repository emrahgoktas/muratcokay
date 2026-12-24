# SEO / GEO — main port checklist (ölçüm + GEO + E-E-A-T)

Bu dal, Kasım 2026 stack PR’larından (`#7` / `#9` / `#10` / `#11`) hâlâ eksik kalan yüksek değerli kodu taşır.

Not: `#7` + `#9` (GA4/GTM iskeleti, `llms-full`, markdown müzakeresi, alıntı özeti) zaten `#21` ile `main`’e alındı. Bu PR üzerine bindirmez; çakışmalarda `#21` metinleri korunur.

## Bu PR’da kalan (hâlâ eksik olanlar)

| Madde | Kaynak | Konum |
| --- | --- | --- |
| `form_submit` + `ai_referral` (PII-safe) | `#7` genişletme | `packages/seo/src/analytics.ts` |
| Niş GA/GTM + dönüşüm dinleyicisi | `#7` | `apps/nis` (kalan sayfalar / ajanlar) |
| Niş `/llms-full.txt` + markdown middleware | `#9` uyarlanmış | redirect haritasına göre |
| Güvenilir host dofollow kaynak listesi | `#10` | `ScientificSources` |
| Öncelik kümeleri (hacamat / akupunktur / fibromiyalji / botoks) | `#10` | `PriorityAuthority` |
| `PhysicianCard` | `#11` | hizmet + hibrit sayfalar |

## Bilinçli atlananlar

| Madde | Neden |
| --- | --- |
| PR `#6` / niş `noindex` | Obsolete; Dec consolidation |
| Çekirdek GA4/GTM + klinik/blog `llms-full` | `#21` ile `main`’de |
| `MedicalWebPage` tarih alanları | `main`’de `healthWebPage` |
| Sitemap `lastModified` | `main`’de `lastmod.ts` |
| `ContentRevisionNote` | `HealthReviewNotice` + `contentReviewDate` |
| Speakable / HowTo | Tıbbi iletişim riski |

## Manuel ops

1. Vercel: blog/niş GA ID
2. GA4 dönüşümler: `phone_click`, `whatsapp_click`, `contact_click`, `form_submit`, `ai_referral`
3. GSC / GBP
