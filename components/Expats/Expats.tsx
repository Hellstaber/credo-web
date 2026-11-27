import Button from "@/components/Button/Button";
import { SegmentOffers, SegmentProducts } from "@/components/Emigrants/Emigrants";
import { ARROW_BLUE, ARROW_CORAL, BLUE, CORAL, EXP, ICON_VIEWBOX, WORDMARK } from "./logo-parts.mjs";
import styles from "./Expats.module.css";

const IMG = "/images/expats";

const OFFERS = [
  {
    title: "სპეციალური შეთავაზება ექსპატებისთვის",
    text: "5 წელია, რაც საქართველოში თქვენს გვერდით ვართ. კრედო ბანკი ექსპატ მომხმარებლებს განსაკუთრებულ შეთავაზებებს სთავაზობს.",
    image: `${IMG}/offer-anniversary.png`,
  },
  {
    title: "ავტო სესხი E-Motions-ში მანქანის შესაძენად!",
    text: "სპეციალური შეთავაზება როგორც ტაქსის მძღოლებისთვის, ასევე პირადი გამოყენებისათვის!",
    image: `${IMG}/offer-auto.png`,
  },
  {
    title: "ვიდეობანკი უცხო ქვეყნის მოქალაქეებისთვის",
    text: "დაიწყე საერთაშორისო საბანკო მომსახურებით სარგებლობა კრედო ბანკში - მსოფლიოს ნებისმიერი წერტილიდან.",
    image: `${IMG}/offer-videobank.png`,
  },
];

const AMOUNT_TEXT = "მიიღე შენზე მორგებული პირობებით საჭირო თანხა";
const LIMITS_TEXT = "ისარგებლე მაღალი კლასის სერვისებითა და ინდივიდუალური საკრედიტო ლიმიტებით";
const DEPOSIT_TEXT = "გახსენი მაღალსარგებლიანი ანაბარი და დააგროვე უსაფრთხოდ";

const product = (title: string, text: string, image: string, href = "#") => ({
  title,
  text,
  image: `${IMG}/${image}.png`,
  href,
});

const PRODUCTS = [
  product("ბინოთეკა", AMOUNT_TEXT, "product-binoteka"),
  product("სესხები", LIMITS_TEXT, "product-loans", "/loans"),
  product("ბარათები", DEPOSIT_TEXT, "product-cards"),
  product("ანაბრები", AMOUNT_TEXT, "product-deposits"),
  product("დაზღვევები", LIMITS_TEXT, "product-insurance"),
  product("გზავნილები", DEPOSIT_TEXT, "product-remittances"),
  product("სერვისები", AMOUNT_TEXT, "product-services"),
  product("და-ყა-ვი", LIMITS_TEXT, "product-dakavi"),
  product("გადარიცხვები", LIMITS_TEXT, "product-transfers"),
];

type LogoProps = { assets: "logo" | "logo-large"; className: string };

/* credo-transfer-logo: two arrows around a carpet pattern; each Figma size has its own export */
function TransferLogo({ assets, className }: LogoProps) {
  return (
    <div className={`${styles.logo} ${className}`} aria-hidden="true">
      <img className={styles.logoLeft} src={`${IMG}/${assets}-left.svg`} alt="" />
      <img className={styles.logoRight} src={`${IMG}/${assets}-right.svg`} alt="" />
      <div className={styles.logoPattern} style={{ maskImage: `url("${IMG}/${assets}-mask.svg")` }}>
        <img src={`${IMG}/${assets}-pattern.svg`} alt="" />
      </div>
    </div>
  );
}

/* The exchange arrows of the EXP logo; the SVG box is centred on the carpet, so it turns in place */
function Arrows({ className }: { className: string }) {
  return (
    <svg className={className} viewBox={ICON_VIEWBOX} aria-hidden="true">
      <path fill={CORAL} d={ARROW_CORAL} />
      <path fill={BLUE} d={ARROW_BLUE} />
    </svg>
  );
}

/* "CREDO BANK exp" wordmark */
function Lockup() {
  return (
    <span className={styles.lockup} role="img" aria-label="Credo Bank Exp">
      <svg viewBox="540 476 1245 230" aria-hidden="true">
        {WORDMARK.map((shape, i) =>
          shape.tag === "polygon" ? (
            <polygon key={i} fill={BLUE} points={shape.v} />
          ) : (
            <path key={i} fill={BLUE} d={shape.v} />
          ),
        )}
        {EXP.map((d) => (
          <path key={d.slice(0, 24)} fill={CORAL} d={d} />
        ))}
      </svg>
    </span>
  );
}

/* Lens hero, ported from Credo-website's expats hero (variant D): the whole hero is a faint
   carpet and a lens framed by the logo's arrows shows it in colour. Here the lens stays put
   and only the arrows turn. Copy is this page's Georgian text. */
export function ExpatsHero() {
  return (
    <section className={styles.heroWrap} aria-labelledby="expats-title">
      <div className={styles.lensField} aria-hidden="true">
        <span className={styles.lensBase} />
        <span className={styles.lensWash} />
        <span className={styles.lensColor} />
        <span className={styles.lensRing}>
          <Arrows className={styles.fill} />
        </span>
      </div>
      <div className={styles.hero}>
        <div className={styles.copy}>
          <Lockup />
          <h1 id="expats-title" className={styles.title}>
            კრედო ექსპატებისთვის
          </h1>
          <p className={styles.lede}>
            კრედო ბანკმა საქართველოში მცხოვრები უცხო ქვეყნის მოქალაქეებისთვის შექმნა სპეციალური სერვისები და ექსპატ სერვისცენტრები, რაც საშუალებას გაძლევს, ისარგებლო საბანკო პროდუქტებსა და მომსახურებაზე განსაკუთრებული პირობებითა და მაქსიმალური კომფორტით.
          </p>
          <div className={styles.actions}>
            <Button href="#expat-products" size="medium">
              ᲞᲠᲝᲓᲣᲥᲢᲔᲑᲘ &amp; ᲡᲔᲠᲕᲘᲡᲔᲑᲘ
            </Button>
            <a className={styles.textLink} href="#">
              ვიდეობანკი
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 16 16 8M9 8h7v7" />
              </svg>
            </a>
          </div>
          <a className={styles.ticket} href="#">
            <span className={styles.ticketBadge}>−50%</span>
            <span className={styles.ticketText}>
              <b>1 იანვრამდე</b>
              <span>
                ექსპატ პაკეტი 2.5 ₾/თვე <s>5</s> · კრედო რჩეული 15 ₾/თვე <s>30</s>
              </span>
            </span>
            <svg className={styles.ticketArrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export function ExpatProducts() {
  return (
    <SegmentProducts
      id="expat-products"
      title="პროდუქტები ექსპატებისთვის"
      products={PRODUCTS}
      cardClassName={styles.productCard}
      decoration={
        <>
          <TransferLogo assets="logo" className={styles.logoMiddle} />
          <TransferLogo assets="logo-large" className={styles.logoBottom} />
        </>
      }
    />
  );
}

export function ExpatOffers() {
  return <SegmentOffers offers={OFFERS} />;
}
