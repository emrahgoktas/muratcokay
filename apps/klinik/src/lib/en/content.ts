import { clinicAddress, contact, doctor, sites } from "@muratcokay/content";

/** English informational layer — physician-authored, non-promotional. */
export const enSite = {
  siteUrl: sites.klinik,
  brand: {
    name: "Specialist Dr. Yaşar Murat Çokay",
    tagline: "Medical Aesthetics & Traditional Complementary Medicine",
    siteName: "Specialist Dr. Yaşar Murat Çokay — Yalova",
  },
  locale: "en",
  contact: {
    address: "Fevzi Çakmak Mah. Bora Sk. No:17/A, Merkez, Yalova, Türkiye",
    addressCanonical: clinicAddress,
    phone: {
      display: "+90 505 244 51 23",
      href: contact.phone.href,
    },
    whatsapp: {
      href: contact.whatsapp.href,
      label: "WhatsApp",
    },
    email: contact.email,
    workingHours: "Appointments by prior arrangement.",
  },
  physician: {
    fullName: doctor.fullName,
    honorificPrefix: "Specialist Dr.",
    name: "Specialist Dr. Yaşar Murat Çokay",
    jobTitle: "Specialist Physician",
    shortBio:
      "Specialist Dr. Yaşar Murat Çokay provides physician evaluation in medical aesthetics and traditional and complementary medicine (GETAT) at his clinic in Yalova City Center, Türkiye. Pages are for general information only; they do not constitute diagnosis or an outcome guarantee.",
  },
  disclaimer:
    "For general informational purposes only; does not constitute diagnosis or outcome guarantee; suitability is evaluated in person by the physician.",
  travel: {
    title: "Practical orientation",
    paragraphs: [
      "The clinic is in Yalova City Center, Türkiye. Yalova Termal hot springs are about 12 km from the city center.",
      "Ferry services from Istanbul (Yenikapı or Pendik) typically take around 75 minutes to Yalova, depending on schedule and weather. Local road transfer from the pier to the clinic should be planned separately.",
    ],
  },
  home: {
    title: "Physician information in English — Yalova, Türkiye",
    description:
      "Calm, physician-authored informational pages about medical aesthetics and GETAT topics at Specialist Dr. Yaşar Murat Çokay’s clinic in Yalova City Center. Not a promotional or medical-tourism offer.",
    intro: [
      "This English section summarizes selected topics discussed at the clinic of Specialist Dr. Yaşar Murat Çokay in Yalova City Center, Türkiye. It is written for readers who prefer English and need factual orientation before an in-person visit.",
      "International health tourism authorization status is not claimed on these pages. There are no commercial figures, offers, or outcome promises. Suitability for any application is decided only after face-to-face physician evaluation.",
    ],
  },
  treatmentsNavTitle: "Informational topics",
  medicalAestheticsLabel: "Medical aesthetics",
  getatLabel: "Traditional & complementary medicine (GETAT)",
  contactCta: {
    title: "Contact",
    body: "You may call or write via WhatsApp to arrange an appointment. Clinical decisions are made only after in-person evaluation.",
    phone: "Call",
    whatsapp: "WhatsApp",
  },
  turkishSiteLink: "Turkish site",
  englishLabel: "EN",
} as const;

export type EnTreatmentCategory = "medical-aesthetics" | "getat";
