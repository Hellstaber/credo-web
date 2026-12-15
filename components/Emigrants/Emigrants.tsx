import type { ReactNode } from "react";
import Image from "next/image";
import Button from "@/components/Button/Button";
import Faq from "@/components/Loans/Faq";
import { caps } from "@/lib/caps";
import {
  COMMUNITY,
  CONTACTS,
  DEBIT_CARD,
  DEPOSITS,
  EMIGRANT_URLS,
  FAQ,
  FAQ_LINKS,
  FEATURED_CAMPAIGN,
  LOANS,
  OFFERS,
  PRODUCT_CATEGORIES,
  RCHEULI_BENEFITS,
  SERVICES,
  TIMEZONE_NOTE,
  VIDEO_CALL_HREF,
  type Offer,
  type OfferKind,
} from "./data";
import OfferDeadline from "./OfferDeadline";
import styles from "./Emigrants.module.css";
import s from "./Sections.module.css";

const IMG = "/images/emigrants";

type Product = { title: string; text: string; image: string; href: string; initial?: string };

function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <a className={styles.more} href={href}>
      {label}
      <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
    </a>
  );
}

/* Section title with an optional link on the right */
function SectionHead({ id, title, lead, link }: { id: string; title: string; lead?: string; link?: ReactNode }) {
  return (
    <div className={s.head}>
      <div className={s.headCopy}>
        <h2 id={id} className={styles.sectionTitle}>
          {title}
        </h2>
        {lead && <p className={s.lead}>{lead}</p>}
      </div>
      {link}
    </div>
  );
}

/* ---------- 1 · Hero with the featured campaign ---------- */

export function EmigrantsHero() {
  const campaign = FEATURED_CAMPAIGN;
  return (
    <section className={styles.heroWrap} aria-labelledby="emigrants-title">
      <div className={styles.hero}>
        <img className={styles.heroLetters} src={`${IMG}/hero-letters.svg`} alt="" />
        <div className={styles.heroFade} />
        <div className={styles.heroRow}>
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>კრედო ემიგრანტებისთვის</p>
            <h1 id="emigrants-title" className={styles.heroTitle}>
              შენი ბანკი საქართველოში, ჩამოსვლის გარეშე
            </h1>
            <p className={styles.heroLead}>
              გახდი მომხმარებელი ვიდეოზარით და მართე ანგარიში, ბარათი, გზავნილები, სესხი და ანაბარი დისტანციურად — მსოფლიოს
              ნებისმიერი ქვეყნიდან.
            </p>
            <div className={styles.heroActions}>
              <Button href={VIDEO_CALL_HREF} size="medium" aria-label="მოითხოვე ვიდეოზარი">
                {caps("მოითხოვე ვიდეოზარი")}
                <span className={styles.buttonIcon}>
                  <img src="/icons/arrow-up-right-white.svg" width={11.538} height={11.538} alt="" />
                </span>
              </Button>
              <Button href="#offers" variant="secondary" size="medium" aria-label="ნახე შეთავაზებები">
                {caps("ნახე შეთავაზებები")}
              </Button>
            </div>
          </div>
          <a className={styles.campaign} href={campaign.href}>
            <div className={styles.campaignMedia}>
              <Image src={campaign.image} alt="" fill sizes="(max-width: 1024px) 100vw, 430px" className={styles.cover} priority />
              <span className={styles.campaignLabel}>{campaign.label}</span>
            </div>
            <div className={styles.campaignBody}>
              <h2 className={styles.campaignTitle}>{campaign.title}</h2>
              <p className={styles.cardText}>{campaign.text}</p>
              <span className={styles.more}>
                გაიგე მეტი
                <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3 · Offers (also on the category and product pages) ---------- */

/* Small line icon for the product an offer is about */
function OfferIcon({ kind }: { kind: OfferKind }) {
  const paths: Record<OfferKind, ReactNode> = {
    loan: (
      <>
        <path d="M3 10.5 12 4l9 6.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M10 20v-5h4v5" />
      </>
    ),
    deposit: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="2.5" />
        <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
        <path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
      </>
    ),
    transfer: (
      <>
        <path d="M4 8h14l-3.5-3.5" />
        <path d="M20 16H6l3.5 3.5" />
      </>
    ),
    remittance: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5c-2.4-2.5-3.5-5.3-3.5-8.5s1.1-6 3.5-8.5Z" />
      </>
    ),
    card: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="M3 10h18M7 15h3" />
      </>
    ),
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}

type SegmentOffersProps = {
  offers: Offer[];
  id?: string;
  title?: string;
  lead?: string;
  /** Where "ყველა შეთავაზება" leads */
  allHref?: string;
};

export function SegmentOffers({
  offers,
  id,
  title = "სპეციალური შეთავაზებები",
  lead = "მიმდინარე შეთავაზებები ემიგრანტებისთვის.",
  allHref = "#",
}: SegmentOffersProps) {
  return (
    <section id={id} className={styles.offers} aria-labelledby="emigrant-offers-title">
      <div className={styles.offersHead}>
        <div className={styles.offersHeadCopy}>
          <h2 id="emigrant-offers-title" className={styles.sectionTitle}>
            {title}
          </h2>
          <p className={s.lead}>{lead}</p>
        </div>
        <MoreLink href={allHref} label="ყველა შეთავაზება" />
      </div>
      <ul className={styles.offersRow}>
        {offers.map((offer) => (
          <li key={offer.title}>
            <a className={styles.offerCard} href={offer.href}>
              <span className={styles.offerMedia}>
                <Image src={offer.image} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 290px" className={styles.cover} />
              </span>
              <span className={styles.offerBody}>
                <span className={styles.offerProduct}>
                  <OfferIcon kind={offer.kind} />
                  <span>{offer.product}</span>
                </span>
                <span className={styles.offerTitle}>{offer.title}</span>
              </span>
              <span className={styles.offerDeadline}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="13" r="8" />
                  <path d="M12 9v4l2.5 2M9.5 2.5h5" />
                </svg>
                <OfferDeadline until={offer.until} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EmigrantOffers() {
  return <SegmentOffers id="offers" offers={OFFERS} allHref={EMIGRANT_URLS.offers} />;
}

/* ---------- Product card grid (shared with the expats page) ---------- */

function ProductGrid({ products, cardClassName = "", compact = false }: { products: Product[]; cardClassName?: string; compact?: boolean }) {
  return (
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
      <ProductGrid products={products} cardClassName={cardClassName} compact={compact} />
    </section>
  );
}

/* ---------- 6 · Loans ---------- */

export function EmigrantLoans() {
  return (
    <section id="loans" className={s.section} aria-labelledby="emigrant-loans-title">
      <SectionHead
        id="emigrant-loans-title"
        title="სესხები ემიგრანტებისთვის"
        lead="პირობები საილუსტრაციოა; საბოლოო პირობები განაცხადის განხილვის შემდეგ დგინდება."
        link={<MoreLink href={EMIGRANT_URLS.loans} label="ყველა სესხი" />}
      />
      <div className={s.grid3}>
        {LOANS.map((loan) => (
          <article key={loan.slug} className={s.productCard}>
            <h3 className={styles.cardTitle}>{loan.title}</h3>
            <ul className={s.checks}>
              {loan.benefits.map((benefit) => (
                <li key={benefit}>
                  <img src="/icons/check.svg" width={20} height={20} alt="" />
                  {benefit}
                </li>
              ))}
            </ul>
            <dl className={s.terms}>
              <div>
                <dt>თანხა</dt>
                <dd>{loan.amount}</dd>
              </div>
              <div>
                <dt>ვადა</dt>
                <dd>{loan.term}</dd>
              </div>
              <div>
                <dt>ნომინალური განაკვეთი</dt>
                <dd>{loan.nominal}</dd>
              </div>
              <div>
                <dt>ეფექტური განაკვეთი</dt>
                <dd>{loan.effective}</dd>
              </div>
            </dl>
            <div className={s.cardActions}>
              <Button href={`${EMIGRANT_URLS.product(loan.slug)}#apply`} size="medium" aria-label="შეავსე განაცხადი">
                {caps("შეავსე განაცხადი")}
              </Button>
              <Button href={`#calculator/loan/${loan.calcId}`} variant="secondary" size="medium" aria-label="გამოთვალე">
                {caps("გამოთვალე")}
              </Button>
              <MoreLink href={EMIGRANT_URLS.product(loan.slug)} label="გაიგე მეტი" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 7 · Deposits ---------- */

export function EmigrantDeposits() {
  return (
    <section id="deposits" className={s.section} aria-labelledby="emigrant-deposits-title">
      <SectionHead
        id="emigrant-deposits-title"
        title="ანაბრები ემიგრანტებისთვის"
        link={<MoreLink href={EMIGRANT_URLS.deposits} label="ყველა ანაბარი" />}
      />
      <div className={s.grid3}>
        {DEPOSITS.map((deposit) => (
          <article key={deposit.slug} className={s.productCard}>
            <div className={s.cardTop}>
              <h3 className={styles.cardTitle}>{deposit.title}</h3>
              {deposit.promoUntil && <span className={`${s.badge} ${s.badgePromo}`}>აქცია {deposit.promoUntil}-მდე</span>}
            </div>
            <p className={s.rate}>{deposit.rate}</p>
            <dl className={s.terms}>
              <div>
                <dt>ვალუტა</dt>
                <dd>{deposit.currencies}</dd>
              </div>
              <div>
                <dt>ვადა</dt>
                <dd>{deposit.term}</dd>
              </div>
              <div className={s.termsWide}>
                <dt>სარგებლის მიღება</dt>
                <dd>{deposit.payout}</dd>
              </div>
            </dl>
            <div className={s.cardActions}>
              <Button href={`#calculator/deposit/${deposit.calcId}`} size="medium" aria-label="გამოთვალე სარგებელი">
                {caps("გამოთვალე სარგებელი")}
              </Button>
              {deposit.canOpen ? (
                <Button href={`${EMIGRANT_URLS.product(deposit.slug)}#apply`} variant="secondary" size="medium" aria-label="გახსენი ანაბარი">
                  {caps("გახსენი ანაბარი")}
                </Button>
              ) : (
                <MoreLink href={EMIGRANT_URLS.product(deposit.slug)} label="გაიგე მეტი" />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 9 · Products and services ---------- */

export function EmigrantProductsServices() {
  return (
    <section id="products" className={styles.products} aria-labelledby="emigrant-products-title">
      <h2 id="emigrant-products-title" className={`${styles.sectionTitle} ${styles.productsTitle}`}>
        პროდუქტები და სერვისები
      </h2>
      <h3 className={s.groupTitle}>პროდუქტები</h3>
      <ProductGrid products={PRODUCT_CATEGORIES} compact />
      <div className={s.groupHead}>
        <h3 className={s.groupTitle}>სერვისები</h3>
        <MoreLink href="/services?segment=emigrants" label="ყველა სერვისი" />
      </div>
      <ProductGrid products={SERVICES} compact />
    </section>
  );
}

/* ---------- 10 · Debit card ---------- */

export function EmigrantCard() {
  return (
    <section id="card" className={s.section} aria-labelledby="emigrant-card-title">
      <div className={s.cardBlock}>
        <div className={s.cardVisual} aria-hidden="true">
          <div className={s.plastic}>
            <img src="/icons/card-chip-mark.svg" alt="" className={s.plasticChip} />
            <span className={s.plasticName}>CREDO BANK</span>
            <span className={s.plasticBrand}>
              <span />
              <span />
            </span>
          </div>
        </div>
        <div className={s.cardInfo}>
          <h2 id="emigrant-card-title" className={styles.onboardingTitle}>
            {DEBIT_CARD.title}
          </h2>
          <p className={s.lead}>{DEBIT_CARD.text}</p>
          <dl className={s.detailList}>
            {DEBIT_CARD.details.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className={s.callout}>{DEBIT_CARD.digital}</p>
          <div className={s.cardActions}>
            <Button href={`${DEBIT_CARD.href}#apply`} size="medium" aria-label="შეუკვეთე ბარათი">
              {caps("შეუკვეთე ბარათი")}
            </Button>
            <MoreLink href={DEBIT_CARD.href} label="გაიგე მეტი" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 12 · Credo Rcheuli ---------- */

export function EmigrantRcheuli() {
  return (
    <section id="rcheuli" className={s.section} aria-labelledby="emigrant-rcheuli-title">
      <div className={s.rcheuli} data-theme="dark">
        <div className={s.rcheuliCopy}>
          <p className={s.eyebrow}>კრედო რჩეული</p>
          <h2 id="emigrant-rcheuli-title" className={styles.onboardingTitle}>
            გახდი რჩეული
          </h2>
          <p className={s.lead}>პრივილეგიები, რომლებიც ემიგრანტ მომხმარებლებზეც ვრცელდება.</p>
          <ul className={s.checks}>
            {RCHEULI_BENEFITS.map((benefit) => (
              <li key={benefit}>
                <img src="/icons/check.svg" width={20} height={20} alt="" />
                {benefit}
              </li>
            ))}
          </ul>
          <div className={s.cardActions}>
            <Button href="/rcheuli#apply" size="medium" aria-label="შეავსე განაცხადი">
              {caps("შეავსე განაცხადი")}
            </Button>
            <Button href="/rcheuli" variant="secondary" size="medium" className={s.onDark} aria-label="გაიგე მეტი">
              {caps("გაიგე მეტი")}
            </Button>
          </div>
        </div>
        <div className={s.rcheuliMedia}>
          <Image src="/images/rcheuli/hero.png" alt="" fill sizes="(max-width: 1024px) 100vw, 560px" className={styles.cover} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 14 · Contact channels ---------- */

const TONES = {
  notice: styles.contactNotice,
  secondary: styles.contactSecondary,
  positive: styles.contactPositive,
};

export function EmigrantContacts() {
  return (
    <section id="contacts" className={s.section} aria-labelledby="emigrant-contacts-title">
      <SectionHead id="emigrant-contacts-title" title="დაგვიკავშირდი" lead={`სამუშაო საათები მითითებულია ${TIMEZONE_NOTE}.`} />
      <div className={s.contacts}>
        {CONTACTS.map((contact) => (
          <a
            key={contact.title}
            className={`${styles.contact} ${TONES[contact.tone]}`}
            href={contact.href}
            {...(contact.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span className={styles.contactIcon}>
              <img src={`${IMG}/${contact.icon}.svg`} width={24} height={24} alt="" />
            </span>
            <span className={styles.contactText}>
              <strong>{contact.title}</strong>
              <span>{contact.detail}</span>
              <span className={s.hours}>{contact.hours}</span>
            </span>
            <img src={`${IMG}/contact-arrow.svg`} width={16} height={16} alt="" />
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- 15 · Community ---------- */

export function EmigrantCommunity() {
  return (
    <section id="community" className={s.section} aria-labelledby="emigrant-community-title">
      <SectionHead id="emigrant-community-title" title="შემოუერთდი ემიგრანტების თემს" />
      <div className={s.grid2}>
        {COMMUNITY.map((item) => (
          <a key={item.title} className={s.communityCard} href={item.href} target="_blank" rel="noopener noreferrer">
            <span className={s.communityIcon}>
              <img src={item.icon} width={28} height={28} alt="" />
            </span>
            <span className={s.communityText}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </span>
            <img src={`${IMG}/contact-arrow.svg`} width={16} height={16} alt="" />
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- 16 · FAQ with tariffs and terms ---------- */

export function EmigrantFaq() {
  return (
    <div id="faq" className={s.anchor}>
      <Faq
        items={FAQ}
        initiallyOpen={0}
        footer={
          <div className={s.faqLinks}>
            {FAQ_LINKS.map((link) => (
              <MoreLink key={link.label} href={link.href} label={link.label} />
            ))}
          </div>
        }
      />
    </div>
  );
}
