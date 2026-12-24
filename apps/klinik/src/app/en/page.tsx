import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { enSite } from "@/lib/en/content";
import { withEnSocialMeta } from "@/lib/en/metadata";
import { enHomePageGraph } from "@/lib/en/schema";
import { enTreatmentPath, enTreatments } from "@/lib/en/treatments";

export function generateMetadata(): Metadata {
  return withEnSocialMeta({
    title: {
      absolute: `${enSite.home.title} | ${enSite.brand.name}`,
    },
    description: enSite.home.description,
    path: "/en",
    trPath: "/",
    imageTitle: enSite.brand.name,
  });
}

const medicalAesthetics = enTreatments.filter(
  (item) => item.category === "medical-aesthetics",
);
const getatTopics = enTreatments.filter((item) => item.category === "getat");

export default function EnglishHomePage() {
  return (
    <>
      <JsonLd data={enHomePageGraph()} />

      <section className="relative overflow-hidden bg-gradient-to-br from-primary/12 via-[#f6f1ea] to-secondary/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--gold) 28%, transparent), transparent 42%), radial-gradient(circle at 80% 0%, color-mix(in srgb, var(--primary) 16%, transparent), transparent 36%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="font-serif text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            {enSite.brand.name}
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Physician information in English — Yalova, Türkiye
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-mutedText sm:text-lg">
            {enSite.brand.tagline} · Yalova City Center, Türkiye
          </p>
          <p className="mt-6 max-w-3xl rounded-xl border border-[color:color-mix(in_srgb,var(--gold)_30%,transparent)] bg-white/70 px-4 py-3 text-sm leading-6 text-mutedText">
            {enSite.disclaimer}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={enSite.contact.phone.href}
              className={buttonVariants({ size: "lg" })}
            >
              <Phone aria-hidden="true" />
              {enSite.contactCta.phone}
            </a>
            <a
              href={enSite.contact.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "border-secondary text-secondary hover:bg-secondary/10",
              })}
            >
              <MessageCircle aria-hidden="true" />
              {enSite.contactCta.whatsapp}
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-primary">
            About the physician
          </h2>
          {enSite.home.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-5 max-w-3xl text-base leading-8 text-mutedText"
            >
              {paragraph}
            </p>
          ))}
          <p className="mt-5 max-w-3xl text-base leading-8 text-mutedText">
            {enSite.physician.shortBio}
          </p>
        </div>
      </section>

      <section className="border-y border-[color:color-mix(in_srgb,var(--gold)_24%,transparent)] bg-[#f3ebe1]/55 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-primary">
            Clinic & travel orientation
          </h2>
          <address className="mt-6 flex max-w-3xl items-start gap-3 text-base not-italic leading-7 text-mutedText">
            <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
            <span>{enSite.contact.address}</span>
          </address>
          <p className="mt-4 text-base text-mutedText">
            Phone / WhatsApp:{" "}
            <a
              href={enSite.contact.phone.href}
              className="font-medium text-primary hover:underline"
            >
              {enSite.contact.phone.display}
            </a>
          </p>
          <p className="mt-2 text-sm text-mutedText">
            {enSite.contact.workingHours}
          </p>
          <h3 className="mt-10 text-lg font-semibold text-foreground">
            {enSite.travel.title}
          </h3>
          {enSite.travel.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 max-w-3xl text-base leading-8 text-mutedText"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section id="topics" className="scroll-mt-28 py-14 sm:py-16 md:scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-primary">
            {enSite.treatmentsNavTitle}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-mutedText">
            Eight physician-authored informational pages. Each topic is
            descriptive only; suitability is evaluated in person.
          </p>

          <h3 className="mt-10 text-sm font-semibold tracking-wide text-secondary uppercase">
            {enSite.medicalAestheticsLabel}
          </h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {medicalAesthetics.map((treatment) => (
              <li key={treatment.slug}>
                <Link
                  href={enTreatmentPath(treatment.slug)}
                  className="block h-full rounded-2xl border border-[color:color-mix(in_srgb,var(--gold)_28%,transparent)] bg-white/80 px-5 py-5 transition-colors hover:border-primary/40 hover:bg-white"
                >
                  <span className="font-medium text-primary">
                    {treatment.title}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-mutedText">
                    {treatment.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 text-sm font-semibold tracking-wide text-primary uppercase">
            {enSite.getatLabel}
          </h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {getatTopics.map((treatment) => (
              <li key={treatment.slug}>
                <Link
                  href={enTreatmentPath(treatment.slug)}
                  className="block h-full rounded-2xl border border-[color:color-mix(in_srgb,var(--gold)_28%,transparent)] bg-white/80 px-5 py-5 transition-colors hover:border-primary/40 hover:bg-white"
                >
                  <span className="font-medium text-primary">
                    {treatment.title}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-mutedText">
                    {treatment.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-28 bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-14 sm:py-16 md:scroll-mt-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-primary">
            {enSite.contactCta.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-mutedText">
            {enSite.contactCta.body}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={enSite.contact.phone.href}
              className={buttonVariants({ size: "lg" })}
            >
              <Phone aria-hidden="true" />
              {enSite.contact.phone.display}
            </a>
            <a
              href={enSite.contact.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "border-secondary text-secondary hover:bg-secondary/10",
              })}
            >
              <MessageCircle aria-hidden="true" />
              {enSite.contactCta.whatsapp}
            </a>
            <Link
              href="/"
              className={buttonVariants({
                variant: "ghost",
                size: "lg",
              })}
            >
              {enSite.turkishSiteLink}
            </Link>
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-mutedText">
            {enSite.disclaimer}
          </p>
        </div>
      </section>
    </>
  );
}
