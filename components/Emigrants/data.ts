// Content of the /emigrants landing, in the order of the "სეგმენტების ჯორნი — ტაბებით"
// wireframe (ემიგრანტები tab). Blocks marked CURATED or QUERY there will come from the CMS;
// until then they read from here. Figures (amounts, rates, fees, hours) are placeholders
// for the bank to confirm.

const IMG = "/images/emigrants";

/** Level 2 and 3 pages of the segment (wireframe levels 2 and 3) */
export const EMIGRANT_URLS = {
  loans: "/emigrants/loans",
  cards: "/emigrants/cards",
  deposits: "/emigrants/deposits",
  transfers: "/emigrants/transfers",
  payments: "/emigrants/payments",
  remittances: "/emigrants/remittances",
  mycredo: "/emigrants/mycredo",
  product: (slug: string) => `/emigrants/products/${slug}`,
  /** Shared offers page on its banking tab, filtered to emigrants */
  offers: "/offers?tab=banking&segment=emigrants",
};

// TODO: the video banking request URL
export const VIDEO_CALL_HREF = "#";

/* 1 · Hero campaign (CURATED: swapped from the CMS) */
export const FEATURED_CAMPAIGN = {
  label: "კამპანია",
  title: "იპოთეკური სესხი ემიგრანტებისთვის",
  text: "შეიძინე ბინა საქართველოში დისტანციურად — განაცხადიდან ხელშეკრულებამდე, ჩამოსვლის გარეშე.",
  image: `${IMG}/offer-mortgage.png`,
  href: EMIGRANT_URLS.product("mortgage"),
};

/* 2 · Remote service */
export const NEW_CUSTOMER_STEPS = [
  { title: "რეგისტრაცია", text: "შეავსე მოკლე ფორმა და აირჩიე ვიდეოზარისთვის მოსახერხებელი დრო." },
  { title: "იდენტიფიკაცია ვიდეოზარით", text: "ბანკირი ვიდეოზარში დაადასტურებს შენს ვინაობას — ფილიალში მისვლა არ გჭირდება." },
  { title: "ანგარიშის გახსნა", text: "ანგარიში იმავე ზარში გაიხსნება; ბარათს შეუკვეთავ Mycredo-დან." },
];

export const REQUIRED_DOCUMENTS = [
  "პირადობის მოწმობა ან პასპორტი",
  "საცხოვრებელი ქვეყნის ბინადრობის ან სამუშაო ნებართვა (თუ გაქვს)",
  "სმარტფონი ან კომპიუტერი კამერით",
  "სტაბილური ინტერნეტი",
];

export const VIDEO_GUIDES = [
  { title: "როგორ გავხდე მომხმარებელი ვიდეოზარით", length: "2:40" },
  { title: "როგორ შევუკვეთო ბარათი Mycredo-ში", length: "1:55" },
  { title: "როგორ მივიღო გზავნილი აპლიკაციაში", length: "1:30" },
];

export const MYCREDO_OPERATIONS = [
  "ბალანსისა და ამონაწერის ნახვა",
  "გადარიცხვა საქართველოში და საზღვარგარეთ",
  "ფულადი გზავნილის მიღება",
  "ვალუტის გადაცვლა",
  "ბარათის შეკვეთა და მართვა",
  "ანაბრის გახსნა",
];

export const BANKER_TOPICS = ["სესხის განაცხადი", "იპოთეკა და ბინის შეძენა", "დოკუმენტების განახლება", "ანგარიშის დახურვა", "პირობების გადახედვა"];

/* 3 · Offers (QUERY: banking offers tagged for emigrants, soonest-ending first in the CMS) */
export type CategorySlug = "loans" | "cards" | "deposits" | "transfers" | "payments" | "remittances" | "mycredo";

/** Picks the small icon next to the product name on an offer card */
export type OfferKind = "loan" | "deposit" | "transfer" | "remittance" | "card";

export type Offer = {
  title: string;
  /** The product the offer is for, shown above the title */
  product: string;
  kind: OfferKind;
  image: string;
  /** Last day of the offer, YYYY-MM-DD (Tbilisi) */
  until: string;
  href: string;
  /** Emigrant category the offer belongs to (category pages list only theirs) */
  category?: CategorySlug;
};

export const OFFERS: Offer[] = [
  {
    title: "იპოთეკური სესხი ემიგრანტებისთვის — შეიძინე ბინა საქართველოში დისტანციურად",
    product: "იპოთეკური სესხი",
    kind: "loan",
    image: `${IMG}/offer-mortgage.png`,
    until: "2026-12-31",
    href: "/emigrants/products/mortgage",
    category: "loans",
  },
  {
    title: "ზრდადი ანაბარი გაზრდილი განაკვეთით",
    product: "ზრდადი ანაბარი",
    kind: "deposit",
    image: `${IMG}/offer-deposit.png`,
    until: "2026-12-31",
    href: "/emigrants/products/growth-deposit",
    category: "deposits",
  },
  {
    title: "უფასო საერთაშორისო გადარიცხვა SWIFT-ით",
    product: "SWIFT — საერთაშორისო გადარიცხვა და ჩარიცხვა",
    kind: "transfer",
    image: `${IMG}/product-transfers.png`,
    until: "2026-12-20",
    href: "/emigrants/products/swift",
    category: "transfers",
  },
  {
    title: "ფულადი გზავნილი Ria-ს სისტემით უსაკომისიოდ",
    product: "საერთაშორისო სავალუტო ჩარიცხვები Ria-ს სისტემით",
    kind: "remittance",
    image: `${IMG}/product-remittances.png`,
    until: "2027-01-15",
    href: "/emigrants/products/ria-transfers",
    category: "remittances",
  },
];

/* 4 · Remittances */
export type RemittanceSystem = {
  name: string;
  currencies: string[];
  /** How the money can be collected in Georgia */
  methods: string[];
  /** Can be received straight into Mycredo */
  app: boolean;
};

const RIA: RemittanceSystem = { name: "Ria", currencies: ["USD", "EUR", "GEL"], methods: ["ანგარიშზე", "ფილიალში ნაღდით"], app: true };
const WESTERN_UNION: RemittanceSystem = { name: "Western Union", currencies: ["USD", "EUR"], methods: ["ფილიალში ნაღდით"], app: false };
const MONEYGRAM: RemittanceSystem = { name: "MoneyGram", currencies: ["USD", "EUR"], methods: ["ანგარიშზე", "ფილიალში ნაღდით"], app: true };
const INTEL_EXPRESS: RemittanceSystem = { name: "Intel Express", currencies: ["USD", "EUR"], methods: ["ფილიალში ნაღდით"], app: false };
const SEPA: RemittanceSystem = { name: "SEPA მომენტალური", currencies: ["EUR"], methods: ["ანგარიშზე"], app: true };

export const REMITTANCE_COUNTRIES: { code: string; name: string; systems: RemittanceSystem[] }[] = [
  { code: "IT", name: "იტალია", systems: [RIA, WESTERN_UNION, MONEYGRAM, SEPA] },
  { code: "GR", name: "საბერძნეთი", systems: [RIA, WESTERN_UNION, INTEL_EXPRESS, SEPA] },
  { code: "ES", name: "ესპანეთი", systems: [RIA, WESTERN_UNION, MONEYGRAM, SEPA] },
  { code: "DE", name: "გერმანია", systems: [RIA, WESTERN_UNION, SEPA] },
  { code: "FR", name: "საფრანგეთი", systems: [RIA, MONEYGRAM, SEPA] },
  { code: "US", name: "აშშ", systems: [RIA, WESTERN_UNION, MONEYGRAM] },
  { code: "GB", name: "გაერთიანებული სამეფო", systems: [RIA, WESTERN_UNION, MONEYGRAM] },
  { code: "IL", name: "ისრაელი", systems: [WESTERN_UNION, INTEL_EXPRESS] },
  { code: "TR", name: "თურქეთი", systems: [WESTERN_UNION, INTEL_EXPRESS] },
];

export const REMITTANCE_TERMS_HREF = "#";

/* 6 · Loans */
export type LoanCard = {
  slug: string;
  calcId: string;
  title: string;
  benefits: string[];
  amount: string;
  term: string;
  nominal: string;
  effective: string;
};

export const LOANS: LoanCard[] = [
  {
    slug: "mortgage",
    calcId: "mortgage",
    title: "იპოთეკური სესხი",
    benefits: ["ბინის შეძენა საქართველოში დისტანციურად", "უცხოური შემოსავლის გათვალისწინებით"],
    amount: "15 000 – 500 000 ₾",
    term: "240 თვემდე",
    nominal: "11%-დან",
    effective: "12.4%-დან",
  },
  {
    slug: "consumer-loan",
    calcId: "consumer",
    title: "სამომხმარებლო სესხი",
    benefits: ["ნებისმიერი მიზნისთვის", "განაცხადი Mycredo-დან ან ბანკირთან"],
    amount: "1 500 – 80 000 ₾",
    term: "60 თვემდე",
    nominal: "16%-დან",
    effective: "18.2%-დან",
  },
  {
    slug: "credit-builder",
    calcId: "credit-builder",
    title: "სესხი საკრედიტო ისტორიის გასაუმჯობესებლად",
    benefits: ["გამოასწორე საკრედიტო ისტორია", "მცირე თანხით, მოკლე ვადით"],
    amount: "500 – 5 000 ₾",
    term: "24 თვემდე",
    nominal: "20%-დან",
    effective: "23.5%-დან",
  },
];

/* 7 · Deposits */
export type DepositCard = {
  slug: string;
  calcId: string;
  title: string;
  currencies: string;
  term: string;
  rate: string;
  payout: string;
  /** Promotion end date, when a promotion applies */
  promoUntil?: string;
  /** Opening can start from here (otherwise the second button is "გაიგე მეტი") */
  canOpen: boolean;
};

export const DEPOSITS: DepositCard[] = [
  {
    slug: "term-deposit",
    calcId: "term",
    title: "ვადიანი ანაბარი",
    currencies: "GEL · USD · EUR",
    term: "3–24 თვე",
    rate: "11%-მდე წლიური",
    payout: "ყოველთვიურად ან ვადის ბოლოს",
    promoUntil: "31.01.2027",
    canOpen: true,
  },
  {
    slug: "growth-deposit",
    calcId: "growth",
    title: "ზრდადი ანაბარი",
    currencies: "GEL · USD",
    term: "12–36 თვე",
    rate: "12%-მდე წლიური",
    payout: "ვადის ბოლოს",
    canOpen: true,
  },
  {
    slug: "demand-deposit",
    calcId: "demand",
    title: "მოთხოვნამდე ანაბარი",
    currencies: "GEL · USD · EUR · GBP",
    term: "უვადო",
    rate: "6%-მდე წლიური",
    payout: "ყოველთვიურად",
    canOpen: false,
  },
];

/* 8 · Calculator products for this page */
export const CALCULATOR_PRODUCTS = {
  loan: [
    { id: "mortgage", label: "იპოთეკური სესხი", rate: 0.11, min: 15000, max: 500000, terms: [60, 120, 180, 240] },
    { id: "consumer", label: "სამომხმარებლო სესხი", rate: 0.16, min: 1500, max: 80000, terms: [12, 24, 36, 48, 60] },
    { id: "credit-builder", label: "საკრედიტო ისტორიის სესხი", rate: 0.2, min: 500, max: 5000, terms: [6, 12, 24] },
  ],
  deposit: [
    { id: "term", label: "ვადიანი ანაბარი", rate: 0.11, min: 300, max: 1000000, terms: [3, 6, 12, 24] },
    { id: "growth", label: "ზრდადი ანაბარი", rate: 0.12, min: 300, max: 1000000, terms: [12, 24, 36] },
    { id: "demand", label: "მოთხოვნამდე ანაბარი", rate: 0.06, min: 0, max: 1000000, terms: [6, 12, 24] },
  ],
};

/* 9 · Products and services */
const card = (title: string, text: string, image: string, href: string) => ({
  title,
  text,
  image: `${IMG}/${image}.png`,
  href,
  initial: title[0] === "M" ? "მ" : title[0],
});

export const PRODUCT_CATEGORIES = [
  card("ანგარიშები და ბარათები", "Mastercard სადებეტო ბარათი მიწოდებით საქართველოში ან საზღვარგარეთ", "product-cards", EMIGRANT_URLS.cards),
  card("სესხები", "იპოთეკური, სამომხმარებლო და საკრედიტო ისტორიის სესხი", "product-loans", EMIGRANT_URLS.loans),
  card("ანაბრები", "ვადიანი, ზრდადი და მოთხოვნამდე ანაბრები", "product-deposits", EMIGRANT_URLS.deposits),
];

export const SERVICES = [
  card("ფულადი გზავნილები", "მიიღე გზავნილი ანგარიშზე, ფილიალში ან Mycredo-ში", "product-remittances", EMIGRANT_URLS.remittances),
  card("გადარიცხვები", "SWIFT, SEPA და ბარათის ნომრით გადარიცხვა", "product-transfers", EMIGRANT_URLS.transfers),
  card("გადახდები", "Apple Pay, Google Pay და Keepz QR", "product-keepz", EMIGRANT_URLS.payments),
  card("Mycredo", "ფინანსების ჟურნალი, დაგროვება და ბანკი ტელეფონში", "product-services", EMIGRANT_URLS.mycredo),
];

/* 10 · Debit card */
export const DEBIT_CARD = {
  title: "Mastercard სადებეტო ბარათი ემიგრანტებისთვის",
  text: "შეუკვეთე ბარათი დისტანციურად, Mycredo-ში, და მიიღე საქართველოში ან საზღვარგარეთ.",
  details: [
    ["ვალუტა", "GEL · USD · EUR"],
    ["ბარათის ღირებულება", "უფასო"],
    ["მომსახურების საკომისიო", "2 ₾ / თვე"],
    ["მოქმედების ვადა", "3 წელი"],
    ["მიწოდება", "საქართველოში უფასოდ; საზღვარგარეთ — ქვეყნის მიხედვით"],
  ],
  digital: "ციფრული ბარათი შეკვეთისთანავე აქტიურდება Mycredo-ში — ფიზიკურ ბარათს არ უნდა დაელოდო.",
  href: EMIGRANT_URLS.product("mastercard-debit-emigrants"),
};

/* 11 · Mycredo */
export const MYCREDO_FEATURES = ["შეამოწმე ბალანსი ნებისმიერი ქვეყნიდან", "გადარიცხე თანხა და მიიღე გზავნილი", "მართე ბარათი და ლიმიტები"];

/* 12 · Credo Rcheuli */
export const RCHEULI_BENEFITS = ["პრემიუმ ბარათი", "განსაკუთრებული პირობები ანაბრებსა და სესხებზე", "კონსიერჟის მომსახურება", "პირადი ბანკირი"];

/* 13 · Personal banker form */
export const RESIDENCE_COUNTRIES = ["იტალია", "საბერძნეთი", "ესპანეთი", "გერმანია", "საფრანგეთი", "აშშ", "გაერთიანებული სამეფო", "ისრაელი", "თურქეთი", "სხვა"];

export const CONSULTATION_TOPICS = ["სესხი", "იპოთეკა", "ანაბარი", "ანგარიში და ბარათი", "ფულადი გზავნილი", "სხვა"];

/** International codes, chosen apart from the country of residence */
export const DIAL_CODES = [
  ["+39", "IT"],
  ["+30", "GR"],
  ["+34", "ES"],
  ["+49", "DE"],
  ["+33", "FR"],
  ["+1", "US"],
  ["+44", "GB"],
  ["+972", "IL"],
  ["+90", "TR"],
  ["+995", "GE"],
];

/** Call slots, in Tbilisi time */
export const CALL_TIMES = ["10:00 – 12:00", "12:00 – 14:00", "14:00 – 16:00", "16:00 – 18:00", "18:00 – 20:00"];

// Turn on if the banker team also consults on Telegram
export const TELEGRAM_ENABLED = false;

/* 14 · Contact channels */
export const CONTACTS = [
  {
    title: "WhatsApp",
    detail: "+995 32 2 42 42 42",
    hours: "ორშ–შაბ, 09:00–21:00",
    icon: "contact-whatsapp",
    tone: "positive",
    href: "https://wa.me/995322424242",
  },
  {
    title: "ცხელი ხაზი",
    detail: "+995 32 2 42 42 42",
    hours: "24/7",
    icon: "contact-phone",
    tone: "secondary",
    href: "tel:+995322424242",
  },
  {
    title: "ვიდეოზარი",
    detail: "ბანკირთან პირდაპირ",
    hours: "ორშ–პარ, 10:00–19:00",
    icon: "contact-video",
    tone: "notice",
    href: VIDEO_CALL_HREF,
  },
] as const;

export const TIMEZONE_NOTE = "თბილისის დროით (GMT+4)";

/* 15 · Community (CURATED) */
export const COMMUNITY = [
  { title: "ემიგრანტების Facebook თემი", text: "კითხვები, რჩევები და სიახლეები ემიგრანტებისგან და ბანკისგან", icon: "/icons/footer/facebook.svg", href: "#" },
  { title: "ვიდეოინსტრუქციები YouTube-ზე", text: "ნაბიჯ-ნაბიჯ: ანგარიში, ბარათი, გზავნილი და Mycredo", icon: "/icons/footer/youtube.svg", href: "#" },
];

/* 16 · FAQ */
export const FAQ = [
  {
    question: "შემიძლია ანგარიშის გახსნა საზღვარგარეთიდან?",
    answer: "დიახ. დაჯავშნე ვიდეოზარი, ბანკირი დაადასტურებს შენს ვინაობას და ანგარიშს იმავე ზარში გაგიხსნის.",
  },
  {
    question: "რა დოკუმენტები დამჭირდება?",
    answer: "პირადობის მოწმობა ან პასპორტი. პროდუქტის მიხედვით ბანკირი შეიძლება დამატებით დოკუმენტებსაც გთხოვოს.",
  },
  {
    question: "როგორ მივიღო ბარათი?",
    answer: "ბარათს Mycredo-ში შეუკვეთავ და მიიღებ საქართველოში ან საზღვარგარეთ, მიწოდების პირობების მიხედვით. ციფრული ბარათი მაშინვე აქტიურდება.",
  },
  {
    question: "როდის ჩაირიცხება გზავნილი?",
    answer: "ვადა სისტემაზეა დამოკიდებული; ნაწილი გზავნილისა პირდაპირ Mycredo-ში ჩაირიცხება. აირჩიე ქვეყანა გზავნილების ბლოკში და ნახე პირობები.",
  },
  {
    question: "როგორ დავადასტურო საზღვარგარეთ მიღებული შემოსავალი?",
    answer: "საკმარისია დამსაქმებლის ცნობა ან ანგარიშის ამონაწერი; ზუსტ ჩამონათვალს ბანკირი კონსულტაციისას გეტყვის.",
  },
  {
    question: "რა ხდება განაცხადის გაგზავნის შემდეგ?",
    answer: "ბანკირი დაგიკავშირდება არჩეული არხით, დააზუსტებს დეტალებს და გეტყვის შემდეგ ნაბიჯებს.",
  },
];

export const FAQ_LINKS = [
  { label: "ტარიფები", href: "#" },
  { label: "მომსახურების პირობები", href: "#" },
];
