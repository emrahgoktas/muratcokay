import {
  AR_SITE_URL,
  arContact,
  arPhysician,
  type ArFaq,
  type ArTreatment,
} from "@/lib/ar/content";

type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export type ArJsonLdNode = {
  "@type": string | string[];
  "@id"?: string;
  [key: string]: JsonLdValue | undefined;
};

export type ArJsonLdSchema = {
  "@context": "https://schema.org";
  "@graph": ArJsonLdNode[];
};

const siteUrl = AR_SITE_URL;
const phone = arContact.phoneHref.replace("tel:", "");

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: "Fevzi Çakmak Mah. Bora Sk. No:17/A",
  addressLocality: "Merkez",
  addressRegion: "Yalova",
  postalCode: "77100",
  addressCountry: "TR",
};

function pageId(path: string, hash: string) {
  return `${new URL(path, siteUrl).toString()}#${hash}`;
}

function buildGraph(...nodes: ArJsonLdNode[]): ArJsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

function physicianNode(): ArJsonLdNode {
  return {
    "@type": "Physician",
    "@id": `${siteUrl}/ar#physician`,
    name: arPhysician.nameTr,
    alternateName: arPhysician.nameAr,
    honorificPrefix: "Uzm. Dr.",
    jobTitle: arPhysician.jobTitleAr,
    description: arPhysician.shortBioAr,
    url: `${siteUrl}/ar`,
    telephone: phone,
    email: arContact.emailDisplay,
    address: postalAddress,
    inLanguage: "ar",
  };
}

function breadcrumbNode(
  items: readonly { name: string; path: string }[],
): ArJsonLdNode {
  const last = items[items.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": pageId(last?.path ?? "/ar", "breadcrumb"),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}

function faqNode(faqs: readonly ArFaq[], path: string): ArJsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": pageId(path, "faq"),
    inLanguage: "ar",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function medicalWebPageNode(input: {
  name: string;
  description: string;
  path: string;
  dateModified: string;
}): ArJsonLdNode {
  return {
    "@type": "MedicalWebPage",
    "@id": pageId(input.path, "webpage"),
    name: input.name,
    description: input.description,
    url: new URL(input.path, siteUrl).toString(),
    inLanguage: "ar",
    dateModified: input.dateModified,
    lastReviewed: input.dateModified,
    author: { "@id": `${siteUrl}/ar#physician` },
    reviewedBy: { "@id": `${siteUrl}/ar#physician` },
  };
}

export function arLandingGraph(): ArJsonLdSchema {
  return buildGraph(
    physicianNode(),
    medicalWebPageNode({
      name: "معلومات طبية بالعربية — عيادة يالوفا",
      description: arPhysician.shortBioAr,
      path: "/ar",
      dateModified: "2026-12-24T00:00:00Z",
    }),
    breadcrumbNode([
      { name: "التركية", path: "/" },
      { name: "العربية", path: "/ar" },
    ]),
  );
}

export function arTreatmentGraph(treatment: ArTreatment): ArJsonLdSchema {
  const path = `/ar/treatments/${treatment.slug}`;
  return buildGraph(
    physicianNode(),
    medicalWebPageNode({
      name: treatment.titleAr,
      description: treatment.metaDescription,
      path,
      dateModified: treatment.dateModified,
    }),
    faqNode(treatment.faqs, path),
    breadcrumbNode([
      { name: "التركية", path: "/" },
      { name: "العربية", path: "/ar" },
      { name: treatment.titleAr, path },
    ]),
  );
}
