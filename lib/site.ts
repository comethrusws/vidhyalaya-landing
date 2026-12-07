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
    officePhone: "+977 1 5907373",
    officePhoneHref: "tel:+97715907373",
    whatsapp: "9779765022156",
    email: "hello@vidhyalayaemis.app",
    support: "support@vidhyalayaemis.app",
    addressLine1: "Level 4, Vidhyalaya House",
    addressLine2: "Kumaripati, Lalitpur 44700",
    addressLine3: "Bagmati Province, Nepal",
    mapUrl: "https://maps.google.com/?q=Kumaripati,+Lalitpur,+Nepal",
    hours: "Sun to Fri, 8:00 AM to 5:30 PM",
  },
  socials: {
    facebook: "https://facebook.com/vidhyalaya",
    linkedin: "https://linkedin.com/company/vidhyalaya",
    youtube: "https://youtube.com/@vidhyalaya",
  },
} as const;

export const nav = [
  { label: "Product", href: "#product" },
  { label: "Pricing", href: "#pricing" },
  { label: "Features", href: "#features" },
  { label: "Compliance", href: "#compliance" },
  { label: "FAQ", href: "#faq" },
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
  { title: "Attendance", body: "Biometric, RFID or app, synced the same minute.", icon: "check" },
  { title: "Fees & accounting", body: "Invoices, part-payments and receipts.", icon: "wallet" },
  { title: "Exams & results", body: "Marks entered once, marksheets printed.", icon: "chart" },
  { title: "HR & payroll", body: "Staff records, leave and salary.", icon: "people" },
  { title: "Parent app", body: "Fees, notices and results in Nepali.", icon: "chat" },
  { title: "Library", body: "Issue, return and overdue fines.", icon: "book" },
  { title: "Transport", body: "Live bus location and boarding alerts.", icon: "bus" },
  { title: "Hostel & canteen", body: "Rooms, mess billing and wallet top-ups.", icon: "bed" },
  { title: "Inventory", body: "Assets, stores and re-order alerts.", icon: "box" },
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

/** The free-package hook: the software is free, hardware is what we sell. */
export const freeItems = [
  { title: "Free setup & migration", body: "We move your existing records in for you." },
  { title: "Free cloud hosting", body: "Kathmandu-hosted, nightly backups included." },
  { title: "Free mobile apps", body: "Guardian, teacher and staff apps, Android & iOS." },
  { title: "Free school website", body: "A professional site fed by your live data." },
  { title: "Free GPS tracking", body: "Live bus location on the guardian's phone." },
  { title: "Free attendance device", body: "Biometric scanner supplied and configured." },
] as const;

export const freeHook = {
  question: "If the software is free, how do we stay in business?",
  answer:
    "We charge only for the hardware in your students' hands: smart ID cards and the readers behind them. Software, hosting, apps, training and support stay free, for every school, every year.",
  answerNe: "सफ्टवेयर, होस्टिङ, एप र तालिम निःशुल्क। तिर्नु पर्ने केवल स्मार्ट आईडी कार्ड।",
} as const;

export const cardFeatures = [
  "Contactless attendance at the gate",
  "Access control for campus and hostels",
  "Library issue and return in one tap",
  "Canteen and school-store payments",
  "Photo ID with QR verification",
] as const;

export const techStack = [
  {
    title: "Biometric attendance",
    body: "Works with ZKTeco fingerprint and RFID readers you may already own.",
  },
  {
    title: "Vidhyalaya EMIS cloud",
    body: "Hosted in Kathmandu, encrypted, backed up nightly and monitored.",
  },
  {
    title: "Smart ID cards",
    body: "Printed at your front desk from the same student record.",
  },
  {
    title: "Payments & SMS",
    body: "eSewa, Khalti and Fonepay in, SMS and push notices out.",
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

export const appPoints = [
  "Fees, receipts and outstanding balance",
  "Results the day marks are approved",
  "Notices, holidays and event alerts",
  "Live bus location and boarding alerts",
  "Available in Nepali and English",
];

export const faq = [
  {
    q: "Is Vidhyalaya EMIS really free?",
    a: "Yes. The software, hosting, mobile apps, school website, training and support are free for every school and college. We charge only for smart ID cards and readers: the hardware your students carry.",
  },
  {
    q: "How long does it take to go live?",
    a: "Most schools are live in two to three weeks. We migrate your existing records, sit with your office staff for training in Nepali, and stay on call through the first fee cycle.",
  },
  {
    q: "Where is our data stored?",
    a: "In a Kathmandu data centre, encrypted, with nightly backups. Your records never leave Nepal, and the Individual Privacy Act, 2075 governs how they are handled.",
  },
  {
    q: "Does it work with the attendance machines we already have?",
    a: "Usually, yes. Vidhyalaya works with ZKTeco and most RFID or fingerprint readers. If yours is not on the list, we supply and configure a device at no cost.",
  },
  {
    q: "Can parents pay fees online?",
    a: "Yes. eSewa, Khalti, Fonepay and bank transfer. Invoices, instalments and receipts are automatic, and reminders go out without anyone chasing.",
  },
  {
    q: "Does it produce CEHRD / EMIS returns?",
    a: "Government-format reports are generated from your live data, so the annual return is an export, not a month of paperwork.",
  },
  {
    q: "What if the internet goes down?",
    a: "Attendance and fee receipts keep working offline and sync when the line returns. Your dashboard catches up on its own.",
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
