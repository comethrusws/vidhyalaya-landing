import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import {
  Product,
  FreePackage,
  Modules,
  Fees,
  Records,
  StudentCard,
  Benefits,
  TechStack,
  AppShowcase,
  Compliance,
  Audiences,
  Faq,
  Contact,
} from "@/components/sections";
import { BuyerGuide, Explainer } from "@/components/seo-sections";
import { Footer } from "@/components/Footer";
import { faq, keywords, seoDescription, seoTitle, site } from "@/lib/site";

const pageTitle = seoTitle;
const pageDescription = seoDescription;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [...keywords],
  alternates: {
    canonical: "/",
    languages: {
      "en-NP": "/",
      "ne-NP": "/",
      "x-default": "/",
    },
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.domain}/#webpage`,
  url: site.domain,
  name: pageTitle,
  description: pageDescription,
  isPartOf: { "@id": `${site.domain}/#website` },
  about: {
    "@type": "Thing",
    name: "School management system and education management information system in Nepal",
  },
  primaryImageOfPage: `${site.domain}/opengraph-image`,
  inLanguage: ["en-NP", "ne-NP"],
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".hero__h1-en", ".hero__lede", ".sec-title"],
  },
  publisher: { "@id": `${site.domain}/#organization` },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${site.domain}/#service`,
  name: "School management software and EMIS for Nepal",
  serviceType: "School management software",
  description:
    "Vidhyalaya EMIS runs admissions, attendance, fees and accounting, exams and results, HR and payroll, library, transport, hostel, inventory and CEHRD-ready EMIS reporting for schools and colleges in Nepal. The software, hosting, apps, website, training and support are free.",
  provider: { "@id": `${site.domain}/#organization` },
  areaServed: [
    { "@type": "Country", name: "Nepal" },
    { "@type": "City", name: "Kathmandu" },
    { "@type": "City", name: "Lalitpur" },
    { "@type": "City", name: "Pokhara" },
    { "@type": "City", name: "Biratnagar" },
    { "@type": "City", name: "Butwal" },
    { "@type": "City", name: "Birgunj" },
  ],
  audience: {
    "@type": "EducationalAudience",
    educationalRole: "School and college administrators in Nepal",
  },
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${site.domain}/#contact`,
    servicePhone: site.contact.salesPhones[0].display,
    availableLanguage: ["en", "ne"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "School management modules in Vidhyalaya EMIS",
    itemListElement: [
      "Student admissions and profiles",
      "Biometric, RFID and app attendance",
      "Fees, billing, accounting and online payment",
      "Exams, marksheets and report cards",
      "HR, payroll and leave",
      "Library management",
      "Transport and GPS bus tracking",
      "Hostel and canteen",
      "Inventory and assets",
      "Parent, teacher and staff mobile apps",
      "School website",
      "CEHRD / EMIS reporting",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "NPR",
    price: "0",
    description:
      "Free software, hosting, mobile apps, school website, GPS tracking, attendance device, training and support. Only smart ID cards and readers are charged.",
    url: `${site.domain}/#pricing`,
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Vidhyalaya EMIS",
  alternateName: [
    "Vidhyalaya",
    "Vidhyalaya School Management Software",
    "Vidhyalaya SMIS",
    "Vidhyalaya School ERP Nepal",
  ],
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "School Management Software",
  operatingSystem: "Web, Android, iOS",
  url: site.domain,
  description:
    "Education management information system (EMIS) and school management software for Nepal, covering admissions, attendance, fees and accounting, exams and results, HR and payroll, library, transport, parent communication and government EMIS reporting.",
  inLanguage: ["en-NP", "ne-NP"],
  countriesSupported: "NP",
  audience: {
    "@type": "EducationalAudience",
    educationalRole: "School and college administrators in Nepal",
  },
  featureList: [
    "Student admissions and records",
    "Biometric and RFID attendance",
    "Fee collection with eSewa and Khalti",
    "Exams, marksheets and GPA results",
    "HR, payroll and leave",
    "Library circulation",
    "Hostel and canteen management",
    "Inventory and assets",
    "GPS bus tracking",
    "Parent mobile app",
    "CEHRD / EMIS reporting",
  ],
  publisher: { "@id": `${site.domain}/#organization` },
  offers: {
    "@type": "Offer",
    priceCurrency: "NPR",
    price: "0",
    description:
      "Free software, hosting, mobile apps, school website, GPS tracking, attendance device, training and support. Only smart ID cards and readers are charged.",
    url: `${site.domain}/#pricing`,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.domain}/#localbusiness`,
  name: `${site.name} (${site.legalName})`,
  image: `${site.domain}/icon.svg`,
  url: site.domain,
  email: site.contact.email,
  telephone: site.contact.salesPhones[0].display,
  priceRange: "Free software, paid ID cards",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressRegion: "Bagmati",
    addressCountry: "NP",
  },
  areaServed: { "@type": "Country", name: "Nepal" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:30",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Product />
        <FreePackage />
        <Modules />
        <Explainer />
        <StudentCard />
        <Fees />
        <Records />
        <Benefits />
        <TechStack />
        <AppShowcase />
        <Audiences />
        <Compliance />
        <BuyerGuide />
        <Faq />
        <Contact />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
