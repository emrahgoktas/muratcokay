import { Noto_Sans_Arabic } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArDocumentAttrs } from "@/app/ar/ArDocumentAttrs";
import { arContact, arDisclaimer, arPhysician } from "@/lib/ar/content";

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ar-sans",
  preload: true,
});

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <div
      lang="ar"
      dir="rtl"
      className={`${notoSansArabic.variable} ar-section bg-[var(--background)] text-[var(--foreground)]`}
      style={{ fontFamily: "var(--font-ar-sans), 'Noto Sans Arabic', Tahoma, sans-serif" }}
    >
      <ArDocumentAttrs />
      <div className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-primary">
            {arPhysician.nameCombined}
          </p>
          <nav aria-label="تبديل اللغة" className="flex flex-wrap items-center gap-3 text-sm">
            <Link
              href="/"
              className="rounded-md border border-primary/20 px-3 py-1.5 font-semibold text-primary transition-colors hover:bg-primary/5"
              hrefLang="tr"
            >
              التركية (TR)
            </Link>
            <span className="font-semibold text-foreground" aria-current="page">
              العربية (AR)
            </span>
          </nav>
        </div>
      </div>
      {children}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-5xl space-y-3 px-4 py-8 text-sm leading-7 text-mutedText sm:px-6 lg:px-8">
          <p>{arDisclaimer}</p>
          <p>
            {arContact.addressLine}
            {" · "}
            <a href={arContact.phoneHref} className="font-semibold text-primary hover:underline" dir="ltr">
              {arContact.phoneDisplay}
            </a>
          </p>
          <p>
            <Link href="/" className="font-semibold text-primary hover:underline" hrefLang="tr">
              العودة إلى الموقع التركي
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
