import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { OptimizedImage } from "@/components/media/OptimizedImage";
import { buttonVariants } from "@/components/ui/button";
import {
  botoksEvaluationSteps,
  locationCatalog,
  serviceCatalog,
  serviceDetailTemplate,
  serviceDocumentTitles,
  serviceLocationCombinations,
  serviceSituations,
  siteContent,
} from "@/lib/content";
import { mediaForService } from "@/lib/media/catalog";
import { CrossSiteCta } from "@/components/seo/CrossSiteCta";
import { EvidenceBox } from "@/components/seo/EvidenceBox";
import { HealthReviewNotice } from "@/components/seo/HealthReviewNotice";
import { JsonLd } from "@/components/seo/JsonLd";
import { LinkifiedText } from "@/components/seo/LinkifiedText";
import { PhysicianCard } from "@/components/seo/PhysicianCard";
import { PriorityAuthority } from "@/components/seo/PriorityAuthority";
import { ServiceClinicMedia } from "@/components/sections/ServiceClinicMedia";
import { RelatedContent } from "@/components/seo/RelatedContent";
import { ScientificSources } from "@/components/seo/ScientificSources";
import { sites } from "@muratcokay/content";
import { targetH1 } from "@muratcokay/seo/target-h1";
import { CrossSiteLink } from "@muratcokay/ui";

import { serviceBlogGuides, serviceBlogTargets } from "@/lib/seo/internal-links";
import { getatLinksForService, relatedServicesFor } from "@/lib/seo/related-services";
import { withSocialMeta } from "@/lib/seo/metadata";
import { servicePageGraph } from "@/lib/seo/schema";
import { serviceAnswerLead } from "@/lib/service-answers";
import { serviceFaqs } from "@/lib/service-faqs";
import { serviceLongform } from "@/lib/service-longform";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

const exactInfoCardAnchors: Record<string, string> = {
  "https://www.yalovamedikalestetik.com.tr/yazilar/varis-hemoroid-suluk-tedavisinin-yeri":
    "Varis ve hemoroid sülük tedavisinin yeri",
};

function infoCardAnchor(href: string, fallback: string) {
  const key = href.replace(/\/+$/, "");
  return exactInfoCardAnchors[key] ?? targetH1(href) ?? fallback;
}

async function getServiceBySlug(slug: string) {
  // Sanity bağlantısı kurulduğunda bu placeholder sorgu CMS sorgusuyla değiştirilecek.
  return serviceCatalog.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return serviceCatalog.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: siteContent.pages.services.title };
  }

  const documentCopy = serviceDocumentTitles[service.slug];
  const titleCore = documentCopy?.title ?? service.baslik;
  const documentTitle =
    documentCopy?.metaTitle ?? `${titleCore} | Yalova`;

  return withSocialMeta({
    title: {
      absolute: documentTitle,
    },
    description:
      documentCopy?.description ??
      `${service.baslik} hakkında bilgilendirme. Yalova Merkez'de uzman hekim eşliğinde değerlendirme.`,
    path: `/hizmetler/${service.slug}`,
    imageTitle: documentCopy?.metaTitle ?? `${titleCore} | Yalova`,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const documentCopy = serviceDocumentTitles[service.slug];
  const heading = documentCopy?.title ?? service.baslik;
  const longform =
    service.slug in serviceLongform
      ? serviceLongform[service.slug as keyof typeof serviceLongform]
      : undefined;
  const faqs = longform
    ? longform.faqs
    : (serviceFaqs[service.slug] ??
      serviceDetailTemplate.faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer.replace("{service}", service.baslik),
      })));
  const process = siteContent.pages.services.detail;
  const categoryLabel = siteContent.services.ui.badges[service.kategori];
  const situations = serviceSituations[service.slug];
  const blogLocal = serviceBlogTargets[service.slug];
  const blogGuide = serviceBlogGuides[service.slug];
  const guideAnchor = infoCardAnchor(blogGuide.url, blogGuide.title);
  const localAnchor = blogLocal
    ? service.slug === "varis-tedavisi-destegi"
      ? "Varis desteği detay"
      : infoCardAnchor(blogLocal.url, blogLocal.title)
    : null;
  const relatedServices = relatedServicesFor(service.slug);
  const getatLinks = getatLinksForService(service.slug);
  const serviceAreas = serviceLocationCombinations
    .filter((combination) => combination.serviceSlug === service.slug)
    .flatMap((combination) => {
      const matchedLocation = locationCatalog.find(
        (location) => location.slug === combination.locationSlug,
      );

      return matchedLocation
        ? [{ ...combination, location: matchedLocation }]
        : [];
    });
  const approachDescription = serviceDetailTemplate.whatIsTemplate.replace(
    "{service}",
    service.baslik,
  );

  return (
    <>
      <JsonLd
        data={servicePageGraph({
          ...service,
          baslik: heading,
        })}
      />
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-5xl px-4 py-5 sm:px-6 lg:px-8"
      >
        <ol className="flex flex-wrap items-center gap-2 text-sm text-mutedText">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              {serviceDetailTemplate.breadcrumbs.home}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-4" />
          </li>
          <li>
            <Link
              href="/hizmetler"
              className="transition-colors hover:text-primary"
            >
              {serviceDetailTemplate.breadcrumbs.services}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="size-4" />
          </li>
          <li className="font-medium text-foreground" aria-current="page">
            {heading}
          </li>
        </ol>
      </nav>

      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span
            className={
              service.kategori === "medikal-estetik"
                ? "inline-flex rounded-full bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary"
                : "inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary"
            }
          >
            {categoryLabel}
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-primary sm:text-5xl">
            {heading}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-foreground">
            {serviceAnswerLead[service.slug]}
          </p>
          {service.slug === "hacamat" ? (
            <p className="mt-4 max-w-3xl text-base leading-7 text-mutedText">
              Ayrıntılı ayrım için{" "}
              <Link
                href="/getat/kuru-yas-hacamat-farki"
                className="font-semibold text-primary hover:underline"
              >
                Kuru ve yaş hacamat farkı
              </Link>{" "}
              yazısını okuyabilirsiniz.
            </p>
          ) : null}
          <HealthReviewNotice updatedOn={service.sonGuncelleme} />
          <EvidenceBox slug={service.slug} />
          {longform ? (
            longform.lead.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-6 max-w-3xl text-lg leading-8 text-mutedText"
              >
                {paragraph}
              </p>
            ))
          ) : (
            <p className="mt-6 max-w-3xl text-lg leading-8 text-mutedText">
              <LinkifiedText
                text={`${service.kisaAciklama} ${serviceDetailTemplate.introSuffix}`}
                currentPath={`/hizmetler/${service.slug}`}
              />
            </p>
          )}
          <div className="mt-8 overflow-hidden rounded-3xl">
            <OptimizedImage
              media={mediaForService(service.slug)}
              priority
              className="aspect-[16/9] w-full object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={siteContent.actions.appointmentHref}
              className={buttonVariants({ size: "lg" })}
            >
              <Phone aria-hidden="true" />
              {siteContent.actions.appointment}
            </a>
            <a
              href={siteContent.contact.whatsapp.href}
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
              {siteContent.actions.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {longform ? (
        longform.sections.map((section) => (
          <section key={section.id} className="py-16 sm:py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold tracking-tight text-primary">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 leading-8 text-mutedText">
                  {paragraph}
                </p>
              ))}
              {"subsections" in section
                ? section.subsections.map((subsection) => (
                <div key={subsection.title} className="mt-8">
                  <h3 className="text-xl font-semibold text-foreground">
                    {subsection.title}
                  </h3>
                  {subsection.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 leading-8 text-mutedText">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))
                : null}
            </div>
          </section>
        ))
      ) : (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-primary">
              {serviceDetailTemplate.whatIsTitle}
            </h2>
            <p className="mt-5 leading-8 text-mutedText">
              {approachDescription}
            </p>
          </div>
        </section>
      )}

      <ServiceClinicMedia slug={service.slug} />

      {!longform ? (
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            {serviceDetailTemplate.situationsTitle}
          </h2>
          <p className="mt-4 text-sm leading-6 text-mutedText">
            {serviceDetailTemplate.situationsNote}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {situations.map((situation) => (
              <li
                key={situation}
                className="flex items-start gap-3 rounded-xl border bg-background p-4"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-secondary"
                />
                <span className="text-sm leading-6">{situation}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : null}

      {serviceAreas.length > 0 && (
        <section
          aria-labelledby="service-areas-title"
          className="py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2
              id="service-areas-title"
              className="text-3xl font-bold tracking-tight text-primary"
            >
              Bölgelere Göre {service.baslik}
            </h2>
            <div className="pack-grid mt-8">
              {serviceAreas.map((item) => (
                <Link
                  key={item.locationSlug}
                  href={`/bolgeler/${item.locationSlug}`}
                  className="rounded-2xl border bg-surface p-5 font-semibold text-primary transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  {item.location.name} {service.baslik} hakkında yerel bilgi
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {!longform ? (
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            {process.processTitle}
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {process.processSteps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border bg-surface p-6"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-mutedText">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      ) : null}

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            {serviceDetailTemplate.relatedTitle}
          </h2>
          <div className="pack-grid mt-8">
            {relatedServices.map((relatedService) => (
              <Link
                key={relatedService.slug}
                href={`/hizmetler/${relatedService.slug}`}
                className="group flex min-h-36 flex-col rounded-2xl border bg-background p-5 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="font-semibold">
                  {targetH1(`/hizmetler/${relatedService.slug}`) ??
                    relatedService.baslik}
                </span>
                <span className="mt-auto flex items-center justify-end gap-2 text-sm font-medium text-primary">
                  {siteContent.actions.detailedInformation}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
            {getatLinks.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className="group flex min-h-36 flex-col rounded-2xl border bg-background p-5 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-xs font-semibold tracking-wide text-secondary uppercase">
                  GETAT
                </span>
                <span className="mt-2 font-semibold">{article.title}</span>
                <span className="mt-auto flex items-center justify-end gap-2 text-sm font-medium text-primary">
                  {siteContent.actions.detailedInformation}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
            <CrossSiteLink
              href={blogGuide.url}
              currentSite={sites.klinik}
              follow
              literal
              className="group flex min-h-36 flex-col rounded-2xl border border-secondary/30 bg-background p-5 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xs font-semibold tracking-wide text-secondary uppercase">
                {serviceDetailTemplate.blogGuideLabel}
              </span>
              <span className="mt-2 font-semibold">{guideAnchor}</span>
              <span className="mt-auto flex items-center justify-end gap-2 text-sm font-medium text-primary">
                {siteContent.actions.detailedInformation}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </CrossSiteLink>
            {blogLocal &&
            (blogLocal.url !== blogGuide.url ||
              service.slug === "varis-tedavisi-destegi") ? (
              <CrossSiteLink
                href={blogLocal.url}
                currentSite={sites.klinik}
                follow
                literal
                className="group flex min-h-36 flex-col rounded-2xl border border-secondary/30 bg-background p-5 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-xs font-semibold tracking-wide text-secondary uppercase">
                  {serviceDetailTemplate.blogLabel}
                </span>
                <span className="mt-2 font-semibold">{localAnchor}</span>
                <span className="mt-auto flex items-center justify-end gap-2 text-sm font-medium text-primary">
                  {siteContent.actions.detailedInformation}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </CrossSiteLink>
            ) : null}
          </div>
        </div>
      </section>

      {service.slug === "botoks" ? (
        <section
          aria-labelledby="botoks-evaluation-title"
          className="bg-white/55 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2
              id="botoks-evaluation-title"
              className="text-3xl font-bold tracking-tight text-primary"
            >
              Yalova&apos;da botoks için hekim değerlendirmesi nasıl ilerler?
            </h2>
            <ol className="mt-8 space-y-4">
              {botoksEvaluationSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border bg-surface p-5"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <p className="leading-7 text-mutedText">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {service.slug === "hacamat" || service.slug === "fibromiyalji" ? (
        <section
          aria-labelledby="cluster-links-title"
          className="bg-surface py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2
              id="cluster-links-title"
              className="text-3xl font-bold tracking-tight text-primary"
            >
              {service.slug === "hacamat"
                ? "Hacamat hakkında ilgili yazılar"
                : "Fibromiyalji hakkında ilgili yazılar"}
            </h2>
            <ul className="mt-6 space-y-3">
              {(service.slug === "hacamat"
                ? [
                    {
                      href: "https://www.yalovamedikalestetik.com.tr/yazilar/hacamat-nedir-bilimsel-perspektif/",
                      label: "Hacamat nedir? Bilimsel perspektif",
                    },
                    {
                      href: "https://www.yalovamedikalestetik.com.tr/yazilar/hacamat-oncesi-hazirlik/",
                      label: "Hacamat öncesi hazırlık",
                    },
                    {
                      href: "https://www.yalovamedikalestetik.com.tr/yazilar/hacamat-kimlere-uygulanmaz/",
                      label: "Hacamat kimlere yapılmaz?",
                    },
                    {
                      href: "/getat/hacamat-sonrasi-dikkat",
                      label: "Hacamat sonrası nelere dikkat edilir?",
                    },
                    {
                      href: "/getat/kuru-yas-hacamat-farki",
                      label: "Kuru ve yaş hacamat farkı",
                    },
                  ]
                : [
                    {
                      href: "https://www.yalovamedikalestetik.com.tr/yazilar/fibromiyalji-ile-yasam/",
                      label: "Fibromiyalji ile yaşam: bütüncül yaklaşım",
                    },
                    {
                      href: "https://www.yalovamedikalestetik.com.tr/yazilar/kronik-yorgunluk-fibromiyalji-butuncul-destek/",
                      label: "Kronik yorgunluk ve fibromiyaljide bütüncül destek",
                    },
                    {
                      href: "https://www.yalovamedikalestetik.com.tr/yazilar/fibromiyalji-butuncul-degerlendirme-hekim-notlari/",
                      label: "Fibromiyalji bütüncül değerlendirme hekim notları",
                    },
                  ]
              ).map((item) => (
                <li key={item.href}>
                  {item.href.startsWith("http") ? (
                    <CrossSiteLink
                      href={item.href}
                      currentSite={sites.klinik}
                      follow
                      literal
                      className="font-semibold text-primary hover:underline"
                    >
                      {item.label}
                    </CrossSiteLink>
                  ) : (
                    <Link
                      href={item.href}
                      className="font-semibold text-primary hover:underline"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="faq-title"
        className="py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2
            id="faq-title"
            className="text-3xl font-bold tracking-tight text-primary"
          >
            {serviceDetailTemplate.faqTitle}
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border bg-surface px-6">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b last:border-b-0"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-base font-semibold">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-primary transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 leading-7 text-mutedText">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <PriorityAuthority slug={service.slug} />

      <PhysicianCard />

      <ScientificSources slug={service.slug} />

      <section className="px-4 pb-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0"
          />
          <p className="text-sm leading-6">{serviceDetailTemplate.warning}</p>
        </div>
        <CrossSiteCta href={blogGuide.url} label={blogGuide.title} />
      </section>
      <RelatedContent
        guideHeadings
        currentPath={`/hizmetler/${service.slug}`}
        category={
          service.kategori === "medikal-estetik" ? "aesthetic" : "holistic"
        }
        keywords={[service.baslik, service.slug.replaceAll("-", " ")]}
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <CalendarDays aria-hidden="true" className="size-8" />
            <h2 className="mt-4 text-2xl font-bold">
              {serviceDetailTemplate.cta.title}
            </h2>
            <p className="mt-2 max-w-2xl text-primary-foreground/80">
              {serviceDetailTemplate.cta.description}
            </p>
          </div>
          <a
            href={siteContent.actions.appointmentHref}
            className={buttonVariants({
              variant: "secondary",
              size: "lg",
              className: "shrink-0",
            })}
          >
            <Phone aria-hidden="true" />
            {siteContent.actions.appointment}
          </a>
        </div>
      </section>
    </>
  );
}
