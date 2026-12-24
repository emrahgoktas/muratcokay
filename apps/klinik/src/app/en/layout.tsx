import Link from "next/link";

import { HtmlLang } from "./HtmlLang";
import { enSite } from "@/lib/en/content";

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <HtmlLang lang="en" />
      <div className="border-b border-[color:color-mix(in_srgb,var(--gold)_28%,transparent)] bg-[#f3ebe1]/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2 text-xs text-mutedText sm:px-6 lg:px-8">
          <p className="leading-relaxed">
            English informational pages · {enSite.brand.name}
          </p>
          <nav aria-label="Language" className="flex shrink-0 items-center gap-3">
            <span className="font-semibold text-primary" aria-current="page">
              EN
            </span>
            <Link href="/" className="hover:text-primary">
              TR
            </Link>
          </nav>
        </div>
      </div>
      {children}
    </>
  );
}
