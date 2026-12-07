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

/**
 * The homepage head. One string each, shared by the layout, the page and the
 * open graph tags, so the title and description never drift apart.
 * Keep the title under 60 characters and the description under 160.
 */
export const seoTitle =
  "School Management System in Nepal | EMIS Software | Vidhyalaya";
export const seoDescription =
  "Vidhyalaya is a free school management system and EMIS software for Nepal: admissions, attendance, fees, exams, payroll and CEHRD reporting. Book a demo.";

/**
 * Search vocabulary. Metadata, structured data and the on-page search-terms
 * block all read from here, so a new phrase is added in one place.
 */
export const keywords = [
  "school management system Nepal",
  "school management software Nepal",
  "best school management software in Nepal",
  "free school management software Nepal",
  "EMIS Nepal",
  "EMIS software Nepal",
  "EMIS software Kathmandu",
  "education management information system Nepal",
  "SMIS Nepal",
  "student information system Nepal",
  "school ERP Nepal",
  "college management software Nepal",
  "+2 college management system Nepal",
  "school software Nepal",
  "school software Kathmandu",
  "attendance software Nepal",
  "biometric attendance software Nepal",
  "school fee management software Nepal",
  "school accounting software Nepal",
  "result management software Nepal",
  "marksheet software Nepal",
  "report card software Nepal",
  "payroll software for schools Nepal",
  "school library software Nepal",
  "school bus GPS tracking Nepal",
  "student ID card system Nepal",
  "RFID attendance Nepal",
  "parent app for schools Nepal",
  "school website Nepal",
  "online fee payment eSewa Khalti school",
  "CEHRD EMIS reporting software",
  "educational ERP Nepal",
  "school management system Kathmandu",
  "school management system Lalitpur",
  "school management system Pokhara",
  "school management system Biratnagar",
  "विद्यालय व्यवस्थापन सफ्टवेयर",
  "स्कुल म्यानेजमेन्ट सफ्टवेयर नेपाल",
  "स्कुल सफ्टवेयर नेपाल",
  "निःशुल्क स्कुल सफ्टवेयर",
  "विद्यालय EMIS",
  "स्कुल व्यवस्थापन प्रणाली",
  "हाजिरी सफ्टवेयर",
  "विद्यार्थी व्यवस्थापन प्रणाली",
  "EMIS",
  "SMIS",
  "CEHRD",
] as const;

/** Phrases schools actually type before they call. Rendered as text, not links. */
export const relatedSearches = [
  "school management system in Nepal price",
  "free school management software in Nepal",
  "best EMIS software in Nepal",
  "EMIS login Nepal",
  "CEHRD school data reporting",
  "school attendance software Nepal",
  "school fee software with Khalti",
  "school ERP for +2 colleges",
  "student information system Nepal",
  "parent app for school Nepal",
  "school bus tracking app Nepal",
  "smart ID card attendance school Nepal",
  "विद्यालय व्यवस्थापन सफ्टवेयर",
  "स्कुल म्यानेजमेन्ट सफ्टवेयर नेपाल",
  "स्कुलको हाजिरी सफ्टवेयर",
] as const;

/** Short definitions, for the query "what is EMIS in Nepal". */
export const explainer = {
  title: "EMIS, SMIS, ERP: the words every demo uses",
  ne: "EMIS, SMIS र स्कुल ERP भनेको के हो?",
  lede:
    "Three acronyms come up in every sales meeting in Kathmandu, and they are not the same thing.",
  paragraphs: [
    "EMIS means education management information system. In Nepal the phrase is used two ways: the government system that CEHRD, the Centre for Education and Human Resource Development, uses to collect enrolment, teacher and infrastructure data every year, and the software a school runs its own records on. The two meet where a school has to produce a return it did not key in twice.",
    "SMIS is a student management information system. Where EMIS describes the whole institution, SMIS follows one student from admission to alumni: attendance, marks, fees, guardians and the sibling in Grade 4.",
    "School ERP is the shop-window word for the same software with accounting and payroll inside it. Vidhyalaya EMIS took the first name because CEHRD returns are the part of the year schools lose weeks to.",
  ],
  terms: [
    {
      term: "EMIS",
      body: "Education management information system. Institution-level records and the yearly CEHRD return.",
    },
    {
      term: "SMIS",
      body: "Student management information system. One record per student, from admission through results.",
    },
    {
      term: "School ERP",
      body: "The whole school in one system: fees, accounting, payroll, inventory and transport beside academics.",
    },
    {
      term: "CEHRD",
      body: "Centre for Education and Human Resource Development, the body that collects Nepal's national school data.",
    },
  ],
} as const;

/** Buying advice, written to be useful on its own. */
export const buyerGuide = {
  title: "Six questions to ask before you buy school software in Nepal",
  ne: "सफ्टवेयर किन्नु अघि सोध्नुपर्ने प्रश्नहरू।",
  items: [
    {
      title: "Does the return come out as a file?",
      body: "Ask for a sample CEHRD export produced from live data, not a screenshot from a slide. Formats change; see how fast the vendor updates one.",
    },
    {
      title: "Where do the records live?",
      body: "Get the country and the provider in writing, plus how you take your data out if you ever leave. Student data is the most sensitive record a school keeps.",
    },
    {
      title: "Does it survive the power going out?",
      body: "Attendance at the gate and a receipt at the counter have to work with no internet and sync when the line returns.",
    },
    {
      title: "Who is trained, in which language?",
      body: "Office staff key in most of the data, not the computer teacher. Training in Nepali, on site, decides whether the system is used in week two.",
    },
    {
      title: "What does year three cost?",
      body: "Free often means free for one year. Ask for the price of cards, SMS and hardware, and for the renewal figure in writing.",
    },
    {
      title: "Who answers at 9 a.m.?",
      body: "A fee counter stops on the busiest morning of the term. Get a support number, a name and an answer time before you sign.",
    },
  ],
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

/** Anchors listed in the footer, including the search-facing sections. */
export const onPageLinks = [
  { label: "School management system", href: "#product" },
  { label: "Free package and pricing", href: "#pricing" },
  { label: "Modules and features", href: "#features" },
  { label: "Smart ID cards", href: "#id-cards" },
  { label: "What is an EMIS?", href: "#what-is-emis" },
  { label: "Before you buy", href: "#buying-guide" },
  { label: "Data and compliance", href: "#compliance" },
  { label: "Questions and answers", href: "#faq" },
  { label: "Contact and demo", href: "#contact" },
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
  {
    q: "What does EMIS stand for in Nepal?",
    a: "Education management information system: the software and the government reporting that both carry the name. CEHRD collects national school data through EMIS, and a school's own EMIS holds the records that feed it.",
  },
  {
    q: "What is the difference between EMIS and SMIS?",
    a: "EMIS describes the institution: enrolment, staff, infrastructure and finance. SMIS follows one student, from admission through attendance, marks and fees. Vidhyalaya runs both from the same records.",
  },
  {
    q: "How much does school management software cost in Nepal?",
    a: "Most vendors charge per student, per year, plus setup. Vidhyalaya charges nothing for software, hosting, apps, website, GPS, the attendance device, training or support. Smart ID cards and readers are the only line on the invoice.",
  },
  {
    q: "Does it work for +2 colleges and NEB results?",
    a: "Yes. Streams, credit hours, internal assessment and NEB-format transcripts are part of the same system, alongside Grade 1 report cards.",
  },
  {
    q: "Can we run more than one branch?",
    a: "Yes. Each branch keeps its own roll, fee heads and staff, with a group dashboard and consolidated finance on top.",
  },
  {
    q: "How does a parent know the child reached school?",
    a: "The card or fingerprint reader marks attendance at the gate. The guardian app and an SMS go out within the minute, and the same app shows the bus position.",
  },
  {
    q: "Do we get a school website and an app with our own name?",
    a: "Yes. The website is fed by live data, so notices, results and galleries update without a developer, and the guardian, teacher and staff apps carry the school's name.",
  },
  {
    q: "What happens to the records we keep in Excel?",
    a: "We clean and import them during onboarding: students, guardians, fee balances and staff. Migration is part of the free setup, not a paid project.",
  },
  {
    q: "Does the software work in Nepali?",
    a: "The interface runs in Nepali and English, and reports, marksheets and receipts can print in either. Training is given in Nepali.",
  },
  {
    q: "How is Vidhyalaya different from other school software in Nepal?",
    a: "Two things. We charge for cards, not for seats, so the price does not grow with your roll. And the CEHRD return is generated from the records the office already keys in, instead of being a separate exercise in December.",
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
