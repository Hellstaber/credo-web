// Level 2 of the "სეგმენტების ჯორნი" wireframe (ემიგრანტები tab): seven category pages built
// from one template. Products, their groups and how each is obtained (OTP / APP / VISIT / CALL)
// come from the wireframe; descriptions and figures are placeholders for the bank to confirm.

import { DEPOSITS, EMIGRANT_URLS, LOANS, type CategorySlug } from "./data";

const IMG = "/images/emigrants";

/** How a product is obtained; the wireframe's OTP / APP / VISIT / CALL tags */
export type Channel = "online" | "app" | "branch" | "call";

export const CHANNELS: Record<Channel, string> = {
  online: "ონლაინ განაცხადით",
  app: "Mycredo-ში",
  branch: "ფილიალში",
  call: "ზარით",
};

export type CategoryProduct = {
  slug: string;
  name: string;
  text: string;
  /** Option of the category's own facet, when it has one (e.g. transfers: domestic / international) */
  group?: string;
  channels: Channel[];
  /** Key facts shown on the card */
  attrs: [string, string][];
};

export type Category = {
  slug: CategorySlug;
  /** Short name: breadcrumb, rail, filters */
  name: string;
  title: string;
  lead: string;
  image: string;
  /** The category's own facet, shown when it splits the products */
  facet?: { key: string; label: string; options: [string, string][] };
  products: CategoryProduct[];
};

const loan = (slug: string) => LOANS.find((l) => l.slug === slug)!;
const deposit = (slug: string) => DEPOSITS.find((d) => d.slug === slug)!;

const loanAttrs = (slug: string): [string, string][] => {
  const l = loan(slug);
  return [
    ["თანხა", l.amount],
    ["ვადა", l.term],
    ["ეფექტური განაკვეთი", l.effective],
  ];
};

const depositAttrs = (slug: string): [string, string][] => {
  const d = deposit(slug);
  return [
    ["განაკვეთი", d.rate],
    ["ვადა", d.term],
    ["ვალუტა", d.currencies],
  ];
};

export const CATEGORIES: Category[] = [
  {
    slug: "loans",
    name: "სესხები",
    title: "სესხები ემიგრანტებისთვის",
    lead: "განაცხადი და დამტკიცება დისტანციურად — საზღვარგარეთ მიღებული შემოსავლის გათვალისწინებით.",
    image: `${IMG}/product-loans.png`,
    products: [
      {
        slug: "credit-builder",
        name: "სესხი საკრედიტო ისტორიისთვის",
        text: "მცირე თანხა მოკლე ვადით — გააუმჯობესე საკრედიტო ისტორია დროული გადახდით.",
        channels: ["online"],
        attrs: loanAttrs("credit-builder"),
      },
      {
        slug: "mortgage",
        name: "იპოთეკური სესხი",
        text: "შეიძინე ბინა საქართველოში — ხელშეკრულება მინდობილობით, ჩამოსვლის გარეშე.",
        channels: ["online", "branch"],
        attrs: loanAttrs("mortgage"),
      },
      {
        slug: "consumer-loan",
        name: "სამომხმარებლო სესხი",
        text: "ნებისმიერი მიზნისთვის; თანხა ჩაირიცხება შენს ანგარიშზე.",
        channels: ["online"],
        attrs: loanAttrs("consumer-loan"),
      },
      {
        slug: "deposit-backed-loan",
        name: "ანაბრით უზრუნველყოფილი სესხი",
        text: "ისესხე შენი ანაბრის უზრუნველყოფით — ანაბარი სარგებელს ისევ გამოიმუშავებს.",
        channels: ["online"],
        attrs: [
          ["თანხა", "ანაბრის 90%-მდე"],
          ["ვადა", "ანაბრის ვადამდე"],
          ["ეფექტური განაკვეთი", "ანაბრის განაკვეთს + 3%"],
        ],
      },
    ],
  },
  {
    slug: "cards",
    name: "ანგარიშები და ბარათები",
    title: "ანგარიშები და ბარათები ემიგრანტებისთვის",
    lead: "გახსენი ანგარიში ვიდეოზარით და შეუკვეთე ბარათი მიწოდებით — საქართველოში ან საზღვარგარეთ.",
    image: `${IMG}/product-cards.png`,
    facet: { key: "type", label: "ბარათის ტიპი", options: [["debit", "სადებეტო ბარათები"]] },
    products: [
      {
        slug: "mastercard-debit-emigrants",
        name: "Mastercard სადებეტო — ემიგრანტებს",
        text: "შეუკვეთე Mycredo-ში; ციფრული ბარათი მაშინვე აქტიურდება.",
        group: "debit",
        channels: ["online"],
        attrs: [
          ["ვალუტა", "GEL · USD · EUR"],
          ["მომსახურება", "2 ₾ / თვე"],
          ["მიწოდება", "საქართველოში და საზღვარგარეთ"],
        ],
      },
    ],
  },
  {
    slug: "deposits",
    name: "ანაბრები",
    title: "ანაბრები ემიგრანტებისთვის",
    lead: "დააგროვე საქართველოში — გახსენი და შეავსე ანაბარი Mycredo-დან, ნებისმიერი ქვეყნიდან.",
    image: `${IMG}/product-deposits.png`,
    products: [
      {
        slug: "term-deposit",
        name: "ვადიანი ანაბარი",
        text: "ფიქსირებული განაკვეთი მთელი ვადით; სარგებელი ყოველთვიურად ან ვადის ბოლოს.",
        channels: ["online", "app"],
        attrs: depositAttrs("term-deposit"),
      },
      {
        slug: "growth-deposit",
        name: "ზრდადი ანაბარი",
        text: "განაკვეთი იზრდება ყოველ წელს, რაც უფრო დიდხანს ინახავ.",
        channels: ["online", "app"],
        attrs: depositAttrs("growth-deposit"),
      },
      {
        slug: "demand-deposit",
        name: "მოთხოვნამდე ანაბარი",
        text: "თანხა ნებისმიერ დროს ხელმისაწვდომია — სარგებელი ყოველთვიურად.",
        channels: ["app"],
        attrs: depositAttrs("demand-deposit"),
      },
      {
        slug: "e-piggy",
        name: "ელექტრონული ყულაბა",
        text: "ყოველი ბარათით გადახდიდან ხურდა ავტომატურად გადადის დანაზოგში.",
        channels: ["app"],
        attrs: [
          ["განაკვეთი", "5%-მდე წლიური"],
          ["ვადა", "უვადო"],
          ["ვალუტა", "GEL"],
        ],
      },
    ],
  },
  {
    slug: "transfers",
    name: "გადარიცხვები",
    title: "გადარიცხვები",
    lead: "გადარიცხე თანხა საქართველოში და საზღვარგარეთ — Mycredo-დან ან ფილიალში.",
    image: `${IMG}/product-transfers.png`,
    facet: {
      key: "dir",
      label: "მიმართულება",
      options: [
        ["dom", "საქართველოში"],
        ["intl", "საერთაშორისო"],
      ],
    },
    products: [
      {
        slug: "instant-interbank",
        name: "სხვა ბანკში მომენტალური 24/7",
        text: "თანხა სხვა ქართულ ბანკში წამებში ჩაირიცხება, დღე-ღამის ნებისმიერ დროს.",
        group: "dom",
        channels: ["app"],
        attrs: [
          ["ჩარიცხვა", "წამებში, 24/7"],
          ["ვალუტა", "GEL"],
        ],
      },
      {
        slug: "international-account",
        name: "საერთაშორისო — მიმდინარე ანგარიშზე",
        text: "გადარიცხე უცხოურ ბანკში არსებულ ანგარიშზე IBAN-ით.",
        group: "intl",
        channels: ["app", "branch"],
        attrs: [
          ["ჩარიცხვა", "1–3 სამუშაო დღე"],
          ["ვალუტა", "USD · EUR · GBP"],
        ],
      },
      {
        slug: "swift",
        name: "SWIFT გადარიცხვა და ჩარიცხვა",
        text: "გაგზავნე ან მიიღე თანხა მსოფლიოს ნებისმიერი ბანკიდან SWIFT-ით.",
        group: "intl",
        channels: ["branch"],
        attrs: [
          ["ჩარიცხვა", "1–3 სამუშაო დღე"],
          ["ვალუტა", "USD · EUR · GBP"],
        ],
      },
      {
        slug: "international-card",
        name: "საერთაშორისო ბარათის ნომრით",
        text: "გადარიცხე უცხოურ Visa ან Mastercard ბარათზე მხოლოდ ბარათის ნომრით.",
        group: "intl",
        channels: ["app"],
        attrs: [
          ["ჩარიცხვა", "წუთებში"],
          ["ბარათი", "Visa · Mastercard"],
        ],
      },
      {
        slug: "sepa-instant",
        name: "ევროპიდან მომენტალური ჩარიცხვა",
        text: "მიიღე ევრო ევროპული ბანკიდან SEPA Instant-ით, წამებში.",
        group: "intl",
        channels: ["app"],
        attrs: [
          ["ჩარიცხვა", "წამებში"],
          ["ვალუტა", "EUR"],
        ],
      },
    ],
  },
  {
    slug: "payments",
    name: "გადახდები",
    title: "გადახდები",
    lead: "გადაიხადე ტელეფონით ან მიიღე გადახდები QR-ით — მარტივად და უსაფრთხოდ.",
    image: `${IMG}/product-keepz.png`,
    products: [
      {
        slug: "keepz-terminal",
        name: "Keepz QR ტერმინალი",
        text: "მიიღე გადახდები QR კოდით — ტერმინალის გარეშე, მხოლოდ ტელეფონით.",
        channels: ["call"],
        attrs: [["საკომისიო", "ტარიფის მიხედვით"]],
      },
      {
        slug: "apple-pay",
        name: "Apple Pay",
        text: "დაამატე კრედოს ბარათი Wallet-ში და გადაიხადე iPhone-ით ან Apple Watch-ით.",
        channels: ["app"],
        attrs: [["მოწყობილობა", "iPhone · Apple Watch"]],
      },
      {
        slug: "google-pay",
        name: "Google Pay",
        text: "გადაიხადე Android ტელეფონით, ბარათის ამოღების გარეშე.",
        channels: ["app"],
        attrs: [["მოწყობილობა", "Android"]],
      },
    ],
  },
  {
    slug: "remittances",
    name: "ფულადი გზავნილები",
    title: "ფულადი გზავნილები",
    lead: "მიიღე გზავნილი ანგარიშზე, ფილიალში ან პირდაპირ Mycredo-ში.",
    image: `${IMG}/product-remittances.png`,
    products: [
      {
        slug: "money-transfers",
        name: "საერთაშორისო ფულადი გზავნილები",
        text: "Western Union, MoneyGram, Intel Express და სხვა სისტემები — ერთ ადგილას.",
        channels: ["branch", "app"],
        attrs: [
          ["ვალუტა", "USD · EUR"],
          ["მიღება", "ფილიალში ან ანგარიშზე"],
        ],
      },
      {
        slug: "ria-transfers",
        name: "სავალუტო ჩარიცხვები Ria-ს სისტემით",
        text: "Ria-ს გზავნილი ჩაირიცხება ანგარიშზე ან გაიცემა ფილიალში.",
        channels: ["branch"],
        attrs: [
          ["ვალუტა", "USD · EUR · GEL"],
          ["მიღება", "ფილიალში ან ანგარიშზე"],
        ],
      },
    ],
  },
  {
    slug: "mycredo",
    name: "Mycredo",
    title: "Mycredo ემიგრანტებისთვის",
    lead: "ბანკი ტელეფონში: ბალანსი, გადარიცხვები, გზავნილები და დაგროვება — ნებისმიერი ქვეყნიდან.",
    image: `${IMG}/product-services.png`,
    products: [
      {
        slug: "finance-journal",
        name: "ფინანსების ჟურნალი",
        text: "ნახე, რაზე ხარჯავ — ხარჯები ავტომატურად დალაგდება კატეგორიებად.",
        channels: ["app"],
        attrs: [["ფასი", "უფასო"]],
      },
      {
        slug: "agrove",
        name: "აგროვე",
        text: "დაისახე მიზანი და დააგროვე ავტომატური შევსებით.",
        channels: ["app"],
        attrs: [["ფასი", "უფასო"]],
      },
    ],
  },
];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const productUrl = EMIGRANT_URLS.product;
