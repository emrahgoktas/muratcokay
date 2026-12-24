import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { enSite } from "@/lib/en/content";
import { enTreatmentPath, enTreatments } from "@/lib/en/treatments";

export function EnHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:color-mix(in_srgb,var(--gold)_34%,transparent)] bg-[#f6f1ea]/88 shadow-sm shadow-primary/5 backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/en" className="min-w-0 shrink leading-tight">
          <span className="block truncate font-serif text-lg font-semibold tracking-tight text-primary">
            {enSite.brand.name}
          </span>
          <span className="block truncate text-xs text-secondary">
            Yalova City Center, Türkiye
          </span>
        </Link>

        <nav
          aria-label="English information"
          className="hidden flex-1 items-center justify-center gap-6 md:flex"
        >
          <Link
            href="/en"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Overview
          </Link>
          <a
            href="/en#topics"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Topics
          </a>
          <a
            href="/en#contact"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Contact
          </a>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <nav aria-label="Language" className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-primary" aria-current="page">
              EN
            </span>
            <Link href="/" hrefLang="tr" lang="tr" className="text-mutedText hover:text-primary">
              TR
            </Link>
          </nav>
          <a
            href={enSite.contact.phone.href}
            className={`${buttonVariants({ size: "lg" })} max-md:!hidden`}
          >
            Call
          </a>
        </div>
      </div>
      <nav
        aria-label="English sections"
        className="flex items-center justify-center gap-5 border-t border-[color:color-mix(in_srgb,var(--gold)_22%,transparent)] px-4 py-2 text-sm md:hidden"
      >
        <Link href="/en" className="font-medium text-foreground/80 hover:text-primary">
          Overview
        </Link>
        <a href="/en#topics" className="font-medium text-foreground/80 hover:text-primary">
          Topics
        </a>
        <a href="/en#contact" className="font-medium text-foreground/80 hover:text-primary">
          Contact
        </a>
      </nav>
    </header>
  );
}

export function EnFooter() {
  return (
    <footer className="border-t border-[color:color-mix(in_srgb,var(--gold)_34%,transparent)] bg-[#efe8dc]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <section>
          <p className="font-semibold text-primary">{enSite.brand.name}</p>
          <p className="mt-1 text-sm text-secondary">{enSite.brand.tagline}</p>
          <p className="mt-4 text-sm leading-6 text-mutedText">
            {enSite.physician.shortBio}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-primary">Informational topics</h2>
          <ul className="mt-4 space-y-1.5 text-sm text-mutedText">
            {enTreatments.map((treatment) => (
              <li key={treatment.slug}>
                <Link
                  href={enTreatmentPath(treatment.slug)}
                  className="hover:text-primary"
                >
                  {treatment.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-semibold text-primary">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-mutedText">
            <p>{enSite.contact.address}</p>
            <p>
              <a href={enSite.contact.phone.href} className="hover:text-primary">
                {enSite.contact.phone.display}
              </a>
            </p>
            <p>{enSite.contact.workingHours}</p>
          </address>
          <Link
            href="/"
            hrefLang="tr"
            lang="tr"
            className="mt-4 block text-sm text-mutedText hover:text-primary"
          >
            Turkish site
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-mutedText">
            {enSite.disclaimer}
          </p>
        </section>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-mutedText sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {enSite.brand.name}. Informational pages
          only.
        </p>
      </div>
    </footer>
  );
}

export function EnStickyCTA() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-px border-t bg-border pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a
        href={enSite.contact.phone.href}
        className="flex min-h-14 items-center justify-center gap-2 bg-primary px-4 text-sm font-semibold text-white"
      >
        <Phone className="size-5" />
        Call
      </a>
      <a
        href={enSite.contact.whatsapp.href}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-14 items-center justify-center gap-2 bg-secondary px-4 text-sm font-semibold text-white"
      >
        <MessageCircle className="size-5" />
        WhatsApp
      </a>
    </aside>
  );
}
