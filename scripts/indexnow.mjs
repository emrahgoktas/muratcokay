/**
 * Değişen URL listesini IndexNow'a bildirir.
 * Kullanım: INDEXNOW_KEY=... node scripts/indexnow.mjs https://www.uzmdrmuratcokay.com.tr/getat
 * Anahtar dosyası her alan adında `/{anahtar}.txt` olarak durur.
 */
const key = process.env.INDEXNOW_KEY || "1b211d987e73b06559b70c630e9a518c";
const urls = process.argv.slice(2).filter((item) => item.startsWith("https://"));

if (urls.length === 0) {
  console.error("En az bir https URL verin.");
  process.exit(1);
}

const host = new URL(urls[0]).host;
const body = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: urls,
};

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});

console.log(response.status, await response.text());
if (!response.ok && response.status !== 202) process.exit(1);
