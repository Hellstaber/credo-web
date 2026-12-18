// Content of the /expats landing, in the order of the "სეგმენტების ჯორნი — ტაბებით" wireframe
// (ექსპატები tab, level 1). CURATED and QUERY blocks will come from the CMS; until then they read
// from here. Prices, rates, fees and hours are placeholders for the bank to confirm.

import type { Offer } from "@/components/Emigrants/data";
import type { IconKind } from "./ProductIcon";

const IMG = "/images/expats";

// TODO: the video banking URL
export const VIDEO_CALL_HREF = "#";
export const OFFERS_HREF = "/offers?tab=banking&segment=expats";

/* 1 · Hero campaign strip (CURATED: one current campaign) */
export const HERO_CAMPAIGN = {
  deadline: "31 იანვრამდე",
  text: "Expat Package — პირველი 3 თვე 0 ₾",
  href: "#packages",
};

/* 2 · Video banking & onboarding */
export const ONBOARDING = {
  title: "ვიდეობანკინგი და ონბორდინგი",
  lead: "გახდი მომხმარებელი ვიდეოზარით — ინგლისურად, რუსულად ან ქართულად.",
  steps: [
    { title: "ვიდეოზარი", text: "დაუკავშირდი ბანკირს ვიდეოზარით, სამუშაო საათებში." },
    { title: "იდენტიფიკაცია", text: "ბანკირი ზარში დაადასტურებს შენს ვინაობას პასპორტით." },
    { title: "ანგარიში და ბარათი", text: "ანგარიში იმავე ზარში გაიხსნება; ბარათს მიიღებ ექსპატ სერვისცენტრში ან მიწოდებით." },
  ],
  documents: ["პასპორტი", "საქართველოს ბინადრობის მოწმობა (თუ გაქვს)", "ტელეფონის ნომერი"],
  info: [
    ["ენა", "ინგლისური · რუსული · ქართული"],
    ["სამუშაო საათები", "ორშ–პარ, 10:00–19:00 (GMT+4)"],
  ] as [string, string][],
  operations: [
    "ბალანსი და ამონაწერი",
    "გადარიცხვა საქართველოში და საზღვარგარეთ",
    "ვალუტის გადაცვლა",
    "ბარათის მართვა და ლიმიტები",
    "კომუნალური გადასახადები",
    "ანაბრის გახსნა",
  ],
  bankerTopics: ["სესხი", "ანგარიშის დოკუმენტები", "ბიზნეს ანგარიში", "ტარიფები", "საგადასახადო რეზიდენტობა"],
  primary: "დაიწყე ვიდეოზარი",
};

/* 2b · Community: the official channels, as two cards under onboarding (titles only) */
export const COMMUNITY = [
  { id: "telegram", title: "გამოიწერე ექსპატების Telegram არხი", href: "#", tone: "secondary" },
  { id: "facebook", title: "გაწევრიანდი ექსპატების Facebook ჯგუფში", href: "#", tone: "primary" },
] as const;

/* 3 · Business account opening */
export const BUSINESS = {
  who: [
    "უცხო ქვეყნის მოქალაქე, რომელიც საქართველოში დარეგისტრირებულ კომპანიას ფლობს ან მართავს",
    "ინდივიდუალური მეწარმე, რეგისტრირებული საქართველოში",
  ],
  documents: ["დირექტორისა და მესაკუთრეების პასპორტები", "ამონაწერი მეწარმეთა რეესტრიდან", "წესდება (თუ აქვს)", "ბენეფიციარი მესაკუთრის ინფორმაცია"],
  steps: [
    { title: "განაცხადი", time: "1 დღე" },
    { title: "დოკუმენტების გადამოწმება", time: "2–3 სამუშაო დღე" },
    { title: "ანგარიშის გახსნა და ინტერნეტბანკი", time: "იმავე დღეს" },
  ],
  href: "#",
};

/* 4 · Expat Package & Credo Rcheuli (CURATED) */
export type Package = {
  id: string;
  name: string;
  tagline: string;
  includes: string[];
  monthly: { standard: number; promo?: number };
  yearly: { standard: number; promo?: number };
  promoNote?: string;
  cta: string;
  href: string;
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: "expat",
    name: "Expat Package",
    tagline: "ყოველდღიური ბანკი საქართველოში",
    includes: ["მიმდინარე ანგარიში GEL · USD · EUR", "სადებეტო ბარათი", "Mycredo ინგლისურად", "ექსპატ სერვისცენტრები", "პირადი ექსპატ ბანკირი"],
    monthly: { standard: 15, promo: 0 },
    yearly: { standard: 150, promo: 120 },
    promoNote: "აქცია: პირველი 3 თვე 0 ₾",
    cta: "მოითხოვე პაკეტი",
    href: "#banker",
    featured: true,
  },
  {
    id: "rcheuli",
    name: "კრედო რჩეული",
    tagline: "პრემიუმ მომსახურება",
    includes: ["ყველაფერი Expat Package-დან", "პრემიუმ ბარათი", "განსაკუთრებული პირობები ანაბრებსა და სესხებზე", "კონსიერჟის მომსახურება", "ლაუნჯი აეროპორტებში"],
    monthly: { standard: 60, promo: 50 },
    yearly: { standard: 600, promo: 500 },
    cta: "გახდი რჩეული",
    href: "/rcheuli",
  },
];

export const TARIFFS_HREF = "#";

/* 5 · Promotions (QUERY: banking offers for expats), four cards in one row.
   `end` is the offer's last day (Tbilisi); the card counts the days left to it.
   TODO: the real end dates from the offers CMS */
export type ExpatOffer = Omit<Offer, "status"> & { end: string };

export const PROMOTIONS: ExpatOffer[] = [
  {
    title: "სპეციალური შეთავაზება ექსპატებისთვის",
    image: `${IMG}/offer-anniversary.png`,
    end: "2026-12-31",
    href: "#packages",
  },
  {
    title: "ავტო სესხი E-Motions-ში მანქანის შესაძენად!",
    image: `${IMG}/offer-auto.png`,
    end: "2026-12-20",
    href: "#loans",
  },
  {
    title: "ვიდეობანკი უცხო ქვეყნის მოქალაქეებისთვის",
    image: `${IMG}/offer-videobank.png`,
    end: "2026-12-31",
    href: "#onboarding",
  },
  {
    title: "პრემიუმ საბანკო მომსახურება",
    image: "/images/rcheuli/premium-banking.png",
    end: "2027-01-15",
    href: "#packages",
  },
];

/* 6 · Products & services (QUERY), one list; `icon` is a ProductIcon kind */
export type ListItem = { title: string; icon: IconKind; text: string; href: string };

// TODO: the all-services page
export const SERVICES_HREF = "#";

export const PRODUCTS: ListItem[] = [
  { title: "ანგარიშები და ბარათები", icon: "card", text: "მრავალვალუტიანი ანგარიში და ბარათი", href: "#" },
  { title: "სესხები", icon: "loan", text: "სამომხმარებლო, ავტო და იპოთეკური", href: "/loans" },
  { title: "ანაბრები", icon: "deposit", text: "ვადიანი და მოთხოვნამდე ანაბრები", href: "#" },
  { title: "ბინოთეკა", icon: "home", text: "ბინის შეძენა საქართველოში", href: "#" },
  { title: "დაზღვევა", icon: "shield", text: "ჯანმრთელობის, ქონების და მოგზაურობის", href: "#" },
  { title: "და-ყა-ვი", icon: "split", text: "განვადება პარტნიორ მაღაზიებში", href: "#" },
];

export const SERVICES: ListItem[] = [
  { title: "საერთაშორისო გადარიცხვები", icon: "transfer", text: "SWIFT, SEPA და ბარათის ნომრით", href: "#transfers" },
  { title: "ფულადი გზავნილები", icon: "remittance", text: "Western Union, MoneyGram და სხვა", href: "#" },
  { title: "ვალუტის გადაცვლა", icon: "exchange", text: "Mycredo-ში და ფილიალში", href: "#transfers" },
  { title: "ვიდეობანკი", icon: "video", text: "მომსახურება ვიდეოზარით", href: "#onboarding" },
  { title: "Mycredo", icon: "phone", text: "ბანკი ტელეფონში, ინგლისურად", href: "#mycredo" },
  { title: "ექსპატ სერვისცენტრები", icon: "pin", text: "თბილისსა და ბათუმში", href: "#locations" },
];

/* 7 / 8 · Loans and deposits with an in-section calculator */
export type LoanProduct = {
  id: string;
  title: string;
  /** One line: what the loan is for */
  text: string;
  tag?: string;
  /** Tint of the round illustration tile */
  tone: "positive" | "primary" | "secondary";
  min: number;
  max: number;
  /** Term range in months */
  termMin: number;
  termMax: number;
  nominal: number;
  effective: number;
  currencies: string[];
  /** "გაიგე მეტი": the loan's own page */
  href: string;
};

export const LOANS: LoanProduct[] = [
  {
    id: "consumer",
    href: "/loans",
    title: "სამომხმარებლო სესხი",
    text: "ნებისმიერი მიზნისთვის — სწრაფი განაცხადი და თანხა პირდაპირ ანგარიშზე.",
    tone: "secondary",
    min: 1000,
    max: 50000,
    termMin: 6,
    termMax: 60,
    nominal: 0.18,
    effective: 0.204,
    currencies: ["GEL", "USD"],
  },
  {
    id: "mortgage",
    href: "/loans",
    title: "იპოთეკური სესხი",
    text: "შეიძინე ბინა საქართველოში — უცხო ქვეყნის მოქალაქეებისთვისაც, გრძელი ვადით.",
    tag: "პოპულარული",
    tone: "primary",
    min: 20000,
    max: 500000,
    termMin: 24,
    termMax: 240,
    nominal: 0.11,
    effective: 0.124,
    currencies: ["GEL", "USD", "EUR"],
  },
  {
    id: "auto",
    href: "/loans",
    title: "ავტო სესხი",
    text: "ახალი ან მეორადი მანქანა, მათ შორის ელექტრომობილი E-Motions-ში.",
    tag: "E-Motions",
    tone: "positive",
    min: 5000,
    max: 100000,
    termMin: 12,
    termMax: 72,
    nominal: 0.15,
    effective: 0.168,
    currencies: ["GEL", "USD"],
  },
];

export type DepositProduct = {
  id: string;
  title: string;
  /** One or two sentences: who the deposit is for */
  text: string;
  /** Checklist lines; **…** is set in bold */
  points: string[];
  /** Tint of the illustration tile */
  tone: "positive" | "primary" | "secondary";
  min: number;
  currencies: string[];
  termMin: number;
  termMax: number;
  rate: number;
  payout: string;
  /** "გაიგე მეტი": the deposit's own page */
  href: string;
};

export const DEPOSITS: DepositProduct[] = [
  {
    id: "term",
    href: "#",
    title: "ვადიანი ანაბარი",
    text: "უკვე დააგროვე თანხა და მისი შენახვა გინდა? გახსენი ვადიანი ანაბარი და მიიღე ფიქსირებული სარგებელი.",
    points: [
      "საწყისი თანხა **300 ₾** ან სხვა ვალუტა",
      "**11%**-მდე სარგებელი წლიურად",
      "მაქსიმუმ **24 თვის** ვადით",
      "სარგებლის მიღება **ყოველთვიურად ან ვადის ბოლოს**",
    ],
    tone: "positive",
    min: 300,
    currencies: ["GEL", "USD", "EUR"],
    termMin: 3,
    termMax: 24,
    rate: 0.11,
    payout: "ყოველთვიურად ან ვადის ბოლოს",
  },
  {
    id: "growth",
    href: "#",
    title: "ზრდადი ანაბარი",
    text: "გინდა თანხის შეგროვება კონკრეტული მიზნისთვის? განაკვეთი ყოველ წელს იზრდება — რაც დიდხანს ინახავ, მით მეტს იღებ.",
    points: [
      "საწყისი თანხა **1 000 ₾** ან სხვა ვალუტა",
      "**12%**-მდე სარგებელი წლიურად",
      "მაქსიმუმ **36 თვის** ვადით",
      "სარგებლის მიღება **ვადის ბოლოს**",
    ],
    tone: "primary",
    min: 1000,
    currencies: ["GEL", "USD"],
    termMin: 12,
    termMax: 36,
    rate: 0.12,
    payout: "ვადის ბოლოს",
  },
  {
    id: "demand",
    href: "#",
    title: "მოთხოვნამდე ანაბარი",
    text: "გინდა დაგროვება შეზღუდვების გარეშე? თანხა ყოველთვის ხელმისაწვდომია — დაამატე ან გაიტანე ნებისმიერ დროს.",
    points: ["საწყისი თანხა **0 ₾**", "**6%** სარგებელი წლიურად", "**უვადო**", "თანხის დამატება და გატანა **ნებისმიერ დროს**"],
    tone: "secondary",
    min: 0,
    currencies: ["GEL", "USD", "EUR", "GBP"],
    termMin: 1,
    termMax: 24,
    rate: 0.06,
    payout: "ყოველთვიურად",
  },
];

/* 9 · Mycredo */
export const MYCREDO = {
  title: "ჩამოტვირთე Mycredo",
  text: "ბალანსი, გადარიცხვები, ვალუტის გადაცვლა და ბარათის მართვა — ერთ აპში, ინგლისურ ენაზეც.",
};

/* 10 · International transfers (comparison) */
export const TRANSFERS = [
  { name: "SWIFT გადარიცხვა", currencies: "USD · EUR · GBP", fee: "0.2%, მინ. 15 ₾", time: "1–3 სამუშაო დღე" },
  { name: "მიმდინარე ანგარიშზე", currencies: "USD · EUR", fee: "10 ₾-დან", time: "1–2 სამუშაო დღე" },
  { name: "ბარათის ნომრით", currencies: "USD · EUR", fee: "1.5%", time: "წუთებში" },
  { name: "ევროპიდან მომენტალური ჩარიცხვა", currencies: "EUR", fee: "უფასო", time: "წამებში" },
];

/* 11 · Service centers: contacts next to the map */
export const CONTACTS = [
  { title: "WhatsApp", detail: "+995 32 2 42 42 42", icon: "/images/emigrants/contact-whatsapp.svg", href: "https://wa.me/995322424242", tone: "positive" },
  { title: "ცხელი ხაზი", detail: "+995 32 2 42 42 42", icon: "/images/emigrants/contact-phone.svg", href: "tel:+995322424242", tone: "secondary" },
] as const;

/* 12 · Personal expat banker */
export const BANKER = {
  title: "პირადი ექსპატ ბანკირი",
  description:
    "ექსპატ ბანკირი გეხმარება ყველა საბანკო საკითხში — ანგარიშის გახსნიდან სესხის განაცხადამდე. მომსახურება ხელმისაწვდომია საქართველოში მცხოვრები უცხო ქვეყნის მოქალაქეებისთვის.",
  topics: ["ანგარიში და ბარათი", "სესხი და ბინოთეკა", "ბიზნეს ანგარიში", "ტარიფები", "საგადასახადო რეზიდენტობა"],
  consultationTopics: ["ანგარიში და ბარათი", "სესხი", "ანაბარი", "Expat Package", "ბიზნეს ანგარიში", "სხვა"],
  countries: ["საქართველო", "გერმანია", "აშშ", "გაერთიანებული სამეფო", "ისრაელი", "თურქეთი", "რუსეთი", "უკრაინა", "სხვა"],
  defaultDial: "+995",
};

/* 11 · Expat service centers, for the list and the map (Credo-website's expats centers, variant A).
   Coordinates from OpenStreetMap; the Saburtalo one resolves only to the street, so its pin is
   approximate — directions search by address, which finds the branch itself. */
export type Center = { id: string; city: "თბილისი" | "ბათუმი"; district: string; address: string; place: string; lat: number; lng: number };

export const CENTERS: Center[] = [
  { id: "aghmashenebeli", city: "თბილისი", district: "ჩუღურეთი", address: "დავით აღმაშენებლის გამზ. 55", place: "55 Davit Aghmashenebeli Ave., Tbilisi", lat: 41.70572, lng: 44.8004 },
  { id: "chavchavadze", city: "თბილისი", district: "ვაკე", address: "ი. ჭავჭავაძის გამზ. 16", place: "16 I. Chavchavadze Ave., Tbilisi", lat: 41.70899, lng: 44.77551 },
  { id: "gamsakhurdia", city: "თბილისი", district: "საბურთალო", address: "კ. გამსახურდიას ქ. 6", place: "6 K. Gamsakhurdia St., Tbilisi", lat: 41.71505, lng: 44.77943 },
  { id: "batumi", city: "ბათუმი", district: "რუსთაველი", address: "შ. ხიმშიაშვილის ქ. 1", place: "1 Sh. Khimshiashvili St., Batumi", lat: 41.64414, lng: 41.6188 },
];

/* Opening hours, Tbilisi time; day 0 is Sunday. The same at every center. */
export const OPENING: Record<number, [string, string]> = {
  1: ["10:00", "17:30"],
  2: ["10:00", "17:30"],
  3: ["10:00", "17:30"],
  4: ["10:00", "17:30"],
  5: ["10:00", "17:30"],
  6: ["10:15", "12:15"],
};

export const directionsUrl = (c: Center) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Credo Bank, ${c.place}, Georgia`)}`;
export const appleMapsUrl = (c: Center) => `https://maps.apple.com/?daddr=${c.lat},${c.lng}&q=${encodeURIComponent("Credo Bank")}`;
