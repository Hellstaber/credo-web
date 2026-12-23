// The seven personal deposits, in the bank's order; on /deposits the first three stand in columns, the rest in rows
// with a picture (lib/create-dot-art.mjs, by id); /deposits/all has all of them in columns.
// Conditions and rates are the ones published on credobank.ge on 23.12.2026 (GEL, nominal, opened from Mycredo;
// the rate tables there are pictures). They change: check them against the product pages before release.

import type { ProductColumnItem } from "@/components/Expats/ProductColumn";

const SITE = "https://credobank.ge";
export const MYCREDO_HREF = "https://onelink.to/mycredo";
export const ALL_DEPOSITS_HREF = "/deposits/all";

export type Deposit = ProductColumnItem & {
  /** For the calculator; the money box has no rate of its own */
  calc?: {
    min: number;
    /** Annual rate by term in months */
    rates: Record<number, number>;
    /** Interest is added every month; the others pay it once, at the end of the term */
    monthly?: boolean;
  };
};

export const DEPOSITS: Deposit[] = [
  {
    id: "term",
    href: `${SITE}/products/term-deposit-pro`,
    title: "ვადიანი ანაბარი",
    text: "შეინახე თანხა ფიქსირებული სარგებლით.",
    points: [
      "საწყისი თანხა **100 ₾** ან სხვა ვალუტა",
      "**10.6%**-მდე სარგებელი წლიურად",
      "ვადა **3-დან 24 თვემდე**",
      "სარგებელი **ყოველთვიურად ან ვადის ბოლოს**",
    ],
    tone: "positive",
    calc: { min: 100, rates: { 3: 0.0935, 6: 0.097, 12: 0.1005, 18: 0.102, 24: 0.106 } },
  },
  {
    id: "growth",
    href: `${SITE}/products/growing-deposit`,
    title: "ზრდადი ანაბარი",
    text: "დააგროვე ნაბიჯ-ნაბიჯ, სავალდებულო შენატანის გარეშე.",
    points: [
      "საწყისი თანხა **10 ₾** ან სხვა ვალუტა",
      "**10.55%**-მდე სარგებელი წლიურად",
      "ვადა **3-დან 24 თვემდე**",
      "სარგებელი **ვადის ბოლოს**",
    ],
    tone: "primary",
    calc: { min: 10, rates: { 3: 0.093, 6: 0.0965, 12: 0.1, 18: 0.1015, 24: 0.1055 } },
  },
  {
    id: "demand",
    href: `${SITE}/products/saving-deposit`,
    title: "მოთხოვნამდე ანაბარი",
    text: "დააგროვე შეზღუდვების გარეშე.",
    points: [
      "საწყისი თანხა **10 ₾** ან სხვა ვალუტა",
      "**7.5%**-მდე სარგებელი წლიურად",
      "**უვადო**",
      "თანხის დამატება და გატანა **ნებისმიერ დროს**",
    ],
    tone: "secondary",
    calc: { min: 10, rates: { 3: 0.075, 6: 0.075, 12: 0.075, 24: 0.075 }, monthly: true },
  },
  {
    id: "child",
    href: `${SITE}/products/kids-deposit`,
    title: "საბავშვო ანაბარი",
    text: "დაუგროვე შვილს მომავლისთვის.",
    points: [
      "საწყისი თანხა **50 ₾** ან სხვა ვალუტა",
      "**11.15%** სარგებელი წლიურად",
      "ვადა **2 წლიდან სრულწლოვანებამდე**",
      "სრული სარგებელი **ყოველ შესრულებულ წელზე**",
    ],
    tone: "primary",
    calc: { min: 50, rates: { 24: 0.1115, 36: 0.1115, 60: 0.1115, 120: 0.1115 } },
  },
  {
    id: "certificate",
    href: `${SITE}/products/certificate-of-deposit`,
    title: "სადეპოზიტო სერტიფიკატი",
    text: "დააბანდე თანხა გარანტირებული ვადით.",
    points: [
      "საწყისი თანხა **1 000 ₾** ან სხვა ვალუტა",
      "**11.05%**-მდე სარგებელი წლიურად",
      "ვადა **1-დან 2 წლამდე**",
      "სხვა პირზე გასხვისება **ნებისმიერ დროს**",
    ],
    tone: "secondary",
    calc: { min: 1000, rates: { 12: 0.1025, 24: 0.1105 } },
  },
  {
    id: "green",
    href: `${SITE}/products/green-deposit-certificate`,
    title: "სერტიფიკატი „მწვანე ანაბარი“",
    text: "შეინახე დანაზოგი და დაეხმარე გარემოს.",
    points: [
      "საწყისი თანხა **1 000 ₾**",
      "**9.75%** სარგებელი წლიურად",
      "ვადა **1 წელი**",
      "სარგებლის ნაწილი **გარემოსდაცვით პროექტებს** ხმარდება",
    ],
    tone: "positive",
    calc: { min: 1000, rates: { 12: 0.0975 } },
  },
  {
    id: "piggy",
    href: `${SITE}/services/electronic-money-box`,
    title: "ელექტრონული ყულაბა",
    text: "დააგროვე ავტომატურად, ყოველდღიური ოპერაციებით.",
    points: [
      "გადასადებ თანხას **თავად ირჩევ**",
      "გროვდება **გადახდისა და გადარიცხვისას**",
      "შეჩერება და განახლება **ნებისმიერ დროს**",
      "გახსნა **Mycredo-დან**",
    ],
    tone: "primary",
  },
];

/* From the questions on the bank's own deposit pages, shortened */
export const FAQ = [
  {
    question: "რით განსხვავდება ვადიანი და მოთხოვნამდე ანაბარი?",
    answer:
      "მოთხოვნამდე ანაბრიდან თანხა ნებისმიერ დროს შეგიძლია გაიტანო, თუმცა სარგებელი შედარებით დაბალია. ვადიან ანაბარზე თანხას წინასწარ განსაზღვრული ვადით ათავსებ და უფრო მაღალ სარგებელს იღებ.",
  },
  {
    question: "შემიძლია გახსნილ ვადიან ანაბარზე თანხის დამატება?",
    answer: "ვადიან ანაბარზე თანხის დამატება არ შეიძლება. თუ დანაზოგის რეგულარულად შევსება გინდა, აირჩიე დაგროვებითი ანაბარი.",
  },
  {
    question: "რა ხდება ანაბრის ვადის გასვლის შემდეგ?",
    answer: "თუ ანაბარს არ დახურავ, ის ავტომატურად განახლდება იმავე ვადით, განახლების დღეს ბანკში მოქმედი პირობებით.",
  },
  {
    question: "რა მოხდება, თუ ვადიან ანაბარს ვადაზე ადრე დავხურავ?",
    answer: "ლარში გახსნილ ანაბარზე მიიღებ შესრულებული თვეების შესაბამის განაკვეთს, 1%-ის გამოკლებით.",
  },
  {
    question: "როგორ გავხსნა ანაბარი?",
    answer: "Mycredo-ს ინტერნეტ და მობაილბანკში, კრედო ბანკის ნებისმიერ სერვისცენტრში, ვიდეობანკით ან სატელეფონო ცენტრის დახმარებით: *4242.",
  },
];
