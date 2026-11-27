import type { ReactNode } from "react";
import Image from "next/image";
import Button from "@/components/Button/Button";
import styles from "./Emigrants.module.css";

const IMG = "/images/emigrants";

const HERO_FEATURES = [
  "გააქტიურო და მიიღო ფულადი",
  "განახორციელო ადგილობრივი და საერთაშორისო",
  "გაანაღდო საკუთარ სახელზე გაგზავნილი თანხა პირად ანგარიშზე",
];

type Offer = { title: string; text: string; image: string };
type Product = { title: string; text: string; image: string; href: string; initial?: string };

const OFFERS: Offer[] = [
  {
    title: "ანაბარზე შეთავაზება ემიგრანტებისთვის",
    text: "განათავსე თანხა კრედო ბანკის ანგარიშზე, გახსენი მინ. 3 000 ლარის ანაბარი და მიიღე სტანდარტულზე მაღალი სარგებელი.",
    image: `${IMG}/offer-deposit.png`,
  },
  {
    title: "იპოთეკური სესხი ემიგრანტებისთვის",
    text: "თუ ემიგრაციაში ყოფნისას ხშირად ფიქრობ საქართველოში ბინის შეძენაზე, ახლა საუკეთესო დროა ამისთვის.",
    image: `${IMG}/offer-mortgage.png`,
  },
  {
    title: "შეთავაზება ემიგრანტებისთვის",
    text: "ადრე მიღებული ფინანსური გადაწყვეტილებები ხელს გიშლის ახალი ნაბიჯის გადადგმაში?",
    image: `${IMG}/offer-other.png`,
  },
];

const product = (title: string, text: string, image: string, href = "#"): Product => ({
  title,
  text,
  image: `${IMG}/${image}.png`,
  href,
  // Large faded first letter behind each card's top-right corner
  initial: title[0] === "K" ? "ქ" : title[0],
});

const PRODUCTS: Product[] = [
  product("Keepz-ის QR ტერმინალი", "მიიღე შენზე მორგებული პირობებით საჭირო თანხა", "product-keepz"),
  product("სესხები", "ისარგებლე მაღალი კლასის სერვისებითა და ინდივიდუალური საკრედიტო ლიმიტებით", "product-loans", "/loans"),
  product("ბარათები", "გახსენი მაღალსარგებლიანი ანაბარი და დააგროვე უსაფრთხოდ", "product-cards"),
  product("ანაბრები", "მიიღე შენზე მორგებული პირობებით საჭირო თანხა", "product-deposits"),
  product("გზავნილები", "ისარგებლე მაღალი კლასის სერვისებითა და ინდივიდუალური საკრედიტო ლიმიტებით", "product-remittances"),
  product("სერვისები", "გახსენი მაღალსარგებლიანი ანაბარი და დააგროვე უსაფრთხოდ", "product-services"),
  product("ბინოთეკა", "მიიღე შენზე მორგებული პირობებით საჭირო თანხა", "product-binoteka"),
  product("გადარიცხვები", "ისარგებლე მაღალი კლასის სერვისებითა და ინდივიდუალური საკრედიტო ლიმიტებით", "product-transfers"),
];

export function EmigrantsHero() {
  return (
    <section className={styles.heroWrap} aria-labelledby="emigrants-title">
      <div className={styles.hero}>
        <img className={styles.heroLetters} src={`${IMG}/hero-letters.svg`} alt="" />
        <div className={styles.heroFade} />
        <div className={styles.heroRow}>
          <div className={styles.heroContent}>
            <h1 id="emigrants-title" className={styles.heroTitle}>
              კრედო ემიგრანტებისთვის
            </h1>
            <p className={styles.heroLead}>
              ისარგებლე შენს საჭიროებებზე მორგებული საბანკო მომსახურებით უმარტივესად გახდი კრედო ბანკის მომხმარებელი დისტანციურად ვიდეობანკინგის საშუალებით.
            </p>
            <ul className={styles.heroFeatures}>
              {HERO_FEATURES.map((feature) => (
                <li key={feature}>
                  <img src="/icons/check.svg" width={20} height={20} alt="" />
                  {feature}
                </li>
              ))}
              <li>
                <img src="/icons/check.svg" width={20} height={20} alt="" />
                <span>
                  გახსნა მაღალსარგებლიანი <strong>ანაბარი</strong> - დააგროვო თანხა საიმედოდ
                </span>
              </li>
            </ul>
            <Button href="#" size="medium">
              ᲕᲘᲓᲔᲝᲑᲐᲜᲙᲘᲜᲒᲘ
              <span className={styles.buttonIcon}>
                <img src="/icons/arrow-up-right-white.svg" width={11.538} height={11.538} alt="" />
              </span>
            </Button>
          </div>
          <div className={styles.heroMedia}>
            <Image src={`${IMG}/hero.png`} alt="" fill sizes="430px" className={styles.cover} priority />
          </div>
        </div>
      </div>
    </section>
  );
}

function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <a className={styles.more} href={href}>
      {label}
      <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
    </a>
  );
}

export function SegmentOffers({ offers }: { offers: Offer[] }) {
  return (
    <section className={styles.offers} aria-labelledby="emigrant-offers-title">
      <div className={styles.offersHead}>
        <h2 id="emigrant-offers-title" className={styles.sectionTitle}>
          შეთავაზებები
        </h2>
        <a className={`${styles.more} ${styles.moreNegative}`} href="#">
          სრულად
          <img src="/icons/arrow-right-negative.svg" width={20} height={20} alt="" />
        </a>
      </div>
      <div className={styles.offersBody}>
        <div className={styles.offersRow}>
          {offers.map((offer) => (
            <article key={offer.title} className={styles.offerCard}>
              <div className={styles.offerMedia}>
                <Image src={offer.image} alt="" fill sizes="(max-width: 768px) 100vw, 387px" className={styles.cover} />
              </div>
              <div className={styles.offerBody}>
                <div className={styles.copy}>
                  <h3 className={styles.cardTitle}>{offer.title}</h3>
                  <p className={styles.cardText}>{offer.text}</p>
                </div>
                <MoreLink href="#" label="სრულად" />
              </div>
            </article>
          ))}
        </div>
        <Button href="#" size="medium">
          ᲧᲕᲔᲚᲐ ᲨᲔᲗᲐᲕᲐᲖᲔᲑᲐ
        </Button>
      </div>
    </section>
  );
}

type SegmentProductsProps = {
  title: string;
  products: Product[];
  id?: string;
  /** Decorative layer behind the grid */
  decoration?: ReactNode;
  /** Extra class for each card (the expats cards have no fill, so the logo shows through) */
  cardClassName?: string;
  /** Four smaller cards per row, each with its initial letter in the corner (emigrants, Figma 1291:2848) */
  compact?: boolean;
};

export function SegmentProducts({ title, products, id, decoration, cardClassName = "", compact = false }: SegmentProductsProps) {
  return (
    <section id={id} className={styles.products} aria-labelledby="segment-products-title">
      {decoration}
      <h2 id="segment-products-title" className={`${styles.sectionTitle} ${styles.productsTitle}`}>
        {title}
      </h2>
      <div className={`${styles.productsGrid} ${compact ? styles.productsGridCompact : ""}`}>
        {products.map((item) => (
          <article key={item.title} className={`${styles.productCard} ${compact ? styles.productCardCompact : ""} ${cardClassName}`}>
            {compact && item.initial && (
              <span className={styles.productInitial} aria-hidden="true">
                {item.initial}
              </span>
            )}
            <div className={styles.copy}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={`${styles.cardText} ${styles.productText}`}>{item.text}</p>
            </div>
            <MoreLink href={item.href} label="გაიგე მეტი" />
            <div className={styles.productMedia}>
              <Image src={item.image} alt="" fill sizes="(max-width: 768px) 100vw, 355px" className={styles.cover} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function EmigrantOffers() {
  return <SegmentOffers offers={OFFERS} />;
}

export function EmigrantProducts() {
  return <SegmentProducts title="პროდუქტები ემიგრანტებისთვის" products={PRODUCTS} compact />;
}

const CONTACTS = [
  { title: "ვიდეოზარი", detail: "დაიწყე ახლავე", icon: "contact-video", tone: styles.contactNotice, href: "#" },
  { title: "ცხელი ხაზი", detail: "+995 32 2 42 42 42", icon: "contact-phone", tone: styles.contactSecondary, href: "tel:+995322424242" },
  { title: "WhatsApp", detail: "+995 32 2 42 42 42", icon: "contact-whatsapp", tone: styles.contactPositive, href: "https://wa.me/995322424242" },
];

/* Video call, hotline and WhatsApp shortcuts under the hero (Figma 1291:2654) */
export function EmigrantContacts() {
  return (
    <section className={styles.contacts} aria-label="დაგვიკავშირდი">
      {CONTACTS.map((contact) => (
        <a
          key={contact.title}
          className={`${styles.contact} ${contact.tone}`}
          href={contact.href}
          {...(contact.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <span className={styles.contactIcon}>
            <img src={`${IMG}/${contact.icon}.svg`} width={24} height={24} alt="" />
          </span>
          <span className={styles.contactText}>
            <strong>{contact.title}</strong>
            <span>{contact.detail}</span>
          </span>
          <img src={`${IMG}/contact-arrow.svg`} width={16} height={16} alt="" />
        </a>
      ))}
    </section>
  );
}

const STEPS = [
  { title: "რეგისტრაცია ონლაინ", text: "შეავსე მოკლე ფორმა და აირჩიე ვიდეოზარის დრო." },
  {
    title: "იდენტიფიკაცია ვიდეოზარით",
    text: "ბანკირი ვიდეოზარში დაადასტურებს შენს ვინაობას დოკუმენტით — ფილიალში მისვლა არ გჭირდება.",
  },
  { title: "მომსახურება დისტანციურად", text: "გახსენი ანგარიში, შეუკვეთე ბარათი ან დატოვე სესხის განაცხადი იმავე ზარში." },
];

const REQUIREMENTS = [
  ["პირადობის დამადასტურებელი", "დოკუმენტი"],
  ["სმარტფონი ან კომპიუტერი", "კამერით"],
  ["სტაბილური ინტერნეტი"],
];

// Chip rows as laid out in Figma: the two shortest share a row
const REMOTE_SERVICES = [["ანგარიშის გახსნა"], ["ბარათის შეკვეთა"], ["სესხის განაცხადი", "ანაბრის გახსნა"], ["კონსულტაცია"]];

/* "Become a customer without coming to Georgia" (Figma 1291:2679) */
export function EmigrantOnboarding() {
  return (
    <section className={styles.onboarding} aria-labelledby="emigrant-onboarding-title">
      <div className={styles.onboardingHead}>
        <h2 id="emigrant-onboarding-title" className={styles.onboardingTitle}>
          გახდი მომხმარებელი
          <br />
          საქართველოში ჩამოსვლის გარეშე
        </h2>
        <p className={styles.cardText}>
          რეგისტრაცია, იდენტიფიკაცია და მომსახურება - ვიდეოზარით, პირდაპირ ბანკირთან, სახლიდან გაუსვლელად
        </p>
      </div>
      <div className={styles.onboardingBody}>
        <div className={styles.onboardingMedia}>
          <Image src={`${IMG}/offer-deposit.png`} alt="" fill sizes="(max-width: 1024px) 100vw, 584px" className={styles.cover} />
        </div>
        <div className={styles.onboardingInfo}>
          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <span className={styles.stepText}>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className={styles.onboardingBox}>
            <div className={styles.needs}>
              <h3 className={styles.boxTitle}>რა დაგჭირდება</h3>
              <ul className={styles.needsList}>
                {REQUIREMENTS.map(([first, second]) => (
                  <li key={first}>
                    <img src="/icons/check.svg" width={20} height={20} alt="" />
                    <span>
                      {first}
                      {second && (
                        <>
                          <br />
                          {second}
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.remote}>
              <h3 className={styles.boxTitle}>რას გააკეთებ დისტანციურად</h3>
              <div className={styles.chips}>
                {REMOTE_SERVICES.map((row) => (
                  <div key={row[0]} className={styles.chipRow}>
                    {row.map((chip) => (
                      <span key={chip} className={styles.chip}>
                        {chip}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
