import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";

import { RevealObserver } from "@/components/motion/Reveal";
import { GoogleAnalytics } from "@/components/seo/GoogleAnalytics";
import { enSite } from "@/lib/en/content";
import { withEnSocialMeta } from "@/lib/en/metadata";

import { EnFooter, EnHeader, EnStickyCTA } from "./EnChrome";
import "../globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
  display: "swap",
  preload: false,
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(enSite.siteUrl),
    ...withEnSocialMeta({
      title: {
        absolute: `${enSite.home.title} | ${enSite.brand.name}`,
      },
      description: enSite.home.description,
      path: "/en",
      trPath: "/",
      imageTitle: enSite.brand.name,
    }),
  };
}

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body className="font-sans pb-16 antialiased md:pb-0">
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <EnHeader />
        <main id="main-content" className="page-enter">
          {children}
        </main>
        <EnFooter />
        <EnStickyCTA />
        <RevealObserver />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
