import Image from "next/image";
import { SegmentOffers } from "./Emigrants";
import { CATEGORIES, type Category } from "./categories";
import { EMIGRANT_URLS, OFFERS } from "./data";
import styles from "./Emigrants.module.css";
import c from "./Category.module.css";

/* Breadcrumb, title and lead of a category page */
export function CategoryHead({ category }: { category: Category }) {
  return (
    <header className={c.head}>
      <nav aria-label="ნავიგაცია">
        <ol className={c.crumbs}>
          <li>
            <a href="/">მთავარი</a>
          </li>
          <li>
            <a href="/emigrants">ემიგრანტები</a>
          </li>
          <li aria-current="page">{category.name}</li>
        </ol>
      </nav>
      <h1 className={c.title}>{category.title}</h1>
      <p className={c.lead}>{category.lead}</p>
    </header>
  );
}

/* Banking offers for this category (wireframe QUERY); the section is left out when there are none */
export function CategoryOffers({ category }: { category: Category }) {
  const offers = OFFERS.filter((offer) => offer.category === category.slug);
  if (offers.length === 0) return null;
  return <SegmentOffers id="offers" offers={offers} allHref={`${EMIGRANT_URLS.offers}&category=${category.slug}`} />;
}

/* Rail of the segment's other categories */
export function OtherCategories({ current }: { current: Category["slug"] }) {
  const others = CATEGORIES.filter((category) => category.slug !== current);
  return (
    <section className={c.rail} aria-labelledby="other-categories-title">
      <h2 id="other-categories-title" className={c.railTitle}>
        სხვა კატეგორიები
      </h2>
      <ul className={c.railList}>
        {others.map((category) => (
          <li key={category.slug}>
            <a className={c.railCard} href={`/emigrants/${category.slug}`}>
              <span className={c.railMedia}>
                <Image src={category.image} alt="" fill sizes="240px" className={styles.cover} />
              </span>
              <span className={c.railName}>{category.name}</span>
              <span className={c.railCount}>{category.products.length} პროდუქტი</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
