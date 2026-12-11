// Level 3 of the "სეგმენტების ჯორნი" wireframe (ემიგრანტები tab): one page per product.
// The wireframe defines the blocks for loan products only; the other categories are marked "?"
// there, so they use the same blocks for now (PROVISIONAL below) until their structure is agreed.
// Copy and figures are placeholders for the bank to confirm.

import { CATEGORIES, type Category, type CategoryProduct } from "./categories";
import type { CategorySlug } from "./data";

const IMG = "/images/emigrants";

export type Zig = { title: string; text: string; image: string };
export type FaqItem = { question: string; answer: string };

type Content = {
  zigzag: Zig[];
  benefits: string[];
  steps: string[];
  faq: FaqItem[];
  /** Mycredo block: "დაიმტკიცე სესხი Mycredo-ში" for loans */
  mycredo: { title: string; text: string };
  /** Main call to action, as written on the button */
  cta: string;
  /** Extra rows for the conditions tab, after the card's key facts */
  conditions?: [string, string][];
};

/** Categories whose product-page structure the wireframe leaves open */
export const PROVISIONAL: CategorySlug[] = ["cards", "deposits", "transfers", "payments", "remittances", "mycredo"];

const CATEGORY_CONTENT: Record<CategorySlug, Content> = {
  loans: {
    zigzag: [
      {
        title: "განაცხადი საზღვარგარეთიდან",
        text: "შეავსე განაცხადი ონლაინ ან ბანკირთან ვიდეოზარით — საქართველოში ჩამოსვლა არ გჭირდება.",
        image: `${IMG}/offer-mortgage.png`,
      },
      {
        title: "უცხოური შემოსავალი ითვლება",
        text: "დაადასტურე შემოსავალი დამსაქმებლის ცნობით ან ანგარიშის ამონაწერით — ბანკი მას გადაწყვეტილებისას გაითვალისწინებს.",
        image: "/images/loans/consumer-loan.png",
      },
      {
        title: "ხელშეკრულება დისტანციურად",
        text: "ხელს მოაწერ ელექტრონულად ან მინდობილობით, თანხა კი ანგარიშზე ჩაირიცხება.",
        image: `${IMG}/hero.png`,
      },
    ],
    benefits: ["დისტანციური განაცხადი", "უცხოური შემოსავლის გათვალისწინება", "ელექტრონული ხელმოწერა", "წინსწრებით დაფარვა"],
    steps: ["შეავსე განაცხადი ონლაინ ან Mycredo-ში", "დაადასტურე ვინაობა ვიდეოზარით", "მიიღე გადაწყვეტილება და მოაწერე ხელი დისტანციურად"],
    faq: [
      {
        question: "რა შემოსავალი ითვლება?",
        answer: "საზღვარგარეთ მიღებული ხელფასი ან სხვა რეგულარული შემოსავალი, რომელსაც დოკუმენტით დაადასტურებ.",
      },
      { question: "რამდენ ხანში მივიღებ პასუხს?", answer: "წინასწარ გადაწყვეტილებას, ჩვეულებრივ, 1–2 სამუშაო დღეში მიიღებ." },
      { question: "შემიძლია ვადაზე ადრე დაფარვა?", answer: "დიახ, სესხის დაფარვა წინსწრებითაც შეიძლება, ხელშეკრულების პირობების მიხედვით." },
    ],
    mycredo: { title: "დაიმტკიცე სესხი Mycredo-ში", text: "შეავსე განაცხადი აპში, ადევნე თვალი სტატუსს და მართე გრაფიკი — ნებისმიერი ქვეყნიდან." },
    cta: "შეავსე განაცხადი",
  },
  cards: {
    zigzag: [
      {
        title: "შეუკვეთე დისტანციურად",
        text: "ბარათს Mycredo-ში შეუკვეთავ და მიიღებ საქართველოში ან საზღვარგარეთ — მიწოდების პირობების მიხედვით.",
        image: `${IMG}/product-cards.png`,
      },
      {
        title: "ციფრული ბარათი მაშინვე",
        text: "ციფრული ბარათი შეკვეთისთანავე აქტიურდება Mycredo-ში — გადაიხადე ონლაინ ან ტელეფონით.",
        image: `${IMG}/mobile-phone.png`,
      },
    ],
    benefits: ["მიწოდება საზღვარგარეთ", "ციფრული ბარათი მყისიერად", "სამი ვალუტა ერთ ბარათზე", "ლიმიტების მართვა აპიდან"],
    steps: ["გახსენი ანგარიში ვიდეოზარით", "შეუკვეთე ბარათი Mycredo-ში", "მიიღე ფიზიკური ბარათი მითითებულ მისამართზე"],
    faq: [
      { question: "რა ღირს მიწოდება საზღვარგარეთ?", answer: "ღირებულება ქვეყანაზეა დამოკიდებული; ზუსტ ფასს შეკვეთისას ნახავ." },
      { question: "როდის შემიძლია ბარათით სარგებლობა?", answer: "ციფრული ბარათით — შეკვეთისთანავე; ფიზიკურით — მიღებისა და გააქტიურების შემდეგ." },
    ],
    mycredo: { title: "შეუკვეთე ბარათი Mycredo-ში", text: "შეკვეთა, გააქტიურება, PIN და ლიმიტები — ყველაფერი აპში." },
    cta: "შეუკვეთე ბარათი",
  },
  deposits: {
    zigzag: [
      {
        title: "დააგროვე საქართველოში",
        text: "გახსენი ანაბარი აპიდან და შეავსე გადარიცხვით ან გზავნილით — ნებისმიერი ქვეყნიდან.",
        image: `${IMG}/offer-deposit.png`,
      },
      {
        title: "სარგებელი შენი წესით",
        text: "აირჩიე, როდის მიიღო სარგებელი — ყოველთვიურად თუ ვადის ბოლოს.",
        image: `${IMG}/product-deposits.png`,
      },
    ],
    benefits: ["გახსნა აპიდან", "შევსება საზღვარგარეთიდან", "სარგებლის მიღების არჩევანი", "დაზღვეულია დეპოზიტების დაზღვევით"],
    steps: ["აირჩიე ანაბარი და ვადა", "გახსენი Mycredo-ში ან ბანკირთან", "შეავსე ანაბარი გადარიცხვით"],
    faq: [
      { question: "შემიძლია ანაბრის ვადაზე ადრე დახურვა?", answer: "დიახ, თუმცა ასეთ შემთხვევაში სარგებელი შეიძლება ხელახლა დაითვალოს." },
      { question: "რა ვალუტით შემიძლია გახსნა?", answer: "ხელმისაწვდომი ვალუტები ანაბრის ტიპზეა დამოკიდებული — იხილე პირობები." },
    ],
    mycredo: { title: "გახსენი ანაბარი Mycredo-ში", text: "გახსნა, შევსება და სარგებლის კონტროლი — აპში, რამდენიმე წუთში." },
    cta: "გახსენი ანაბარი",
  },
  transfers: {
    zigzag: [
      {
        title: "გადარიცხე აპიდან",
        text: "შეიყვანე მიმღების მონაცემები Mycredo-ში და დაადასტურე — ფილიალში მისვლა არ გჭირდება.",
        image: `${IMG}/product-transfers.png`,
      },
      {
        title: "იცოდე საკომისიო წინასწარ",
        text: "საკომისიოს და ჩარიცხვის სავარაუდო დროს გადარიცხვამდე ნახავ.",
        image: `${IMG}/mobile-phone.png`,
      },
    ],
    benefits: ["გადარიცხვა 24/7", "საკომისიო წინასწარ", "შაბლონები ხშირი მიმღებებისთვის", "სტატუსის თვალყურის დევნება"],
    steps: ["გახსენი Mycredo", "აირჩიე გადარიცხვის ტიპი და მიმღები", "დაადასტურე კოდით"],
    faq: [
      { question: "რამდენ ხანში ჩაირიცხება?", answer: "დრო გადარიცხვის ტიპზეა დამოკიდებული — იხილე პირობები." },
      { question: "რა ლიმიტები მოქმედებს?", answer: "დღიურ და თვიურ ლიმიტებს Mycredo-ში ნახავ და შეცვლი." },
    ],
    mycredo: { title: "გადარიცხე Mycredo-დან", text: "საქართველოში და საზღვარგარეთ — რამდენიმე შეხებით." },
    cta: "გადარიცხე",
  },
  payments: {
    zigzag: [
      {
        title: "გადაიხადე ტელეფონით",
        text: "დაამატე კრედოს ბარათი და გადაიხადე უკონტაქტოდ — ბარათის ამოღების გარეშე.",
        image: `${IMG}/product-keepz.png`,
      },
      {
        title: "უსაფრთხოდ",
        text: "ბარათის ნომერი გამყიდველს არ გადაეცემა; თითოეული გადახდა დაცულია.",
        image: `${IMG}/mobile-phone.png`,
      },
    ],
    benefits: ["უკონტაქტო გადახდა", "ბარათის მონაცემები დაცულია", "ჩართვა რამდენიმე წუთში", "მუშაობს საზღვარგარეთაც"],
    steps: ["გახსენი Mycredo", "აირჩიე ბარათი და „დამატება“", "დაადასტურე და გადაიხადე"],
    faq: [{ question: "საკომისიო არის?", answer: "გადახდებზე დამატებითი საკომისიო არ არის; მოქმედებს ბარათის ტარიფი." }],
    mycredo: { title: "ჩართე Mycredo-დან", text: "ბარათის დამატება და მართვა — აპში." },
    cta: "ჩართე",
  },
  remittances: {
    zigzag: [
      {
        title: "მიიღე, როგორც გირჩევნია",
        text: "გზავნილი ჩაირიცხება ანგარიშზე, გაიცემა ფილიალში ან მიიღებ Mycredo-ში.",
        image: `${IMG}/product-remittances.png`,
      },
      {
        title: "ფართო გეოგრაფია",
        text: "გამოაგზავნე ათობით ქვეყნიდან — ხელმისაწვდომ სისტემებს ლენდინგზე, ქვეყნის მიხედვით ნახავ.",
        image: `${IMG}/hero.png`,
      },
    ],
    benefits: ["მიღება აპში", "ანგარიშზე ჩარიცხვა", "რამდენიმე სისტემა ერთად", "ვალუტის გადაცვლა მიღებისას"],
    steps: ["გამომგზავნი აგზავნის თანხას", "მიიღებ გზავნილის კოდს", "მიიღე თანხა ანგარიშზე, ფილიალში ან აპში"],
    faq: [{ question: "რა მჭირდება გზავნილის მისაღებად?", answer: "პირადობის დოკუმენტი და გზავნილის კოდი; აპში — მხოლოდ კოდი." }],
    mycredo: { title: "მიიღე გზავნილი Mycredo-ში", text: "შეიყვანე კოდი და თანხა მაშინვე ჩაირიცხება ანგარიშზე." },
    cta: "მიიღე გზავნილი",
  },
  mycredo: {
    zigzag: [
      {
        title: "ბანკი ტელეფონში",
        text: "ბალანსი, გადარიცხვები, გზავნილები და დაგროვება — ერთ აპში.",
        image: `${IMG}/mobile-phone.png`,
      },
      {
        title: "ნებისმიერი ქვეყნიდან",
        text: "Mycredo მუშაობს ყველგან, სადაც ინტერნეტია.",
        image: `${IMG}/product-services.png`,
      },
    ],
    benefits: ["უფასო", "ხელმისაწვდომია 24/7", "ბიომეტრიული შესვლა", "ქართულ და ინგლისურ ენებზე"],
    steps: ["ჩამოტვირთე Mycredo", "შედი ან დარეგისტრირდი", "ჩართე ფუნქცია მენიუდან"],
    faq: [{ question: "Mycredo უფასოა?", answer: "აპის ჩამოტვირთვა და გამოყენება უფასოა." }],
    mycredo: { title: "ჩამოტვირთე Mycredo", text: "ხელმისაწვდომია App Store-სა და Google Play-ზე." },
    cta: "ჩამოტვირთე",
  },
};

/** Product-specific changes on top of the category content */
const OVERRIDES: Record<string, Partial<Content>> = {
  mortgage: {
    benefits: ["ბინის შეძენა დისტანციურად", "240 თვემდე ვადა", "უცხოური შემოსავლის გათვალისწინება", "წინსწრებით დაფარვა"],
    conditions: [
      ["თანამონაწილეობა", "ბინის ღირებულების 20%-დან"],
      ["უზრუნველყოფა", "შესაძენი ან არსებული უძრავი ქონება"],
    ],
  },
  "credit-builder": {
    zigzag: [
      {
        title: "საკრედიტო ისტორია ნულიდან",
        text: "მცირე თანხა მოკლე ვადით — ყოველი დროული შენატანი ისტორიას აუმჯობესებს.",
        image: `${IMG}/offer-other.png`,
      },
      {
        title: "შემდეგი ნაბიჯი უფრო ადვილია",
        text: "გაუმჯობესებული ისტორია უკეთეს პირობებს გიხსნის სხვა სესხებზე.",
        image: "/images/loans/consumer-loan.png",
      },
    ],
  },
  "deposit-backed-loan": {
    conditions: [["უზრუნველყოფა", "კრედო ბანკის ანაბარი"]],
  },
  "demand-deposit": { cta: "გახსენი Mycredo-ში" },
  "e-piggy": { cta: "ჩართე Mycredo-ში" },
};

/** Calculator product per page, where the landing's calculator has one */
const CALCULATOR: Record<string, { mode: "loan" | "deposit"; id: string }> = {
  mortgage: { mode: "loan", id: "mortgage" },
  "consumer-loan": { mode: "loan", id: "consumer" },
  "credit-builder": { mode: "loan", id: "credit-builder" },
  "term-deposit": { mode: "deposit", id: "term" },
  "growth-deposit": { mode: "deposit", id: "growth" },
  "demand-deposit": { mode: "deposit", id: "demand" },
};

export type ProductPage = {
  product: CategoryProduct;
  category: Category;
  content: Content;
  calculator?: { mode: "loan" | "deposit"; id: string };
  /** Applied for in a form (online, branch or call); app-only products send people to Mycredo */
  hasForm: boolean;
  provisional: boolean;
};

export const PRODUCT_SLUGS = CATEGORIES.flatMap((category) => category.products.map((product) => product.slug));

export function getProductPage(slug: string): ProductPage | undefined {
  for (const category of CATEGORIES) {
    const product = category.products.find((p) => p.slug === slug);
    if (!product) continue;
    return {
      product,
      category,
      content: { ...CATEGORY_CONTENT[category.slug], ...OVERRIDES[slug] },
      calculator: CALCULATOR[slug],
      hasForm: product.channels.some((channel) => channel !== "app"),
      provisional: PROVISIONAL.includes(category.slug),
    };
  }
  return undefined;
}
