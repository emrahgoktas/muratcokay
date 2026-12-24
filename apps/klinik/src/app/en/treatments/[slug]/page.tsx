import type { Metadata } from "next";
import { ChevronRight, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { enSite } from "@/lib/en/content";
import { withEnSocialMeta } from "@/lib/en/metadata";
import { enTreatmentPageGraph } from "@/lib/en/schema";
import {
  enTreatmentPath,
  enTreatments,
  getEnTreatment,
} from "@/lib/en/treatments";

type EnTreatmentPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return enTreatments.map((treatment) => ({ slug: treatment.slug }));
}

export async function generateMetadata({
  params,
}: EnTreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getEnTreatment(slug);

  if (!treatment) {
    return { title: enSite.brand.siteName };
  }

  return withEnSocialMeta({
    title: {
      absolute: treatment.metaTitle,
    },
    description: treatment.description,
    path: enTreatmentPath(treatment.slug),
    trPath: treatment.trPath,
    imageTitle: treatment.title,
  });
}

export default async function EnTreatmentPage({
  params,
}: EnTreatmentPageProps) {
  const { slug } = await params;
  const treatment = getEnTreatment(slug);

  if (!treatment) {
    notFound();
  }

  const categoryLabel =
    treatment.category === "medical-aesthetics"
      ? enSite.medicalAestheticsLabel
      : enSite.getatLabel;

  return (
    <>
      <JsonLd data={enTreatmentPageGraph(treatment)} />

      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-4xl px-4 py-5 sm:px-6 lg:px-8"
      >
        <ol className="flex flex-wrap items-center gap-2 text-sm text-mutedText">
          <li>
            <Link href="/en" className="transition-colors hover:text-primary">
              English
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-4" />
          </li>
          <li className="font-medium text-foreground" aria-current="page">
            {treatment.title}
          </li>
        </ol>
      </nav>

      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span
            className={
              treatment.category === "medical-aesthetics"
                ? "inline-flex rounded-full bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary"
                : "inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary"
            }
          >
            {categoryLabel}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {treatment.title}
          </h1>
          <p className="mt-6 max-w-3xl rounded-xl border border-[color:color-mix(in_srgb,var(--gold)_30%,transparent)] bg-white/70 px-4 py-3 text-sm leading-6 text-mutedText">
            {enSite.disclaimer}
          </p>
          {treatment.overview.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-6 max-w-3xl text-base leading-8 text-mutedText"
            >
              {paragraph}
            </p>
          ))}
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
            <Link
              href={treatment.trPath}
              className={buttonVariants({ variant: "ghost", size: "lg" })}
            >
              Turkish page
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            {treatment.consultation.title}
          </h2>
          <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-7 text-mutedText">
            {treatment.consultation.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-[color:color-mix(in_srgb,var(--gold)_24%,transparent)] bg-[#f3ebe1]/45 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            {treatment.considerations.title}
          </h2>
          <h3 className="mt-8 text-lg font-semibold text-foreground">
            Before a visit
          </h3>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-mutedText">
            {treatment.considerations.pre.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="mt-8 text-lg font-semibold text-foreground">
            After an application
          </h3>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-mutedText">
            {treatment.considerations.post.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            {treatment.contraindications.title}
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-mutedText">
            {treatment.contraindications.intro}
          </p>
          <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-7 text-mutedText">
            {treatment.contraindications.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[color:color-mix(in_srgb,var(--gold)_24%,transparent)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            Frequently asked questions
          </h2>
          <Accordion className="mt-6">
            {treatment.faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-base text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-7 text-mutedText">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-primary">Contact</h2>
          <p className="mt-3 text-base text-mutedText">
            {enSite.contact.address}
          </p>
          <p className="mt-2 text-base text-mutedText">
            {enSite.contact.phone.display}
          </p>
          <p className="mt-6 text-sm leading-6 text-mutedText">
            {enSite.disclaimer}
          </p>
          <p className="mt-6">
            <Link href="/en" className="text-sm font-medium text-primary hover:underline">
              ← All English topics
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
