// The seven personal deposits, in the bank's order; the first three stand on /deposits, all of them on /deposits/all.
// Conditions and rates are the ones published on credobank.ge on 23.12.2026 (GEL, nominal, opened from Mycredo;
// the rate tables there are pictures). They change: check them against the product pages before release.

import type { CalculatorProduct } from "@/components/Calculator/Calculator";
import type { ProductColumnItem } from "@/components/Expats/ProductColumn";

const SITE = "https://credobank.ge";
export const MYCREDO_HREF = "https://onelink.to/mycredo";
export const ALL_DEPOSITS_HREF = "/deposits/all";

export type Deposit = ProductColumnItem & {
  /** Its entry in the calculator; the money box has no rate of its own */
  calc?: Omit<CalculatorProduct, "id" | "label" | "href">;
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
    calc: { rate: 0.106, min: 100, max: Infinity, rateByTerm: { 3: 0.0935, 6: 0.097, 9: 0.0975, 12: 0.1005, 18: 0.102, 24: 0.106 } },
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
    calc: { rate: 0.1055, min: 10, max: Infinity, rateByTerm: { 3: 0.093, 6: 0.0965, 9: 0.097, 12: 0.1, 18: 0.1015, 24: 0.1055 } },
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
    // Interest is added every month, so it compounds
    calc: { rate: 0.075, min: 10, max: Infinity, terms: [3, 6, 12, 24] },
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
    calc: { rate: 0.1115, min: 50, max: Infinity, rateByTerm: { 24: 0.1115, 36: 0.1115, 60: 0.1115, 120: 0.1115 } },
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
    calc: { rate: 0.1105, min: 1000, max: Infinity, rateByTerm: { 12: 0.1025, 24: 0.1105 } },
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
    calc: { rate: 0.0975, min: 1000, max: Infinity, rateByTerm: { 12: 0.0975 } },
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

export const CALCULATOR_PRODUCTS: CalculatorProduct[] = DEPOSITS.flatMap(({ id, title, href, calc }) =>
  calc ? [{ id, label: title, href, ...calc }] : [],
);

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
