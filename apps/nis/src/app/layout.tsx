import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

import { contact, doctor, sites } from "@muratcokay/content";
import { Footer, Header } from "@muratcokay/ui";

import { GoogleAnalytics } from "@/components/google-analytics";
import { RevealObserver } from "@/components/reveal-observer";
import { StickyCta } from "@/components/sticky-cta";
import { siteContent } from "@/lib/page-content";

import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
  display: "swap",
  preload: false,
  variable: "--font-serif",
});

const navigation = [
  { label: "Durumlar", href: "/#durumlar" },
  { label: "Yaklaşımlar", href: "/#yaklasimlar" },
  { label: "Ulaşım", href: "/#ulasim" },
  { label: "Konum", href: "/#konum" },
  { label: "İletişim", href: "/#iletisim" },
] as const;

const footerLinks = [
  ...navigation,
  { label: "KVKK / Gizlilik", href: "/gizlilik/" },
] as const;

export const metadata: Metadata = {
  metadataBase: new URL(sites.nis),
  title: {
    default: siteContent.site.title,
    template: `%s | Yalova Bütüncül Sağlık`,
  },
  description: siteContent.site.description,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "vt8TVqCU1ISlgHAdMGDgpORlXh38dP_7GtmV4edkmRg",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: sites.nis,
    siteName: "Yalova Bütüncül Sağlık",
    title: siteContent.site.title,
    description: siteContent.site.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f4c81",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="pb-16 md:pb-0">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
        >
          İçeriğe atla
        </a>
        <Header
          name={doctor.name}
          tagline="Yalova Bütüncül Sağlık"
          navigation={navigation}
          appointmentHref={contact.phone.href}
          appointmentLabel={siteContent.hero.appointment}
        />
        <div className="page-enter">{children}</div>
        <Footer
          description={siteContent.site.description}
          extraLinks={footerLinks}
        />
        <StickyCta />
        <RevealObserver />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
