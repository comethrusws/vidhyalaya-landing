import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  variable: "--font-devanagari",
  weight: ["400", "500", "600", "700"],
});

const title = "Vidhyalaya EMIS | EMIS & School Management Software in Nepal";
const description =
  "Vidhyalaya EMIS is Nepal's EMIS and SMIS: admissions, attendance, fees, exams, payroll, transport and government reporting in one school management software. A Stratigo company, built in Kathmandu.";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: title,
    template: "%s | Vidhyalaya EMIS",
  },
  description,
  applicationName: site.name,
  generator: "Next.js",
  keywords: [
    "EMIS Nepal",
    "EMIS software Nepal",
    "SMIS Nepal",
    "school management software Nepal",
    "school management system Nepal",
    "school software Nepal",
    "college management software Nepal",
    "education management information system Nepal",
    "EMIS software Kathmandu",
    "school ERP Nepal",
    "student information system Nepal",
    "attendance software Nepal",
    "school fee management software Nepal",
    "result management software Nepal",
    "best school management software in Nepal",
    "free school management software Nepal",
    "school software with online payment Nepal",
    "CEHRD EMIS reporting software",
    "school attendance biometric software Nepal",
    "student ID card system Nepal",
    "school bus GPS tracking Nepal",
    "विद्यालय व्यवस्थापन सफ्टवेयर",
    "स्कुल म्यानेजमेन्ट सफ्टवेयर नेपाल",
    "निःशुल्क स्कुल सफ्टवेयर",
    "विद्यालय EMIS",
    "स्कुल व्यवस्थापन प्रणाली",
    "EMIS",
    "SMIS",
  ],
  authors: [{ name: site.productLine, url: site.domain }],
  creator: site.name,
  publisher: site.legalName,
  category: "Education",
  classification: "School Management Software",
  alternates: {
    canonical: "/",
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
  other: {
    "geo.region": "NP-BA",
    "geo.placename": "Kathmandu, Nepal",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ec",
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
  telephone: site.contact.officePhone,
  parentOrganization: {
    "@type": "Organization",
    name: site.parent.name,
    legalName: site.legalName,
    url: site.parent.url,
  },
  foundingDate: "2012",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.addressLine1,
    addressLocality: "Lalitpur",
    addressRegion: "Bagmati Province",
    postalCode: "44700",
    addressCountry: "NP",
  },
  areaServed: { "@type": "Country", name: "Nepal" },
  sameAs: [site.socials.facebook, site.socials.linkedin, site.socials.youtube],
  contactPoint: [
    ...site.contact.salesPhones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.display,
      contactType: "sales",
      areaServed: "NP",
      availableLanguage: ["en", "ne"],
    })),
    {
      "@type": "ContactPoint",
      telephone: site.contact.officePhone,
      contactType: "customer support",
      areaServed: "NP",
      availableLanguage: ["en", "ne"],
    },
  ],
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
    <html lang="en-NP" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body>
        <a className="skip-link" href="#product">
          Skip to content
        </a>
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
