import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import {
  TrustStrip,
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
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { faq } from "@/lib/site";

export const metadata: Metadata = {
  title: "EMIS & School Management Software in Nepal",
  description:
    "Vidhyalaya EMIS is Nepal's EMIS and SMIS for schools and colleges: free software, hosting, apps and training; admissions, attendance, fees, exams, payroll and CEHRD-ready reporting. A Stratigo company. Book a free demo.",
  alternates: { canonical: "/" },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Vidhyalaya EMIS",
  alternateName: ["Vidhyalaya School Management Software", "Vidhyalaya SMIS"],
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "School Management Software",
  operatingSystem: "Web, Android, iOS",
  url: site.domain,
  description:
    "Education management information system (EMIS) and school management software for Nepal, covering admissions, attendance, fees and accounting, exams and results, HR and payroll, library, transport, parent communication and government EMIS reporting.",
  inLanguage: ["en-NP", "ne-NP"],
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
  name: site.legalName,
  image: `${site.domain}/icon.svg`,
  url: site.domain,
  telephone: site.contact.officePhone,
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.contact.addressLine1}, ${site.contact.addressLine2}`,
    addressLocality: "Lalitpur",
    addressRegion: "Bagmati Province",
    postalCode: "44700",
    addressCountry: "NP",
  },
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
        <TrustStrip />
        <Product />
        <FreePackage />
        <Modules />
        <StudentCard />
        <Fees />
        <Records />
        <Benefits />
        <TechStack />
        <AppShowcase />
        <Audiences />
        <Compliance />
        <Faq />
        <Contact />
      </main>
      <Footer />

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
