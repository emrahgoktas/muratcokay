import type { Metadata } from "next";
import Link from "next/link";

import { ArJsonLd } from "@/app/ar/ArJsonLd";
import {
  arContact,
  arDisclaimer,
  arLanding,
  arOrientation,
  arPhysician,
  arTreatments,
} from "@/lib/ar/content";
import { arPageMetadata } from "@/lib/ar/metadata";
import { arLandingGraph } from "@/lib/ar/schema";

export function generateMetadata(): Metadata {
  return arPageMetadata({
    title: arLanding.title,
    description: arLanding.metaDescription,
    path: "/ar",
    turkishPath: "/",
  });
}

export default function ArabicLandingPage() {
  return (
    <>
      <ArJsonLd data={arLandingGraph()} />

      <section className="bg-gradient-to-bl from-primary/10 via-[var(--background)] to-secondary/10 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-wide text-primary">
            يالوفا · تركيا
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl">
            {arPhysician.nameAr}
          </h1>
          <p className="mt-2 text-lg text-foreground" dir="ltr">
            {arPhysician.nameTr}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-foreground sm:text-lg">
            {arLanding.intro}
          </p>
          <p className="mt-6 max-w-3xl rounded-md border border-primary/15 bg-[var(--surface)] px-4 py-3 text-sm leading-7 text-mutedText">
            {arDisclaimer}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={arContact.phoneHref}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              dir="ltr"
            >
              اتصال {arContact.phoneDisplay}
            </a>
            <a
              href={arContact.whatsappHref}
              className="inline-flex items-center justify-center rounded-md border border-secondary/30 bg-secondary/10 px-4 py-2.5 text-sm font-semibold text-secondary transition-colors hover:bg-secondary/15"
              dir="ltr"
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-primary/20 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
              hrefLang="tr"
            >
              {arLanding.turkishSiteLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary">{arLanding.profileTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-foreground">
            {arPhysician.shortBioAr}
          </p>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary">{arOrientation.title}</h2>
          <ul className="mt-5 list-disc space-y-3 pe-5 text-base leading-8 text-foreground">
            {arOrientation.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary">{arLanding.contactTitle}</h2>
          <dl className="mt-5 space-y-3 text-base leading-8 text-foreground">
            <div>
              <dt className="font-semibold text-primary">العنوان</dt>
              <dd>{arContact.addressAr}</dd>
              <dd className="text-mutedText" dir="ltr">
                {arContact.addressLine}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-primary">الهاتف / واتساب</dt>
              <dd dir="ltr">
                <a href={arContact.phoneHref} className="text-primary hover:underline">
                  {arContact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-primary">البريد</dt>
              <dd dir="ltr">
                <a href={arContact.emailHref} className="text-primary hover:underline">
                  {arContact.emailDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary">{arLanding.treatmentsTitle}</h2>
          <p className="mt-3 max-w-3xl text-base leading-8 text-mutedText">
            {arLanding.treatmentsLead}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {arTreatments.map((treatment) => (
              <li key={treatment.slug}>
                <Link
                  href={`/ar/treatments/${treatment.slug}`}
                  className="block h-full rounded-lg border border-primary/15 bg-[var(--surface)] p-5 transition-colors hover:border-primary/35 hover:bg-primary/[0.03]"
                >
                  <h3 className="text-lg font-semibold text-primary">{treatment.titleAr}</h3>
                  <p className="mt-2 text-sm leading-6 text-mutedText" dir="ltr">
                    {treatment.titleEnHint}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-secondary">عرض الصفحة المعلوماتية</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
