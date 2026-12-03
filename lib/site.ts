/**
 * Single source of truth for copy and contact details.
 * Replace the placeholder phone, email, address and PAN with the real ones.
 */

export const site = {
  name: "Vidhyalaya EMIS",
  legalName: "Stratigo Collectives Pvt. Ltd.",
  companyLine: "A Stratigo Company",
  productLine: "Vidhyalaya EMIS — A Stratigo Company",
  tagline: "Nepal's EMIS for modern schools",
  domain: "https://vidhyalayaemis.app",
  description:
    "Vidhyalaya EMIS is Nepal's school management software — admissions, attendance, fees, exams, payroll and government reporting in one platform.",
  locale: "en_NP",
  parent: {
    name: "Stratigo",
    url: "https://stratigo.com.np",
    logo: "/brand/stratigo.webp",
    logoWidth: 165,
    logoHeight: 59,
  },
  contact: {
    salesPhones: [
      { number: "9765022156", display: "+977 9765022156", href: "tel:+9779765022156" },
      { number: "9763492034", display: "+977 9763492034", href: "tel:+9779763492034" },
      { number: "9849396211", display: "+977 9849396211", href: "tel:+9779849396211" },
    ],
    officePhone: "+977 1 5907373",
    officePhoneHref: "tel:+97715907373",
    whatsapp: "9779765022156",
    email: "hello@vidhyalayaemis.app",
    support: "support@vidhyalayaemis.app",
    addressLine1: "Level 4, Vidhyalaya House",
    addressLine2: "Kumaripati, Lalitpur 44700",
    addressLine3: "Bagmati Province, Nepal",
    mapUrl: "https://maps.google.com/?q=Kumaripati,+Lalitpur,+Nepal",
    hours: "Sun – Fri, 8:00 AM – 5:30 PM",
  },
  socials: {
    facebook: "https://facebook.com/vidhyalaya",
    linkedin: "https://linkedin.com/company/vidhyalaya",
    youtube: "https://youtube.com/@vidhyalaya",
  },
} as const;

export const nav = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Compliance", href: "#compliance" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "650+", label: "Schools & colleges" },
  { value: "410,000", label: "Student records" },
  { value: "14 yrs", label: "Building for Nepal" },
];

export const badges = [
  {
    key: "iso",
    title: "ISO/IEC 27701",
    subtitle: "Privacy information management",
    image: "/badges/iso-27701.webp",
    width: 1000,
    height: 998,
  },
  {
    key: "ird",
    title: "IRD registered",
    subtitle: "Inland Revenue Department, Nepal",
    image: "/badges/ird-logo.webp",
    width: 240,
    height: 240,
  },
] as const;

export const idCard = {
  image: "/card/student-id.webp",
  width: 1024,
  height: 1536,
  alt: "Vidhyalaya student ID card with photo, student number 20241052, class 11, validity and a QR code",
} as const;

export const trustSchools = [
  "Himalayan Academy",
  "Shree Janata Secondary",
  "Sagarmatha +2",
  "Koshi College",
  "Nepal Public School",
];

export const modules = [
  { title: "Admissions", body: "First enquiry to student master record.", icon: "user" },
  { title: "Attendance", body: "Biometric, RFID or app — synced same minute.", icon: "check" },
  { title: "Fees & accounting", body: "Invoices, part-payments and receipts.", icon: "wallet" },
  { title: "Exams & results", body: "Marks entered once, marksheets printed.", icon: "chart" },
  { title: "HR & payroll", body: "Staff records, leave and salary.", icon: "people" },
  { title: "Parent app", body: "Fees, notices and results in Nepali.", icon: "chat" },
  { title: "Library", body: "Issue, return and overdue fines.", icon: "book" },
  { title: "Transport", body: "Live bus location and boarding alerts.", icon: "bus" },
  { title: "EMIS reporting", body: "CEHRD returns from live data.", icon: "shield" },
] as const;

export const audiences = [
  {
    title: "Schools",
    body: "Nursery to Grade 10.",
    points: ["Daily registers", "Term fees", "Report cards"],
  },
  {
    title: "+2 colleges",
    body: "Streams, credits and internals.",
    points: ["Credit system", "Faculty loads", "NEB results"],
  },
  {
    title: "Multi-campus groups",
    body: "One dashboard, separate branches.",
    points: ["Branch rolls", "Group finance", "Shared records"],
  },
  {
    title: "Montessori & early years",
    body: "Lighter records for the first years.",
    points: ["Progress notes", "Pickup lists", "Guardian app"],
  },
] as const;

export const feePoints = [
  "eSewa, Khalti, Fonepay and bank transfer",
  "Instalments, concessions and late fines",
  "VAT invoices with IRD-ready ledgers",
  "Automatic reminders to guardians",
];

export const recordPoints = [
  "One profile from admission to alumni",
  "Parents, guardians and siblings linked",
  "Staff roles decide who sees what",
];

export const compliancePoints = [
  "Data hosted in Kathmandu, backed up nightly",
  "Individual Privacy Act, 2075 aligned",
  "Audited to ISO/IEC 27701",
];
