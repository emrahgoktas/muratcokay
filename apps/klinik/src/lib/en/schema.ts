import { contact, doctor, sites } from "@muratcokay/content";

import type { JsonLdNode, JsonLdSchema } from "@/lib/seo/schema";
import { buildGraph } from "@/lib/seo/schema";

import { enSite } from "./content";
import type { EnFaq, EnTreatment } from "./treatments";
import { enTreatmentPath } from "./treatments";

const siteUrl = sites.klinik;
const phone = contact.phone.href.replace("tel:", "");

function pageUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

function pageId(path: string, hash: string) {
  return `${pageUrl(path)}#${hash}`;
}

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: enSite.contact.addressCanonical,
  addressLocality: "Merkez",
  addressRegion: "Yalova",
  postalCode: "77100",
  addressCountry: "TR",
};

export function enPhysicianNode(): JsonLdNode {
  return {
    "@type": "Physician",
    "@id": pageId("/en", "physician"),
    name: doctor.fullName,
    honorificPrefix: enSite.physician.honorificPrefix,
    url: pageUrl("/en"),
    telephone: phone,
    email: contact.email.display,
    jobTitle: enSite.physician.jobTitle,
    description: enSite.physician.shortBio,
    address: postalAddress,
    knowsAbout: [
      "Medical aesthetics",
      "Traditional and complementary medicine",
      "Botulinum toxin",
      "Dermal fillers",
      "Mesotherapy",
      "PRP",
      "Medical ozone therapy",
      "Medical cupping",
      "Acupuncture",
    ],
  };
}

export function enFaqNode(faqs: readonly EnFaq[], path: string): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": pageId(path, "faq"),
    inLanguage: "en",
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

export function enBreadcrumbNode(
  items: readonly { name: string; path: string }[],
): JsonLdNode {
  const last = items[items.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": pageId(last?.path ?? "/en", "breadcrumb"),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export function enMedicalWebPageNode(input: {
  name: string;
  description: string;
  path: string;
}): JsonLdNode {
  return {
    "@type": "MedicalWebPage",
    "@id": pageId(input.path, "webpage"),
    name: input.name,
    description: input.description,
    url: pageUrl(input.path),
    inLanguage: "en",
    isAccessibleForFree: true,
    author: { "@id": pageId("/en", "physician") },
    about: {
      "@type": "Physician",
      name: doctor.fullName,
      honorificPrefix: enSite.physician.honorificPrefix,
    },
    specialty: "https://schema.org/MedicalSpecialty",
  };
}

export function enHomePageGraph(): JsonLdSchema {
  const path = "/en";
  return buildGraph(
    enPhysicianNode(),
    {
      "@type": "MedicalWebPage",
      "@id": pageId(path, "webpage"),
      name: enSite.home.title,
      description: enSite.home.description,
      url: pageUrl(path),
      inLanguage: "en",
      author: { "@id": pageId("/en", "physician") },
    },
    enBreadcrumbNode([
      { name: "English", path: "/en" },
    ]),
  );
}

export function enTreatmentPageGraph(treatment: EnTreatment): JsonLdSchema {
  const path = enTreatmentPath(treatment.slug);
  return buildGraph(
    enPhysicianNode(),
    enMedicalWebPageNode({
      name: treatment.title,
      description: treatment.description,
      path,
    }),
    enFaqNode(treatment.faqs, path),
    enBreadcrumbNode([
      { name: "English", path: "/en" },
      { name: "Treatments", path: "/en" },
      { name: treatment.title, path },
    ]),
  );
}
