/**
 * Sağlık sayfalarındaki «Son güncelleme» ve JSON-LD dateModified.
 * Tek değer; yayın anında YYYY-MM-DD olarak buradan güncellenir.
 */
export const contentReviewDate = "2026-11-29" as const;

const MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
] as const;

/** `YYYY-MM-DD` → `29 Kasım 2026`. Saat dilimine bağlı değildir. */
export function formatReviewDate(iso: string = contentReviewDate) {
  const [year, month, day] = iso.split("-");
  const monthName = MONTHS[Number(month) - 1] ?? month;
  return `${Number(day)} ${monthName} ${year}`;
}

/** `YYYY-MM-DD` → `29.11.2026`. */
export function formatReviewDateNumeric(iso: string = contentReviewDate) {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}
