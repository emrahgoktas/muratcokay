"use client";

import { CheckCircle2, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { useMemo, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { contactHrefs } from "@/lib/contact-ui";

const phone = {
  display: "0505 244 51 23",
  href: "tel:+905052445123",
} as const;

type InterestId =
  | "hacamat-getat"
  | "akupunktur"
  | "ozon"
  | "fibromiyalji"
  | "botoks"
  | "dolgu-mezoterapi"
  | "genel";

type VisitorId = "ilk-kez" | "onceki-gorusme" | "yalova-disi";

type TimeId = "hafta-ici-sabah" | "hafta-ici-ogle" | "esnek";

type LanguageId = "tr" | "en" | "ar";

const interests: readonly {
  id: InterestId;
  label: string;
  checklist: readonly [string, string, string];
}[] = [
  {
    id: "hacamat-getat",
    label: "Hacamat / GETAT",
    checklist: [
      "Kullandığınız ilaçların ve varsa kan sulandırıcı tedavilerin güncel listesini yanınızda bulundurun.",
      "Hacamat değerlendirmesi öncesinde ağır bir öğün tercih etmemek, görüşmeyi daha sakin sürdürmenize yardımcı olabilir.",
      "Geçirdiğiniz cerrahi işlemler veya bilinen kronik durumlar hakkında kısa not tutmak, hekime soracağınız soruları netleştirir.",
    ],
  },
  {
    id: "akupunktur",
    label: "Akupunktur",
    checklist: [
      "Şu an kullandığınız ilaç ve takviyelerin listesini hazırlayın.",
      "Daha önce akupunktur veya benzeri bir yaklaşım deneyimlediyseniz, tarih ve kapsamı kısaca not edin.",
      "Görüşmeye rahat giysilerle gelmek, değerlendirme sırasında hareket kolaylığı sağlar.",
    ],
  },
  {
    id: "ozon",
    label: "Ozon Tedavisi",
    checklist: [
      "Mevcut sağlık takipleriniz ve yakın dönemde yapılan tetkik sonuçlarınız varsa yanınızda bulundurun.",
      "Kullandığınız ilaçların listesini ve bilinen alerjilerinizi yazılı olarak getirin.",
      "Görüşme öncesinde aklınıza gelen soruları kısa maddeler hâlinde yazmak iletişimi kolaylaştırır.",
    ],
  },
  {
    id: "fibromiyalji",
    label: "Fibromiyalji / Bütüncül Sağlık",
    checklist: [
      "Şikâyetlerinizin ne zamandır sürdüğünü ve günlük yaşamı nasıl etkilediğini kısa notlarla özetleyin.",
      "Kullandığınız ilaçlar, fizik tedavi veya diğer destek süreçlerini listeleyin.",
      "Uyku düzeni ve yorgunluk hissi gibi günlük gözlemlerinizi paylaşmaya hazır olun; bu bilgiler yalnızca değerlendirme içindir.",
    ],
  },
  {
    id: "botoks",
    label: "Botulinum Toksini (Botoks)",
    checklist: [
      "Daha önce yüz bölgesinde botulinum toksini veya benzeri bir uygulama yapıldıysa tarihlerini not edin.",
      "Kullandığınız ilaçlar ve bilinen alerjilerinizin güncel listesini getirin.",
      "Görüşmede ele alınmasını istediğiniz bölgeleri ve beklentinizi abartısız, bilgilendirme odaklı şekilde yazın.",
    ],
  },
  {
    id: "dolgu-mezoterapi",
    label: "Dolgu / Mezoterapi / PRP",
    checklist: [
      "Geçmişteki dolgu, mezoterapi veya PRP uygulamalarının tarihlerini ve bölgelerini not edin.",
      "Kullandığınız ilaçlar, kan sulandırıcılar ve bilinen alerjilerinizi listeleyin.",
      "Cilt bakımı ürünleri veya yakın dönemdeki dermatolojik işlemler hakkında kısa bilgi hazırlayın.",
    ],
  },
  {
    id: "genel",
    label: "Genel Muayene Bilgilendirmesi",
    checklist: [
      "Görüşmede sormak istediğiniz konuları üç maddeyle sınırlı tutarak yazın.",
      "Kullandığınız ilaçların ve varsa önceki hekim notlarının özetini yanınızda bulundurun.",
      "Ulaşım ve randevu saati planınızı önceden netleştirmek, görüşme gününü daha düzenli geçirmenize yardımcı olur.",
    ],
  },
] as const;

const visitors: readonly { id: VisitorId; label: string }[] = [
  { id: "ilk-kez", label: "İlk kez bilgi alıyorum" },
  { id: "onceki-gorusme", label: "Daha önce hekim görüşmesi yaptım" },
  {
    id: "yalova-disi",
    label: "Yalova dışından (Termal veya çevre ilçelerden) geleceğim",
  },
] as const;

const times: readonly { id: TimeId; label: string }[] = [
  { id: "hafta-ici-sabah", label: "Hafta içi sabah" },
  { id: "hafta-ici-ogle", label: "Hafta içi öğleden sonra" },
  { id: "esnek", label: "Esnek" },
] as const;

const languages: readonly { id: LanguageId; label: string }[] = [
  { id: "tr", label: "Türkçe" },
  { id: "en", label: "English" },
  { id: "ar", label: "العربية" },
] as const;

const choiceClass =
  "flex min-h-[3.5rem] w-full items-center rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors";

function choiceState(active: boolean) {
  return active
    ? `${choiceClass} border-primary bg-primary/6 ring-2 ring-primary/20 text-primary`
    : `${choiceClass} border-primary/12 bg-white text-foreground hover:border-primary/35`;
}

function buildWhatsAppText(input: {
  interest: string;
  visitor: string;
  time: string;
  language: string;
}) {
  return [
    "Merhaba,",
    "Yalova Merkez'deki klinik için randevu / bilgi talebi iletmek istiyorum.",
    `İlgi alanı: ${input.interest}`,
    `Ziyaretçi durumu: ${input.visitor}`,
    `Tercih edilen zaman: ${input.time}`,
    `Tercih edilen dil: ${input.language}`,
    "Uygun bir görüşme zamanı hakkında bilgilendirirseniz memnun olurum.",
    "Teşekkür ederim.",
  ].join("\n");
}

export function PreVisitGuide() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [interestId, setInterestId] = useState<InterestId | "">("");
  const [visitorId, setVisitorId] = useState<VisitorId | "">("");
  const [timeId, setTimeId] = useState<TimeId | "">("");
  const [languageId, setLanguageId] = useState<LanguageId>("tr");

  const interest = interests.find((item) => item.id === interestId);
  const visitor = visitors.find((item) => item.id === visitorId);
  const time = times.find((item) => item.id === timeId);
  const language = languages.find((item) => item.id === languageId);

  const whatsappHref = useMemo(() => {
    if (!interest || !visitor || !time || !language) return contactHrefs.whatsapp;
    const text = buildWhatsAppText({
      interest: interest.label,
      visitor: visitor.label,
      time: time.label,
      language: language.label,
    });
    return `${contactHrefs.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [interest, visitor, time, language]);

  function canAdvance() {
    if (step === 1) return Boolean(interestId);
    if (step === 2) return Boolean(visitorId);
    if (step === 3) return Boolean(timeId && languageId);
    return true;
  }

  function next() {
    if (!canAdvance()) return;
    if (step < 4) setStep((step + 1) as 1 | 2 | 3 | 4);
  }

  function back() {
    if (step > 1) setStep((step - 1) as 1 | 2 | 3 | 4);
  }

  function reset() {
    setStep(1);
    setInterestId("");
    setVisitorId("");
    setTimeId("");
    setLanguageId("tr");
  }

  return (
    <div className="rounded-[2rem] border border-primary/10 bg-white/90 p-5 shadow-[0_24px_60px_-40px_rgba(15,76,129,0.45)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold tracking-wide text-secondary uppercase">
          Adım {Math.min(step, 3)} / 3
        </p>
        {step === 4 ? (
          <button
            type="button"
            onClick={reset}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Yeniden başlat
          </button>
        ) : null}
      </div>

      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-primary/10"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
          style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }}
        />
      </div>

      {step === 1 ? (
        <fieldset className="mt-8">
          <legend className="font-serif text-2xl font-medium tracking-tight text-primary">
            İlgi alanı
          </legend>
          <p className="mt-2 text-sm leading-6 text-mutedText">
            Bu seçim yalnızca hazırlık listesini ve kibar bir randevu mesajı
            taslağını kişiselleştirir; tanı veya öneri içermez.
          </p>
          <div className="mt-5 grid gap-3">
            {interests.map((item) => (
              <button
                key={item.id}
                type="button"
                className={choiceState(interestId === item.id)}
                onClick={() => setInterestId(item.id)}
                aria-pressed={interestId === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 2 ? (
        <fieldset className="mt-8">
          <legend className="font-serif text-2xl font-medium tracking-tight text-primary">
            Ziyaretçi durumu
          </legend>
          <p className="mt-2 text-sm leading-6 text-mutedText">
            Ulaşım ve iletişim planınızı netleştirmek için durumunuzu seçin.
          </p>
          <div className="mt-5 grid gap-3">
            {visitors.map((item) => (
              <button
                key={item.id}
                type="button"
                className={choiceState(visitorId === item.id)}
                onClick={() => setVisitorId(item.id)}
                aria-pressed={visitorId === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 3 ? (
        <div className="mt-8 space-y-8">
          <fieldset>
            <legend className="font-serif text-2xl font-medium tracking-tight text-primary">
              Tercih edilen zaman
            </legend>
            <div className="mt-5 grid gap-3">
              {times.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={choiceState(timeId === item.id)}
                  onClick={() => setTimeId(item.id)}
                  aria-pressed={timeId === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-lg font-semibold text-primary">
              Tercih edilen dil
            </legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {languages.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={choiceState(languageId === item.id)}
                  onClick={() => setLanguageId(item.id)}
                  aria-pressed={languageId === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      ) : null}

      {step === 4 && interest && visitor && time && language ? (
        <div className="mt-8">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-primary">
            Muayene öncesi hazırlık özeti
          </h2>
          <p className="mt-3 text-sm leading-6 text-mutedText">
            Aşağıdaki maddeler genel bilgilendirme amaçlıdır. Tanı koymaz, tedavi
            önermez; yalnızca görüşmeye hazırlanmanıza yardımcı olur.
          </p>

          <ul className="mt-6 space-y-4">
            {interest.checklist.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border border-primary/10 bg-surface px-4 py-4 text-sm leading-6 text-mutedText"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-secondary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid gap-3 rounded-2xl border border-dashed border-primary/20 bg-primary/[0.03] p-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-primary">Konu</dt>
              <dd className="mt-1 text-mutedText">{interest.label}</dd>
            </div>
            <div>
              <dt className="font-semibold text-primary">Durum</dt>
              <dd className="mt-1 text-mutedText">{visitor.label}</dd>
            </div>
            <div>
              <dt className="font-semibold text-primary">Zaman / Dil</dt>
              <dd className="mt-1 text-mutedText">
                {time.label} · {language.label}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className={`${buttonVariants({ size: "lg" })} min-h-12 justify-center px-6`}
            >
              WhatsApp Randevu / Bilgi Mesajı
            </a>
            <a
              href={phone.href}
              className={`${buttonVariants({ variant: "outline", size: "lg" })} min-h-12 justify-center px-6`}
            >
              <Phone aria-hidden="true" />
              {phone.display}
            </a>
          </div>
        </div>
      ) : null}

      {step < 4 ? (
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={back}
            disabled={step === 1}
            className={`${buttonVariants({ variant: "ghost", size: "lg" })} disabled:opacity-40`}
          >
            <ChevronLeft aria-hidden="true" />
            Geri
          </button>
          <button
            type="button"
            onClick={next}
            disabled={!canAdvance()}
            className={`${buttonVariants({ size: "lg" })} min-h-11 px-5 disabled:opacity-40`}
          >
            {step === 3 ? "Özeti gör" : "Devam"}
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
