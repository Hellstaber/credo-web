import Image from "next/image";
import Button from "@/components/Button/Button";
import StoreButtons from "@/components/StoreButtons/StoreButtons";
import { caps } from "@/lib/caps";
import { CHANNELS, type Category, type CategoryProduct } from "./categories";
import { EMIGRANT_URLS } from "./data";
import type { ProductPage, Zig } from "./products";
import styles from "./Emigrants.module.css";
import s from "./Sections.module.css";
import p from "./Product.module.css";

/* Breadcrumb, name, key facts and the main buttons */
export function ProductHero({ page }: { page: ProductPage }) {
  const { product, category, content, calculator, hasForm } = page;
  return (
    <section className={p.hero} aria-labelledby="product-title">
      <div className={p.heroCopy}>
        <nav aria-label="ნავიგაცია">
          <ol className={p.crumbs}>
            <li>
              <a href="/">მთავარი</a>
            </li>
            <li>
              <a href="/emigrants">ემიგრანტები</a>
            </li>
            <li>
              <a href={`/emigrants/${category.slug}`}>{category.name}</a>
            </li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <h1 id="product-title" className={p.title}>
          {product.name}
        </h1>
        <p className={s.lead}>{product.text}</p>
        <ul className={p.channels} aria-label="როგორ მივიღო">
          {product.channels.map((channel) => (
            <li key={channel}>{CHANNELS[channel]}</li>
          ))}
        </ul>
        <div className={p.actions}>
          <Button href={hasForm ? "#apply" : "#mycredo"} size="medium" aria-label={content.cta}>
            {caps(content.cta)}
          </Button>
          {calculator && (
            <Button href="#details" variant="secondary" size="medium" aria-label="გამოთვალე">
              {caps("გამოთვალე")}
            </Button>
          )}
        </div>
      </div>
      <div className={p.heroSide}>
        <div className={p.heroMedia}>
          <Image src={category.image} alt="" fill sizes="(max-width: 1024px) 100vw, 480px" className={styles.cover} priority />
        </div>
        {product.attrs.length > 0 && (
          <dl className={p.facts}>
            {product.attrs.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

/* "ზიგზაგი × 2-3": the product explained in alternating picture-and-text rows */
export function Zigzag({ rows }: { rows: Zig[] }) {
  return (
    <section className={p.section} aria-label="როგორ მუშაობს">
      <div className={p.zigzag}>
        {rows.map((row, index) => (
          <div key={row.title} className={`${p.zig} ${index % 2 ? p.zigFlip : ""}`}>
            <div className={p.zigMedia}>
              <Image src={row.image} alt="" fill sizes="(max-width: 1024px) 100vw, 560px" className={styles.cover} />
            </div>
            <div className={p.zigCopy}>
              <span className={p.zigNumber}>{String(index + 1).padStart(2, "0")}</span>
              <h2 className={styles.onboardingTitle}>{row.title}</h2>
              <p className={s.lead}>{row.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Benefits({ items }: { items: string[] }) {
  return (
    <section className={p.section} aria-labelledby="benefits-title">
      <h2 id="benefits-title" className={styles.sectionTitle}>
        უპირატესობები
      </h2>
      <ul className={p.benefits}>
        {items.map((item) => (
          <li key={item}>
            <span className={p.benefitIcon} aria-hidden="true">
              <img src="/icons/check.svg" width={20} height={20} alt="" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* Mycredo block, e.g. "დაიმტკიცე სესხი Mycredo-ში"; it is the main CTA of app-only products */
export function MycredoStrip({ title, text, isMain }: { title: string; text: string; isMain: boolean }) {
  return (
    <section id={isMain ? "mycredo" : undefined} className={p.section} aria-labelledby="mycredo-strip-title">
      {/* Keep the #apply link working when the app is the way to apply */}
      {isMain && <span id="apply" className={p.anchor} />}
      <div className={p.mycredo}>
        <div className={p.mycredoCopy}>
          <h2 id="mycredo-strip-title" className={styles.onboardingTitle}>
            {title}
          </h2>
          <p className={s.lead}>{text}</p>
          <StoreButtons />
        </div>
        <div className={p.qr}>
          <img src="/icons/qr-code.svg" width={96} height={96} alt="QR კოდი აპლიკაციის ჩამოსატვირთად" />
          <span>დაასკანერე QR</span>
        </div>
      </div>
    </section>
  );
}

/* Other products of the same category */
export function RelatedProducts({ category, current }: { category: Category; current: CategoryProduct }) {
  const others = category.products.filter((product) => product.slug !== current.slug);
  if (others.length === 0) return null;
  return (
    <section className={p.section} aria-labelledby="related-title">
      <div className={s.head}>
        <h2 id="related-title" className={styles.sectionTitle}>
          დაკავშირებული პროდუქტები
        </h2>
        <a className={styles.more} href={`/emigrants/${category.slug}`}>
          ყველა — {category.name}
          <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
        </a>
      </div>
      <ul className={p.related}>
        {others.map((product) => (
          <li key={product.slug}>
            <a className={p.relatedCard} href={EMIGRANT_URLS.product(product.slug)}>
              <strong>{product.name}</strong>
              <span>{product.text}</span>
              <span className={styles.more}>
                გაიგე მეტი
                <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// და-ყა-ვი partner offers come from the shopping offers feed; none is wired up yet, so the
// section stays hidden (wireframe QUERY: empty → hidden).
const DAKAVI_OFFERS: { title: string; text: string; image: string; href: string }[] = [];

export function DakaviOffers() {
  if (DAKAVI_OFFERS.length === 0) return null;
  return (
    <section className={p.section} aria-labelledby="dakavi-title">
      <h2 id="dakavi-title" className={styles.sectionTitle}>
        შეთავაზებები · და-ყა-ვი
      </h2>
      <div className={s.grid3}>
        {DAKAVI_OFFERS.map((offer) => (
          <a key={offer.title} className={p.relatedCard} href={offer.href}>
            <strong>{offer.title}</strong>
            <span>{offer.text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
