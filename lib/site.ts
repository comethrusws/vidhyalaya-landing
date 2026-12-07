/**
 * Single source of truth for copy and contact details.
 * Replace the placeholder phone, email, address and PAN with the real ones.
 */

export const site = {
  name: "Vidhyalaya EMIS",
  legalName: "Stratigo Collectives Pvt. Ltd.",
  companyLine: "A Stratigo Company",
  productLine: "Vidhyalaya EMIS, A Stratigo Company",
  tagline: "Nepal's EMIS for modern schools",
  domain: "https://vidhyalayaemis.app",
  description:
    "Vidhyalaya EMIS is Nepal's school management software: admissions, attendance, fees, exams, payroll and government reporting in one platform.",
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
    email: "hello@vidhyalayaemis.app",
    support: "support@vidhyalayaemis.app",
    whatsapp: "9779765022156",
    hours: "Sun to Fri, 8:00 AM to 5:30 PM",
  },
  socials: {
    facebook: "https://facebook.com/vidhyalaya",
    linkedin: "https://linkedin.com/company/vidhyalaya",
    youtube: "https://youtube.com/@vidhyalaya",
  },
} as const;

/** Hero illustration shown in place of a live product shot. */
export const heroImage = {
  image: "/hero/dashboard.jpg",
  width: 1184,
  height: 880,
  alt: "Illustration of the Vidhyalaya EMIS dashboard with attendance charts, fee collection graphs and student records",
} as const;

export const nav = [
  { label: "Product", href: "#product" },
  { label: "Pricing", href: "#pricing" },
  { label: "Features", href: "#features" },
  { label: "Compliance", href: "#compliance" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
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

export const modules = [
  { title: "Admissions", body: "Enquiry to master record.", icon: "user" },
  { title: "Attendance", body: "Biometric, RFID or app.", icon: "check" },
  { title: "Fees & accounting", body: "Invoices, receipts, reminders.", icon: "wallet" },
  { title: "Exams & results", body: "Marks once, marksheets printed.", icon: "chart" },
  { title: "HR & payroll", body: "Staff records, leave, salary.", icon: "people" },
  { title: "Parent app", body: "Notices and results in Nepali.", icon: "chat" },
  { title: "Library", body: "Issue, return, fines.", icon: "book" },
  { title: "Transport", body: "Live bus location.", icon: "bus" },
  { title: "Hostel & canteen", body: "Rooms, mess, wallet.", icon: "bed" },
  { title: "Inventory", body: "Assets and stores.", icon: "box" },
  { title: "EMIS reporting", body: "CEHRD returns, live.", icon: "shield" },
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
  "eSewa, Khalti, Fonepay, bank transfer",
  "Instalments and concessions",
  "VAT invoices, IRD-ready",
  "Automatic reminders",
];

export const recordPoints = [
  "One profile, admission to alumni",
  "Guardians and siblings linked",
  "Roles decide who sees what",
];

export const compliancePoints = [
  "Data hosted in Kathmandu, backed up nightly",
  "Individual Privacy Act, 2075 aligned",
  "Audited to ISO/IEC 27701",
];

/** The free-package hook: the software is free, hardware is what we sell. */
export const freeItems = [
  { title: "Free setup & migration", body: "We move your records in." },
  { title: "Free cloud hosting", body: "Kathmandu-hosted, nightly backups." },
  { title: "Free mobile apps", body: "Guardian, teacher and staff apps." },
  { title: "Free school website", body: "Fed by your live data." },
  { title: "Free GPS tracking", body: "Live bus location for guardians." },
  { title: "Free attendance device", body: "Supplied and configured." },
] as const;

export const freeHook = {
  question: "If the software is free, how do we stay in business?",
  answer:
    "We charge only for the hardware in your students' hands: smart ID cards and readers. Software, hosting, apps and training stay free, every year.",
  answerNe: "सफ्टवेयर, होस्टिङ, एप र तालिम निःशुल्क। तिर्नु पर्ने केवल स्मार्ट आईडी कार्ड।",
} as const;

export const paidItem = {
  title: "Smart ID card",
  body: "Attendance, gate, library and canteen. The only thing you pay for.",
} as const;

export const cardFeatures = [
  "Attendance at the gate",
  "Campus and hostel access",
  "Library in one tap",
  "Canteen payments",
  "Photo ID with QR",
] as const;

export const techStack = [
  {
    title: "Biometric attendance",
    body: "Works with ZKTeco and most RFID readers.",
  },
  {
    title: "Vidhyalaya EMIS cloud",
    body: "Kathmandu-hosted, encrypted, nightly backups.",
  },
  {
    title: "Smart ID cards",
    body: "Printed at your front desk from one record.",
  },
  {
    title: "Payments & SMS",
    body: "eSewa, Khalti, Fonepay in. SMS and push out.",
  },
] as const;

export const techImages = [
  {
    image: "/tech/attendance-device.jpg",
    alt: "Illustration of a biometric fingerprint attendance device at a school entrance, a student marking attendance",
    caption: "Fingerprint attendance, marked at the gate",
  },
  {
    image: "/tech/parent-app.jpg",
    alt: "Illustration of a parent's phone showing the live school bus route and arrival notifications from Vidhyalaya EMIS",
    caption: "Live bus route and arrival alerts, on the guardian's phone",
  },
] as const;

export const appImage = {
  image: "/app/phone.jpg",
  width: 1024,
  height: 1024,
  alt: "Illustration of a hand holding a phone running the Vidhyalaya guardian app with fee status and school notifications",
} as const;

export const appPoints = [
  "Fees and receipts",
  "Results same day",
  "Notices and alerts",
  "Live bus location",
  "Nepali and English",
];

export const faq = [
  {
    q: "Is Vidhyalaya EMIS really free?",
    a: "Yes. Software, hosting, apps, website, training and support are free. Only smart ID cards and readers are charged.",
  },
  {
    q: "How long does it take to go live?",
    a: "Two to three weeks for most schools, with migration and Nepali-language training included.",
  },
  {
    q: "Where is our data stored?",
    a: "In a Kathmandu data centre, encrypted, with nightly backups. It never leaves Nepal.",
  },
  {
    q: "Does it work with the attendance machines we already have?",
    a: "Usually yes. Vidhyalaya works with ZKTeco and most RFID or fingerprint readers.",
  },
  {
    q: "Can parents pay fees online?",
    a: "Yes: eSewa, Khalti, Fonepay and bank transfer, with automatic receipts and reminders.",
  },
  {
    q: "Does it produce CEHRD / EMIS returns?",
    a: "Government-format reports generate from live data, so the return is an export, not paperwork.",
  },
  {
    q: "What if the internet goes down?",
    a: "Attendance and receipts keep working offline and sync when the line returns.",
  },
] as const;

/** Nepali lines shown beside the English headings. */
export const nepali = {
  heroTitle: "विद्यालयको सम्पूर्ण व्यवस्थापन, एउटै पर्दाबाट।",
  product: "हरेक बिहान सबैभन्दा पहिले खुल्ने पर्दा।",
  pricing: "सफ्टवेयर, होस्टिङ, एप, वेबसाइट, GPS र हाजिरी मेसिन, सबै निःशुल्क।",
  features: "विद्यालयको हरेक काम, एघार मोड्युलमा।",
  cards: "एउटै कार्ड, दिनभरका सबै काम।",
  fees: "फी तिर्ने दिन, लाइनको झन्झट बिना।",
  records: "हरेक विद्यार्थी, एउटै फाइलमा।",
  tech: "तपाईंको हार्डवेयरसँग पहिले नै बोल्ने सफ्टवेयर।",
  app: "अभिभावकको पकेटमा विद्यालय।",
  audiences: "तपाईंले चलाउने विद्यालयकै लागि बनेको।",
  compliance: "प्रमाणित, दर्ता, नेपालमै होस्ट।",
  faq: "प्रधानाध्यापकले सोध्ने पहिला प्रश्नहरू।",
  contact: "डेमो बुक गर्नुहोस्, वा सिधै फोन गर्नुहोस्।",
} as const;
