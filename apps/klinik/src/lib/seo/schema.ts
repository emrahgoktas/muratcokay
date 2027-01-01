import { contentReviewDate, doctor } from "@muratcokay/content";

import {
  locationCatalog,
  serviceCatalog,
  serviceCategories,
  serviceDetailTemplate,
  serviceDocumentTitles,
  siteContent,
} from "@/lib/content";
import { serviceFaqs } from "@/lib/service-faqs";
import { serviceLongform } from "@/lib/service-longform";
import {
  absoluteMediaUrl,
  mediaCatalog,
  mediaForService,
  type MediaAsset,
} from "@/lib/media/catalog";

type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export type JsonLdNode = {
  "@type": string | string[];
  "@id"?: string;
  [key: string]: JsonLdValue | undefined;
};

export type JsonLdSchema = {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type BreadcrumbItem = {
  name: string;
  path: string;
};

const siteUrl = siteContent.seo.siteUrl;
const phone = siteContent.contact.phone.href.replace("tel:", "");

const contactPointNodes = [
  {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: phone,
    areaServed: "TR",
    availableLanguage: "tr",
  },
  {
    "@type": "ContactPoint",
    contactType: "randevu",
    telephone: phone,
    areaServed: "TR",
    availableLanguage: "tr",
  },
];

export const schemaIds = {
  physician: `${siteUrl}/#physician`,
  person: `${siteUrl}/#person`,
  clinic: `${siteUrl}/#clinic`,
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
} as const;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: siteContent.contact.address,
  addressLocality: "Merkez",
  addressRegion: "YALOVA",
  postalCode: "77100",
  addressCountry: "TR",
};

const geo = {
  "@type": "GeoCoordinates",
  latitude: "40.655",
  longitude: "29.276",
};

function pageId(path: string, hash: string) {
  return `${new URL(path, siteUrl).toString()}#${hash}`;
}

export function buildGraph(
  ...nodes: Array<JsonLdNode | JsonLdNode[] | undefined | false | null>
): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.flat().filter((node): node is JsonLdNode => Boolean(node)),
  };
}

export function generatePhysicianSchema(): JsonLdNode {
  return {
    "@type": "Physician",
    "@id": schemaIds.physician,
    name: doctor.fullName,
    alternateName: [
      "Murat Yaşar Çokay",
      "Dr. Murat Çokay",
      "Uzm. Dr. Murat Çokay",
    ],
    honorificPrefix: doctor.honorificPrefix,
    url: `${siteUrl}/hakkimda`,
    image: absoluteMediaUrl(siteUrl, mediaCatalog.portrait),
    telephone: phone,
    email: siteContent.contact.email.display,
    jobTitle: doctor.jobTitle,
    description: doctor.shortBio,
    address: postalAddress,
    knowsAbout: [
      ...Object.values(serviceCategories),
      ...serviceCatalog.map((service) => service.baslik),
    ],
    worksFor: { "@id": schemaIds.clinic },
    affiliation: { "@id": schemaIds.organization },
    sameAs: [...doctor.sameAs],
  };
}

export function generatePersonSchema(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": schemaIds.person,
    name: doctor.fullName,
    honorificPrefix: doctor.honorificPrefix,
    url: `${siteUrl}/hakkimda`,
    image: absoluteMediaUrl(siteUrl, mediaCatalog.portrait),
    jobTitle: doctor.jobTitle,
    description: doctor.shortBio,
    worksFor: { "@id": schemaIds.clinic },
    sameAs: [...doctor.sameAs],
  };
}

export function generateMedicalClinicSchema(): JsonLdNode {
  return {
    "@type": "MedicalClinic",
    "@id": schemaIds.clinic,
    name: siteContent.brand.siteName,
    url: siteUrl,
    telephone: phone,
    email: siteContent.contact.email.display,
    address: postalAddress,
    geo,
    image: absoluteMediaUrl(siteUrl, mediaCatalog.hero),
    employee: { "@id": schemaIds.physician },
    contactPoint: contactPointNodes,
    availableService: serviceCatalog.map((service) => ({
      "@id": pageId(`/hizmetler/${service.slug}`, "procedure"),
    })),
    openingHours: "Mo-Sa 09:00-18:00",
    priceRange: "$$",
  };
}

export function generateOrganizationSchema(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": schemaIds.organization,
    name: siteContent.brand.siteName,
    alternateName: [
      "Yalova Medikal Estetik",
      "Yalova GETAT",
      siteContent.brand.tagline,
    ],
    url: siteUrl,
    logo: `${siteUrl}/media/uzm-dr-yasar-murat-cokay-portre.jpg`,
    telephone: phone,
    email: siteContent.contact.email.display,
    address: postalAddress,
    founder: { "@id": schemaIds.physician },
    contactPoint: contactPointNodes,
    knowsAbout: [
      "Yalova medikal estetik",
      "Yalova GETAT",
      "Yalova hacamat",
      "Yalova akupunktur",
      "Yalova botulinum toksini uygulaması",
      "Yalova botoks",
      ...Object.values(serviceCategories),
    ],
  };
}

export function generateWebSiteSchema(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": schemaIds.website,
    name: siteContent.brand.siteName,
    alternateName: "Yalova Medikal Estetik ve GETAT",
    url: siteUrl,
    inLanguage: "tr-TR",
    keywords:
      "Yalova medikal estetik, Yalova GETAT, Uzm. Dr. Yaşar Murat Çokay",
    publisher: { "@id": schemaIds.organization },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/arama?q={search_term_string}`,
      },
      "query-input": {
        "@type": "PropertyValueSpecification",
        valueRequired: true,
        valueName: "search_term_string",
      },
    },
  };
}

export function generateMedicalProcedureSchema(hizmet: {
  slug: string;
  baslik: string;
  kisaAciklama: string;
  path?: string;
  areaServed?: string;
  bodyLocation?: string;
  howPerformed?: string;
  preparation?: string;
  followup?: string;
  contraindication?: string;
}): JsonLdNode {
  const path = hizmet.path ?? `/hizmetler/${hizmet.slug}`;
  return {
    "@type": "MedicalProcedure",
    "@id": pageId(path, "procedure"),
    name: hizmet.baslik,
    description: hizmet.kisaAciklama,
    url: new URL(path, siteUrl).toString(),
    procedureType: "https://schema.org/TherapeuticProcedure",
    howPerformed:
      hizmet.howPerformed ??
      "Hekim değerlendirmesi, bilgilendirilmiş rıza ve kişiye özel planlama sonrasında uygulanır.",
    ...(hizmet.bodyLocation ? { bodyLocation: hizmet.bodyLocation } : {}),
    ...(hizmet.preparation ? { preparation: hizmet.preparation } : {}),
    ...(hizmet.followup ? { followup: hizmet.followup } : {}),
    ...(hizmet.contraindication
      ? { contraindication: hizmet.contraindication }
      : {}),
    provider: { "@id": schemaIds.physician },
    ...(hizmet.areaServed
      ? {
          areaServed: {
            "@type": "AdministrativeArea",
            name: hizmet.areaServed,
          },
        }
      : {}),
  };
}

export function generateFAQSchema(
  sorular: readonly FaqItem[],
  pagePath: string,
): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": pageId(pagePath, "faq"),
    mainEntity: sorular.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(yol: readonly BreadcrumbItem[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": pageId(yol[yol.length - 1]?.path ?? "/", "breadcrumb"),
    itemListElement: yol.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}

export function generateArticleSchema(yazi: {
  title: string;
  description: string;
  path: string;
  dateModified?: string;
  wordCount?: number;
}): JsonLdNode {
  return {
    "@type": "Article",
    "@id": pageId(yazi.path, "article"),
    headline: yazi.title,
    description: yazi.description,
    url: new URL(yazi.path, siteUrl).toString(),
    inLanguage: "tr-TR",
    author: { "@id": schemaIds.physician },
    publisher: { "@id": schemaIds.organization },
    ...(yazi.dateModified ? { dateModified: yazi.dateModified } : {}),
    ...(yazi.wordCount ? { wordCount: yazi.wordCount } : {}),
  };
}

export function generateLocalBusinessSchema(location: {
  name: string;
  slug: string;
}): JsonLdNode {
  const path = `/bolgeler/${location.slug}`;
  return {
    "@type": ["LocalBusiness", "MedicalClinic"],
    "@id": pageId(path, "localbusiness"),
    name: `${siteContent.brand.name} — ${location.name}`,
    url: new URL(path, siteUrl).toString(),
    telephone: phone,
    email: siteContent.contact.email.display,
    address: postalAddress,
    geo,
    image: absoluteMediaUrl(siteUrl, mediaCatalog.termal),
    areaServed: {
      "@type": "AdministrativeArea",
      name: location.name,
    },
    parentOrganization: { "@id": schemaIds.clinic },
    employee: { "@id": schemaIds.physician },
  };
}

export function generateImageObjectSchema(
  media: MediaAsset,
  path = "/",
): JsonLdNode {
  const url = absoluteMediaUrl(siteUrl, media);
  return {
    "@type": "ImageObject",
    "@id": pageId(path, `image-${media.id}`),
    url,
    contentUrl: url,
    caption: media.alt,
    description: media.alt,
    inLanguage: "tr-TR",
    representativeOfPage: media.role === "hero",
    creator: { "@id": schemaIds.physician },
  };
}

export function generateItemListSchema(
  name: string,
  path: string,
  items: readonly { name: string; path: string }[],
): JsonLdNode {
  return {
    "@type": "ItemList",
    "@id": pageId(path, "itemlist"),
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: new URL(item.path, siteUrl).toString(),
    })),
  };
}

const coreNodes = () => [
  generatePhysicianSchema(),
  generateOrganizationSchema(),
];

export function homePageGraph(): JsonLdSchema {
  return buildGraph(
    ...coreNodes(),
    generateWebSiteSchema(),
    generateMedicalClinicSchema(),
    generateBreadcrumbSchema([{ name: "Ana Sayfa", path: "/" }]),
    generateImageObjectSchema(mediaCatalog.portrait, "/"),
    generateImageObjectSchema(mediaCatalog.hero, "/"),
  );
}

export function contactPageGraph(): JsonLdSchema {
  return buildGraph(
    ...coreNodes(),
    generateMedicalClinicSchema(),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "İletişim", path: "/iletisim" },
    ]),
    generateImageObjectSchema(mediaCatalog.hero, "/iletisim"),
  );
}

export function aboutPageGraph(): JsonLdSchema {
  return buildGraph(
    ...coreNodes(),
    generatePersonSchema(),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Hakkımda", path: "/hakkimda" },
    ]),
    generateImageObjectSchema(mediaCatalog.portrait, "/hakkimda"),
  );
}

export function getatPageGraph(): JsonLdSchema {
  return buildGraph(
    ...coreNodes(),
    healthWebPage({
      name: "Yalova'da GETAT bilgilendirme",
      description:
        "Yalova Merkez'de hacamat, akupunktur, ozon, tıbbi sülük ve fibromiyalji desteği hakkında GETAT bilgilendirme. Tanı veya sonuç vaadi yoktur.",
      path: "/getat",
    }),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "GETAT", path: "/getat" },
    ]),
    generateFAQSchema(
      [
        {
          question: "GETAT nedir, ilaç tedavisinin yerini alır mı?",
          answer:
            "Geleneksel ve tamamlayıcı tıp (GETAT), yetkili hekim ortamında konuşulabilen destek yaklaşımlarını kapsar. Mevcut tanı, ilaç veya branş takibinin yerine geçmez.",
        },
        {
          question: "Hacamat herkese uygulanır mı?",
          answer:
            "Hayır. Anemi, kanama eğilimi, kan sulandırıcı kullanım, gebelik ve aktif cilt enfeksiyonu planı erteleyebilir. Karar muayeneye aittir.",
        },
        {
          question: "Akupunktur kaç seans sürer?",
          answer:
            "Sabit seans paketi yoktur. Yanıt ve tahammül izlenerek plan konuşulur. Sonuç vaadi kurulmaz.",
        },
        {
          question: "Bu sayfa kişisel tedavi planı mıdır?",
          answer:
            "Değildir. Genel bilgilendirme amaçlıdır; tanı veya sonuç vaadi içermez. Uygunluk hekim değerlendirmesiyle belirlenir.",
        },
      ],
      "/getat",
    ),
  );
}

export function servicesIndexGraph(): JsonLdSchema {
  return buildGraph(
    ...coreNodes(),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Hizmetler", path: "/hizmetler" },
    ]),
    generateItemListSchema(
      "Yalova medikal estetik ve bütüncül sağlık hizmetleri",
      "/hizmetler",
      serviceCatalog.map((service) => ({
        name: service.baslik,
        path: `/hizmetler/${service.slug}`,
      })),
    ),
  );
}

function healthWebPage(input: {
  name: string;
  description: string;
  path: string;
  dateModified?: string;
}): JsonLdNode {
  const modified = input.dateModified ?? contentReviewDate;
  return {
    "@type": "MedicalWebPage",
    "@id": pageId(input.path, "webpage"),
    name: input.name,
    description: input.description,
    url: new URL(input.path, siteUrl).toString(),
    inLanguage: "tr-TR",
    dateModified: modified,
    lastReviewed: modified,
    author: {
      "@type": "Physician",
      name: doctor.fullName,
      honorificPrefix: doctor.honorificPrefix,
      jobTitle: doctor.jobTitle,
      url: `${siteUrl}/hakkimda`,
    },
    reviewedBy: { "@id": schemaIds.physician },
  };
}

export function servicePageGraph(hizmet: {
  slug: string;
  baslik: string;
  kisaAciklama: string;
  sonGuncelleme?: string;
}): JsonLdSchema {
  const path = `/hizmetler/${hizmet.slug}`;
  const longform =
    hizmet.slug in serviceLongform
      ? serviceLongform[hizmet.slug as keyof typeof serviceLongform]
      : undefined;
  const documentCopy =
    serviceDocumentTitles[hizmet.slug as keyof typeof serviceDocumentTitles];
  const specificFaqs = serviceFaqs[hizmet.slug as keyof typeof serviceFaqs];
  const faqs = longform
    ? longform.faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
      }))
    : specificFaqs
      ? specificFaqs.map((faq) => ({
          question: faq.question,
          answer: faq.answer,
        }))
      : serviceDetailTemplate.faqs.map((faq) => ({
          question: faq.question,
          answer: faq.answer.replace("{service}", hizmet.baslik),
        }));
  const media = mediaForService(hizmet.slug);
  return buildGraph(
    ...coreNodes(),
    healthWebPage({
      name: hizmet.baslik,
      description: documentCopy?.description ?? hizmet.kisaAciklama,
      path,
      dateModified: hizmet.sonGuncelleme,
    }),
    generateMedicalProcedureSchema({
      ...hizmet,
      ...longform?.procedure,
    }),
    generateFAQSchema(faqs, path),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Hizmetler", path: "/hizmetler" },
      { name: hizmet.baslik, path },
    ]),
    generateImageObjectSchema(media, path),
  );
}

export function serviceLocationPageGraph(input: {
  service: { slug: string; baslik: string; kisaAciklama: string };
  location: { name: string; slug: string; fromName: string };
  servicePathSlug: string;
}): JsonLdSchema {
  const path = `/hizmetler/${input.servicePathSlug}/${input.location.slug}`;
  const faqs = [
    {
      question: `${input.location.fromName} gelen hastalar için ${input.service.baslik} kaç seans sürer?`,
      answer: `${input.service.baslik} için sabit bir seans sayısı bulunmaz. Planlama; değerlendirme bulguları, kullanılan yöntem ve kişisel gereksinimlere göre yapılır. ${input.location.fromName} ulaşım süresi de kontrol veya izlem planı oluşturulurken dikkate alınabilir.`,
    },
  ];
  return buildGraph(
    ...coreNodes(),
    healthWebPage({
      name: `${input.location.name} ${input.service.baslik}`,
      description: input.service.kisaAciklama,
      path,
    }),
    generateMedicalProcedureSchema({
      ...input.service,
      path,
      areaServed: input.location.name,
    }),
    generateLocalBusinessSchema(input.location),
    generateFAQSchema(faqs, path),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Hizmetler", path: "/hizmetler" },
      { name: input.service.baslik, path: `/hizmetler/${input.service.slug}` },
      { name: input.location.name, path },
    ]),
    generateImageObjectSchema(mediaForService(input.service.slug), path),
  );
}

export function locationsIndexGraph(): JsonLdSchema {
  return buildGraph(
    ...coreNodes(),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Bölgeler", path: "/bolgeler" },
    ]),
    generateItemListSchema(
      "Yalova ve çevre hizmet bölgeleri",
      "/bolgeler",
      locationCatalog.map((location) => ({
        name: location.name,
        path: `/bolgeler/${location.slug}`,
      })),
    ),
    generateImageObjectSchema(mediaCatalog.termal, "/bolgeler"),
  );
}

export function locationPageGraph(
  location: {
    name: string;
    slug: string;
    faqAnswer: string;
  },
  faqs?: readonly FaqItem[],
): JsonLdSchema {
  const path = `/bolgeler/${location.slug}`;
  const faqItems =
    faqs && faqs.length > 0
      ? faqs
      : [
          {
            question: `${location.name}'den kliniğe nasıl ulaşılır?`,
            answer: location.faqAnswer,
          },
        ];
  return buildGraph(
    ...coreNodes(),
    generateLocalBusinessSchema(location),
    generateFAQSchema(faqItems, path),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Bölgeler", path: "/bolgeler" },
      { name: location.name, path },
    ]),
    generateImageObjectSchema(mediaCatalog.termal, path),
  );
}

export function hazirlikPageGraph(): JsonLdSchema {
  const path = "/hazirlik";
  const url = new URL(path, siteUrl).toString();
  return buildGraph(
    ...coreNodes(),
    generateWebSiteSchema(),
    generateMedicalClinicSchema(),
    {
      "@type": "WebPage",
      "@id": pageId(path, "webpage"),
      name: "Muayene Öncesi Hazırlık ve Randevu Bilgilendirmesi",
      description:
        "Yalova Merkez klinik ziyareti öncesi hazırlık akışı ve kibar randevu / bilgi mesajı taslağı. Tanı veya sonuç vaadi yoktur.",
      url,
      inLanguage: "tr-TR",
      isPartOf: { "@id": schemaIds.website },
      about: { "@id": schemaIds.clinic },
    },
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Hazırlık", path },
    ]),
  );
}

export function richLocationGraph(input: {
  slug: string;
  name: string;
  h1: string;
  description: string;
  updated: string;
  faqs: readonly { question: string; answer: string }[];
}): JsonLdSchema {
  const path = `/bolgeler/${input.slug}`;
  const url = new URL(path, siteUrl).toString();
  return buildGraph(
    ...coreNodes(),
    generateLocalBusinessSchema({ name: input.name, slug: input.slug }),
    {
      "@type": "MedicalWebPage",
      "@id": pageId(path, "webpage"),
      name: input.h1,
      description: input.description,
      url,
      inLanguage: "tr-TR",
      dateModified: input.updated,
      lastReviewed: input.updated,
      reviewedBy: { "@id": schemaIds.physician },
    },
    generateFAQSchema(input.faqs, path),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Bölgeler", path: "/bolgeler" },
      { name: input.h1, path },
    ]),
  );
}

export function searchPageGraph(): JsonLdSchema {
  return buildGraph(
    ...coreNodes(),
    generateWebSiteSchema(),
    generateBreadcrumbSchema([
      { name: "Ana Sayfa", path: "/" },
      { name: "Arama", path: "/arama" },
    ]),
  );
}

/** Geriye dönük kullanım — layout yerine sayfa graph'ları tercih edilir. */
export const physicianSchema = generatePhysicianSchema();
export const medicalClinicSchema = generateMedicalClinicSchema();
export const medicalOrganizationSchema = buildGraph(
  generatePhysicianSchema(),
  generateMedicalClinicSchema(),
);
