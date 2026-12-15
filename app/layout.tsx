import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { keywords, seoDescription, seoTitle, site } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-latin",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  variable: "--font-devanagari",
  weight: ["400", "500", "600", "700"],
});

const title = seoTitle;
const description = seoDescription;

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: title,
    template: "%s | Vidhyalaya EMIS",
  },
  description,
  applicationName: site.name,
  generator: "Next.js",
  keywords: [...keywords],
  authors: [{ name: site.productLine, url: site.domain }],
  creator: site.name,
  publisher: site.legalName,
  category: "Education",
  classification: "School Management Software",
  alternates: {
    canonical: "/",
    languages: {
      "en-NP": "/",
      "ne-NP": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NP",
    alternateLocale: ["ne_NP"],
    url: site.domain,
    siteName: site.name,
    title,
    description,
    countryName: "Nepal",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@vidhyalaya",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  formatDetection: { telephone: true, address: false, email: true },
  referrer: "origin-when-cross-origin",
  other: {
    "geo.region": "NP-BA",
    "geo.placename": "Kathmandu, Nepal",
    "geo.position": "27.7172;85.3240",
    ICBM: "27.7172, 85.3240",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.domain}/#organization`,
  name: site.name,
  legalName: site.legalName,
  alternateName: ["Vidhyalaya", "Vidhyalaya EMIS"],
  url: site.domain,
  logo: `${site.domain}/icon.svg`,
  description,
  email: site.contact.email,
  parentOrganization: {
    "@type": "Organization",
    name: site.parent.name,
    legalName: site.legalName,
    url: site.parent.url,
  },
  foundingDate: "2012",
  slogan: "Nepal's EMIS for modern schools",
  knowsLanguage: ["en", "ne"],
  areaServed: { "@type": "Country", name: "Nepal" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressRegion: "Bagmati",
    addressCountry: "NP",
  },
  sameAs: [
    site.socials.facebook,
    site.socials.instagram,
    site.socials.tiktok,
    site.socials.youtube,
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "School management modules",
    itemListElement: [
      "Admissions and student records",
      "Card, QR and app attendance",
      "Fees, billing and accounting",
      "Exams, marksheets and results",
      "HR and payroll",
      "Library circulation",
      "Transport and GPS tracking",
      "Hostel and canteen",
      "Parent and teacher mobile apps",
      "CEHRD / EMIS reporting",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
  contactPoint: site.contact.salesPhones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.display,
    contactType: "sales",
    areaServed: "NP",
    availableLanguage: ["en", "ne"],
  })),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.domain}/#website`,
  url: site.domain,
  name: site.name,
  description,
  inLanguage: ["en-NP", "ne-NP"],
  publisher: { "@id": `${site.domain}/#organization` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NP" className={`${manrope.variable} ${notoDevanagari.variable}`}>
      <body>
        <a className="skip-link" href="#product">
          Skip to content
        </a>
        <ScrollReveal />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
