/**
 * 5 kelimelik shingle ve cümle tekrarı.
 * Çalıştırma: pnpm exec tsx scripts/shingle-duplicates.mts
 */
import { clusters, pillars } from "../apps/blog/src/data/authority/index.ts";

type Body = {
  slug: string;
  kind: "pillar" | "cluster";
  sentences: string[];
};

function sentencesOf(text: string) {
  return text
    .split(/(?<=[.!?])\s+/u)
    .map((sentence) => sentence.replace(/\s+/gu, " ").trim())
    .filter((sentence) => sentence.length > 0);
}

function bodyOf(item: {
  slug: string;
  introduction: readonly string[];
  sections: readonly {
    paragraphs: readonly string[];
    bullets?: readonly string[];
  }[];
  faqs?: readonly { question: string; answer: string }[];
}): string[] {
  const parts = [
    ...item.introduction,
    ...item.sections.flatMap((section) => [
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...(item.faqs ?? []).flatMap((faq) => [faq.question, faq.answer]),
  ];
  return parts.flatMap(sentencesOf);
}

function shingles(sentences: string[]) {
  const words = sentences
    .join(" ")
    .toLocaleLowerCase("tr-TR")
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .split(/\s+/u)
    .filter(Boolean);
  const out: string[] = [];
  for (let index = 0; index <= words.length - 5; index += 1) {
    out.push(words.slice(index, index + 5).join(" "));
  }
  return out;
}

const pages: Body[] = [
  ...pillars.map((pillar) => ({
    slug: pillar.slug,
    kind: "pillar" as const,
    sentences: bodyOf(pillar),
  })),
  ...clusters.map((cluster) => ({
    slug: cluster.slug,
    kind: "cluster" as const,
    sentences: bodyOf(cluster),
  })),
];

const sentencePages = new Map<string, Set<string>>();
for (const page of pages) {
  for (const sentence of new Set(page.sentences)) {
    const owners = sentencePages.get(sentence) ?? new Set<string>();
    owners.add(page.slug);
    sentencePages.set(sentence, owners);
  }
}

let repeatedWithin = 0;
let sentenceTotal = 0;
let worst = { slug: "", repeated: 0, total: 0, max: 0 };
for (const page of pages) {
  const counts = new Map<string, number>();
  for (const sentence of page.sentences) {
    counts.set(sentence, (counts.get(sentence) ?? 0) + 1);
  }
  const repeated = [...counts.values()].filter((count) => count > 1).length;
  const max = Math.max(...counts.values());
  sentenceTotal += page.sentences.length;
  repeatedWithin += repeated;
  if (repeated > worst.repeated) {
    worst = { slug: page.slug, repeated, total: page.sentences.length, max };
  }
}

const local = pages.filter(
  (page) => page.slug.includes("yapan-yerler") || page.slug.includes("alan-yerler"),
);
let localSentences = 0;
let localShared = 0;
for (const page of local) {
  for (const sentence of new Set(page.sentences)) {
    localSentences += 1;
    const owners = sentencePages.get(sentence);
    if (owners && owners.size >= 4) localShared += 1;
  }
}

const shinglePages = new Map<string, Set<string>>();
let shingleTotal = 0;
for (const page of pages) {
  for (const shingle of new Set(shingles(page.sentences))) {
    shingleTotal += 1;
    const owners = shinglePages.get(shingle) ?? new Set<string>();
    owners.add(page.slug);
    shinglePages.set(shingle, owners);
  }
}
const sharedShingles = [...shinglePages.values()].filter((owners) => owners.size >= 2).length;

const botoks = pages.find((page) => page.slug === "botoks-kimler-icin-uygundur");
const botoksCounts = new Map<string, number>();
for (const sentence of botoks?.sentences ?? []) {
  botoksCounts.set(sentence, (botoksCounts.get(sentence) ?? 0) + 1);
}
const botoksRepeated = [...botoksCounts.values()].filter((count) => count > 1).length;

console.log(
  JSON.stringify(
    {
      botoksSamePage: {
        sentences: botoks?.sentences.length ?? 0,
        repeatedSentences: botoksRepeated,
        maxRepeat: Math.max(0, ...botoksCounts.values()),
      },
      pages: pages.length,
      sentences: sentenceTotal,
      sentencesRepeatedOnSamePage: repeatedWithin,
      worstSamePage: worst,
      localPages: local.length,
      localUniqueSentences: localSentences,
      localSentencesOn3PlusOtherPages: localShared,
      localSharedRatio:
        localSentences === 0 ? 0 : Number((localShared / localSentences).toFixed(3)),
      uniqueShingles: shingleTotal,
      shinglesOn2PlusPages: sharedShingles,
      shingleDuplicateRatio:
        shingleTotal === 0 ? 0 : Number((sharedShingles / shingleTotal).toFixed(3)),
    },
    null,
    2,
  ),
);
