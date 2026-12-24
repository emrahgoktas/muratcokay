import type { EnTreatmentCategory } from "./content";

export type EnFaq = {
  question: string;
  answer: string;
};

export type EnTreatment = {
  slug: string;
  category: EnTreatmentCategory;
  title: string;
  metaTitle: string;
  description: string;
  overview: readonly string[];
  consultation: {
    title: string;
    items: readonly string[];
  };
  considerations: {
    title: string;
    pre: readonly string[];
    post: readonly string[];
  };
  contraindications: {
    title: string;
    intro: string;
    items: readonly string[];
  };
  faqs: readonly EnFaq[];
  /** Matching Turkish service page for hreflang. */
  trPath: string;
};

export const enTreatments: readonly EnTreatment[] = [
  {
    slug: "botox",
    category: "medical-aesthetics",
    title: "Botulinum Toxin (Botox) Evaluation & Information",
    metaTitle: "Botulinum Toxin Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "Neutral information on botulinum toxin evaluation at Specialist Dr. Yaşar Murat Çokay’s Yalova clinic. For general information only; suitability is assessed in person.",
    overview: [
      "Botulinum toxin type A is a prescription medicine used in selected facial muscles to temporarily reduce contraction intensity. Licensed dermatologic uses commonly discussed in public summaries include lines between the eyebrows, crow’s feet, and, in some settings, axillary hyperhidrosis.",
      "Effect duration in published summaries is often described as roughly three to four months, with individual variation. This page does not set a personal plan, dose, or expected appearance.",
      "At the Yalova clinic, the physician examines anatomy, medical history, and expectations before deciding whether an application is appropriate.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Medical history, current medicines, and prior facial procedures",
        "Dynamic versus resting lines and the muscles involved",
        "Goals and limitations; what the medicine can and cannot address",
        "Whether another approach or no application is more suitable",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Share a complete medicine and allergy list, including products that may increase bruising.",
        "Makeup and skin cleansing may be discussed before injection.",
        "Pregnancy, breastfeeding, infection at the injection site, and neuromuscular conditions require the physician to check product information and apply clinical judgment.",
      ],
      post: [
        "Mild redness or small bruises can occur; cold compresses are sometimes discussed for comfort.",
        "Most people return to ordinary daily activities shortly afterward; individual advice may differ.",
        "Follow-up timing, if any, is decided after the visit—not from this page.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "Suitability is individual. The following are examples of situations commonly checked; they are not a complete screening list.",
      items: [
        "Known hypersensitivity to botulinum toxin products or formulation components",
        "Active infection at a planned injection site",
        "Certain neuromuscular disorders, as assessed by the physician",
        "Pregnancy or breastfeeding, pending product guidance and clinical judgment",
        "Unrealistic expectations or requests outside medical indication",
      ],
    },
    faqs: [
      {
        question: "Is this page a personal treatment plan?",
        answer:
          "No. It provides general information. Dose, sites, and timing are decided only after in-person evaluation.",
      },
      {
        question: "How long does the effect typically last in published summaries?",
        answer:
          "Public dermatology summaries often cite roughly three to four months, with variation between people and areas.",
      },
      {
        question: "Will the visit always include an injection?",
        answer:
          "No. The physician may defer or decline an application when history, anatomy, or expectations make it unsuitable.",
      },
      {
        question: "Are facial photographs or outcome claims used here?",
        answer:
          "No. This English section avoids comparative appearance claims and patient stories.",
      },
      {
        question: "Can medicines that affect bleeding stop the visit?",
        answer:
          "They may increase bruising risk and are discussed together with the prescribing clinician’s advice. They are not automatically a reason to proceed or cancel without assessment.",
      },
    ],
    trPath: "/hizmetler/botoks",
  },
  {
    slug: "dermal-fillers",
    category: "medical-aesthetics",
    title: "Hyaluronic Acid Dermal Fillers Information",
    metaTitle: "Dermal Fillers Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "Informational overview of hyaluronic acid dermal filler evaluation in Yalova. General information only; not a diagnosis or outcome promise.",
    overview: [
      "Hyaluronic acid dermal fillers are soft-tissue materials used to support volume or contour in selected facial areas after physician assessment of anatomy and medical suitability.",
      "Product choice, placement depth, and volume—if any—are clinical decisions. This page does not compare brands or promise a particular appearance.",
      "Regulatory and professional guidance emphasize informed consent, sterile technique, and awareness of rare but serious vascular complications.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Facial proportions, tissue quality, and asymmetry",
        "Prior filler or surgical history and imaging needs, if any",
        "Medicines, allergies, and autoimmune or inflammatory conditions",
        "Whether filler, another modality, or observation is appropriate",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Disclose recent dental work, facial infections, or planned procedures.",
        "Discuss products that may increase bruising with the physician.",
        "Understand that swelling in the first days is common and not a final appearance.",
      ],
      post: [
        "Local swelling, tenderness, or bruising may occur and usually settle over days.",
        "Urgent medical attention is needed for severe pain, blanching, vision changes, or progressive discoloration.",
        "Touch-ups, if considered, are scheduled only after assessment—not by self-directed request alone.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "Examples of situations that often require delay or avoidance; the physician decides based on examination.",
      items: [
        "Active skin infection or inflammation in the treatment area",
        "Known hypersensitivity to hyaluronic acid fillers or related components",
        "Certain autoimmune or uncontrolled systemic conditions, as clinically judged",
        "Pregnancy or breastfeeding when product guidance and clinical judgment advise against use",
        "Expectation of permanent change from a temporary material",
      ],
    },
    faqs: [
      {
        question: "Are dermal fillers permanent?",
        answer:
          "Hyaluronic acid fillers are generally temporary. Duration varies by product, area, and individual metabolism.",
      },
      {
        question: "Does this page recommend a volume or brand?",
        answer:
          "No. Product and volume decisions belong to the in-person consultation.",
      },
      {
        question: "What warning signs need urgent attention?",
        answer:
          "Severe pain, skin blanching, vision changes, or spreading discoloration require immediate medical contact.",
      },
      {
        question: "Can fillers replace surgery?",
        answer:
          "They address selected soft-tissue concerns only. Surgical indications are outside the scope of this informational page.",
      },
      {
        question: "Are commercial figures listed here?",
        answer:
          "No. This section does not publish commercial figures or promotional offers.",
      },
    ],
    trPath: "/hizmetler/dolgu",
  },
  {
    slug: "mesotherapy",
    category: "medical-aesthetics",
    title: "Mesotherapy & Skin Rejuvenation Information",
    metaTitle: "Mesotherapy Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "General information on mesotherapy evaluation for skin-related concerns in Yalova. Suitability is determined by the physician in person.",
    overview: [
      "Mesotherapy refers to micro-injection techniques that deliver selected substances into superficial skin layers. Formulations and indications vary; there is no single universal protocol.",
      "At this clinic, mesotherapy is discussed only after examining skin type, medical history, and the specific concern. The page does not claim rejuvenation outcomes.",
      "Content, session spacing, and whether mesotherapy is appropriate at all are clinical judgments.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Skin condition, sun damage pattern, and concurrent topical regimens",
        "Allergy history and prior injectable procedures",
        "Whether the concern is better addressed by another method or observation",
        "Informed consent covering expected sensations and possible reactions",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Avoid assuming a fixed number of sessions; planning follows assessment.",
        "Active dermatitis or infection in the area usually leads to postponement.",
        "Sun exposure habits and skincare products are checked for compatibility.",
      ],
      post: [
        "Temporary redness, pinpoint marks, or mild swelling may occur.",
        "Aftercare may include gentle cleansing and sun protection as advised.",
        "Report unusual pain, spreading redness, or fever promptly.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "The following examples often prompt deferral; they do not replace a full medical interview.",
      items: [
        "Infection or open wounds at intended sites",
        "Known allergy to proposed formulation components",
        "Pregnancy or breastfeeding when clinical judgment advises delay",
        "Uncontrolled systemic illness affecting wound healing or immunity",
        "Requests framed as certain skin transformation"
      ],
    },
    faqs: [
      {
        question: "Is mesotherapy the same as filler?",
        answer:
          "No. Mesotherapy typically uses different materials and depths than hyaluronic acid volume fillers.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "There is no fixed count on this page. Any plan is individualized after examination.",
      },
      {
        question: "Does mesotherapy diagnose skin disease?",
        answer:
          "No. Diagnostic work-up, when needed, is separate from informational discussion of the technique.",
      },
      {
        question: "Can I combine it with other procedures on the same day?",
        answer:
          "Combination decisions depend on skin status and medical judgment; they are not predetermined here.",
      },
      {
        question: "Are results promised?",
        answer:
          "No. This section avoids outcome promises and comparative marketing language.",
      },
    ],
    trPath: "/hizmetler/mezoterapi",
  },
  {
    slug: "prp",
    category: "medical-aesthetics",
    title: "Face & Hair PRP Application Information",
    metaTitle: "PRP Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "Informational page on platelet-rich plasma (PRP) discussion for face and scalp at the Yalova clinic. General information only.",
    overview: [
      "Platelet-rich plasma (PRP) involves processing a small autologous blood sample to concentrate platelets and related factors, then applying the preparation to selected facial or scalp areas when clinically appropriate.",
      "Evidence and protocols vary by indication. This page does not assert hair regrowth or skin renewal as a certainty.",
      "Laboratory handling, injection or application method, and session spacing—if any—are determined after physician evaluation.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Hair or skin history, prior treatments, and realistic goals",
        "Blood disorders, anticoagulants, and infection risk",
        "Whether PRP, another approach, or referral is more suitable",
        "Consent covering blood draw, local sensations, and possible downtime",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Hydration and recent illness are checked before blood draw.",
        "Anticoagulant or antiplatelet medicines require coordinated clinical judgment.",
        "Scalp or facial infection usually leads to postponement.",
      ],
      post: [
        "Local tenderness, redness, or temporary swelling can occur.",
        "Avoid assuming immediate visible change; any follow-up interval is individualized.",
        "Contact the clinic for escalating pain, spreading redness, or fever.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "Examples that frequently require delay or avoidance; final decisions remain clinical.",
      items: [
        "Platelet disorders or significant anemia, as assessed by the physician",
        "Active infection in the target area",
        "Inability to undergo venipuncture safely",
        "Pregnancy or breastfeeding when judgment advises deferral",
        "Expectation of a certain cosmetic or hair outcome"
      ],
    },
    faqs: [
      {
        question: "Is PRP from my own blood?",
        answer:
          "Yes. Autologous blood is processed under clinical conditions; donor plasma is not described on this page.",
      },
      {
        question: "Does PRP replace medical hair diagnosis?",
        answer:
          "No. Underlying causes of hair shedding may need separate evaluation.",
      },
      {
        question: "Is a fixed session series published here?",
        answer:
          "No. Session planning, if appropriate, follows examination.",
      },
      {
        question: "Are comparative appearance photographs shown?",
        answer:
          "No. This English section does not use comparative patient imagery.",
      },
      {
        question: "Can PRP be combined with mesotherapy?",
        answer:
          "Combination is a clinical decision based on indication and skin or scalp status, not a preset offer.",
      },
    ],
    trPath: "/hizmetler/sac-dokulmesi-tedavisi",
  },
  {
    slug: "non-surgical-facial-rejuvenation",
    category: "medical-aesthetics",
    title: "Non-Surgical Facial Rejuvenation (Liquid Facelift) Information",
    metaTitle:
      "Non-Surgical Facial Rejuvenation Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "Neutral information on non-surgical facial rejuvenation concepts discussed in Yalova. Not a surgical alternative claim or promised result.",
    overview: [
      "“Liquid facelift” is an informal term for combining injectable approaches—such as carefully planned fillers and, when indicated, neuromodulators—to support facial balance without surgery.",
      "It is not a single product and not a substitute for surgical facelift when surgery is indicated. Planning focuses on anatomy, safety, and proportionate change.",
      "This page explains the concept for orientation only. No combination protocol is prescribed online.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Facial aging pattern, volume distribution, and muscle activity",
        "Prior injectables, surgery, or energy-based procedures",
        "Medical suitability for each proposed modality",
        "Whether staged care, a single modality, or no intervention is wiser",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Clarify priorities; not every facial concern belongs in one visit.",
        "Discuss medicines and conditions that affect bleeding or healing.",
        "Understand staged plans may span multiple appointments.",
      ],
      post: [
        "Swelling and bruising risk depends on the techniques used.",
        "Emergency warning signs for vascular compromise are explained when fillers are involved.",
        "Photographic comparison marketing is not part of this informational section.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "Situations that often limit or postpone combined injectable plans include the following examples.",
      items: [
        "Active facial infection or uncontrolled inflammatory skin disease",
        "Contraindications to any individual component of a proposed plan",
        "Pregnancy or breastfeeding when relevant product guidance advises against use",
        "Expectation of surgical-level change from injectables alone",
        "Inability to attend follow-up if clinically needed",
      ],
    },
    faqs: [
      {
        question: "Is a liquid facelift the same as surgery?",
        answer:
          "No. It refers to non-surgical injectable strategies and does not replace indicated surgery.",
      },
      {
        question: "Which products are used?",
        answer:
          "Specific products are chosen only after examination and are not advertised on this page.",
      },
      {
        question: "Will one visit complete the plan?",
        answer:
          "Not necessarily. Safety and proportion often favor staged decisions.",
      },
      {
        question: "Are outcomes promised?",
        answer:
          "No. Outcomes vary; this section does not promise appearance changes.",
      },
      {
        question: "Where is the clinic?",
        answer:
          "Fevzi Çakmak Mah. Bora Sk. No:17/A, Merkez, Yalova, Türkiye.",
      },
    ],
    trPath: "/hizmetler/sivi-yuz-germe",
  },
  {
    slug: "ozone-therapy",
    category: "getat",
    title: "Medical Ozone Therapy Information",
    metaTitle: "Medical Ozone Therapy Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "Informational overview of medical ozone therapy evaluation under physician supervision in Yalova. Not a promotional health-tourism offer.",
    overview: [
      "Medical ozone applications in Turkey are discussed within traditional and complementary medicine (GETAT) frameworks and require physician evaluation in an appropriate clinical setting.",
      "Systemic and local routes are not interchangeable. This page does not describe home devices, inhalation of ambient ozone, or self-mixing protocols.",
      "Literature notes situations—such as significant G6PD deficiency or early pregnancy—where systemic approaches may be deferred. Individual decisions remain clinical.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Symptoms, prior diagnoses, and concurrent treatments",
        "Laboratory or history findings relevant to oxygen–oxidative load (for example G6PD when indicated)",
        "Which route, if any, is medically reasonable—or whether ozone is not appropriate",
        "Consent covering method, sensations, and monitoring",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Bring medicine lists, including ACE inhibitors and thyroid medicines when relevant.",
        "Do not stop prescribed medicines based on this webpage.",
        "Respiratory distress is an emergency matter, not a clinic scheduling detail.",
      ],
      post: [
        "Follow the exit instructions given after the visit.",
        "Report unusual shortness of breath, chest pain, or severe dizziness promptly.",
        "Additional sessions are never automatic; each step is reassessed.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "Examples frequently discussed in ozone literature and clinical practice; the list is not exhaustive.",
      items: [
        "Significant G6PD deficiency when systemic ozone is under consideration",
        "Early pregnancy when deferral is clinically advised",
        "Uncontrolled hyperthyroidism or serious circulatory instability",
        "Active bleeding situations as judged by the physician",
        "Requests for unsupervised or home ozone generation",
      ],
    },
    faqs: [
      {
        question: "Is medical ozone the same as air pollution ozone?",
        answer:
          "Ambient ozone is a respiratory irritant. Medical discussion refers to controlled clinical methods, not inhaling room ozone.",
      },
      {
        question: "Are doses published here?",
        answer:
          "No. Parameters are not provided on this informational page.",
      },
      {
        question: "Can ozone replace specialist care for chronic disease?",
        answer:
          "No. Existing medical care should continue under the responsible clinicians.",
      },
      {
        question: "Is HealthTürkiye certification claimed?",
        answer:
          "No. These pages do not claim international health tourism authorization.",
      },
      {
        question: "Where can I read Turkish GETAT notes?",
        answer:
          "The Turkish clinic site hosts related GETAT informational articles under /getat.",
      },
    ],
    trPath: "/hizmetler/ozon-tedavisi",
  },
  {
    slug: "medical-cupping-hijama",
    category: "getat",
    title: "Medical Cupping (Hijama) under Physician Supervision",
    metaTitle: "Medical Cupping (Hijama) Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "Physician-supervised medical cupping (hijama) information in Yalova. General orientation only; suitability is assessed in person.",
    overview: [
      "Medical cupping (hijama) uses cups on the skin, with or without controlled superficial skin interruption depending on the technique, within GETAT regulatory expectations in Turkey.",
      "Dry and wet methods are not identical. Hygiene, indication, and aftercare are part of physician-supervised practice.",
      "This page does not present cupping as a cure or as a substitute for emergency or specialist care.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Bleeding risk, anticoagulants, and platelet history",
        "Skin integrity and infection risk at proposed sites",
        "Whether cupping is appropriate beside existing treatments",
        "Consent covering sensation, marks, and aftercare",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Disclose bleeding disorders and blood-thinning medicines.",
        "Eat and hydrate according to advice given for your visit.",
        "Infection, fever, or unstable medical status usually leads to postponement.",
      ],
      post: [
        "Circular skin marks can appear and fade over days.",
        "Keep sites clean as instructed; report spreading redness or fever.",
        "Strenuous activity guidance is individualized after the session.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "Examples of situations that often preclude or delay cupping; clinical judgment prevails.",
      items: [
        "Uncontrolled bleeding disorders or unsafe anticoagulation status",
        "Infection or broken skin at intended cup sites",
        "Severe anemia or clinically significant hypotension as assessed",
        "Pregnancy-related restrictions when advised by the physician",
        "Demand for cupping as emergency treatment for acute neurologic or cardiac symptoms",
      ],
    },
    faqs: [
      {
        question: "Is hijama performed without a physician?",
        answer:
          "At this clinic, medical cupping is discussed and performed under physician supervision within applicable rules.",
      },
      {
        question: "Do dry and wet cupping differ?",
        answer:
          "Yes. Techniques and risk profiles differ; the method, if any, is chosen after evaluation.",
      },
      {
        question: "Will marks be permanent?",
        answer:
          "Temporary circular discoloration is common; lasting marks are not the intended goal and are discussed if relevant to skin type.",
      },
      {
        question: "Can cupping treat every complaint?",
        answer:
          "No. It is not presented as a universal remedy on this page.",
      },
      {
        question: "Are patient comments published here?",
        answer:
          "No. This English section does not publish patient comments.",
      },
    ],
    trPath: "/hizmetler/hacamat",
  },
  {
    slug: "acupuncture",
    category: "getat",
    title: "Medical Acupuncture Information",
    metaTitle: "Medical Acupuncture Information | Yalova | Specialist Dr. Yaşar Murat Çokay",
    description:
      "Informational page on medical acupuncture evaluation in Yalova. Complementary discussion only; not a diagnosis or promised result.",
    overview: [
      "Medical acupuncture uses fine needles at selected points as a complementary approach alongside—not instead of—appropriate medical care.",
      "Point selection, session length, and whether acupuncture is suitable depend on examination and concurrent therapies.",
      "Sterile single-use needles and physician oversight are part of safe practice discussions. This page does not publish point maps or treatment schedules.",
    ],
    consultation: {
      title: "What is evaluated during an in-person consultation",
      items: [
        "Primary complaints, prior diagnoses, and specialist follow-up",
        "Bleeding risk, pacemakers when electroacupuncture is considered, and infection risk",
        "Medicines that affect immunity or clotting",
        "Whether acupuncture, referral, or no needle-based care is appropriate",
      ],
    },
    considerations: {
      title: "General pre- and post-application considerations",
      pre: [
        "Share a full medicine and implant history.",
        "Do not present for needles with unexplained acute neurologic or cardiac symptoms—seek emergency care first.",
        "Skin infection at planned sites usually leads to postponement.",
      ],
      post: [
        "Mild bruising or transient fatigue can occur.",
        "Shortness of breath, severe dizziness, or neurologic deficits need urgent care.",
        "Further sessions are optional clinical decisions, not a prepaid series described here.",
      ],
    },
    contraindications: {
      title: "Who may not be suitable",
      intro:
        "Examples that often modify or prevent needle application; assessment is individual.",
      items: [
        "Uncontrolled bleeding tendency at the time of needling",
        "Infection over intended points",
        "Inability to remain still or consent meaningfully",
        "Certain implant or electroacupuncture interactions as judged clinically",
        "Expectation that acupuncture replaces emergency or oncologic care",
      ],
    },
    faqs: [
      {
        question: "Is acupuncture painful?",
        answer:
          "Sensation varies. Many people feel brief pinpoint feelings; comfort is monitored during the visit.",
      },
      {
        question: "Does this page list diseases acupuncture cures?",
        answer:
          "No. The page avoids cure language and disease-claim lists.",
      },
      {
        question: "Can children follow adult point plans?",
        answer:
          "Pediatric planning is not copied from adult informational text and requires separate clinical judgment.",
      },
      {
        question: "Are needles reused?",
        answer:
          "Clinical practice discussed here assumes sterile single-use needles.",
      },
      {
        question: "How do I arrange a visit?",
        answer:
          "Call +90 505 244 51 23 or use WhatsApp. Suitability is confirmed only in person.",
      },
    ],
    trPath: "/hizmetler/akupunktur",
  },
] as const;

export type EnTreatmentSlug = (typeof enTreatments)[number]["slug"];

export function getEnTreatment(slug: string): EnTreatment | undefined {
  return enTreatments.find((treatment) => treatment.slug === slug);
}

export function enTreatmentPath(slug: string): string {
  return `/en/treatments/${slug}`;
}
