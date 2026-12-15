"use client";

import { useState } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { PACKAGES, TARIFFS_HREF } from "./data";
import x from "./Sections.module.css";

type Period = "monthly" | "yearly";

const PERIODS: [Period, string][] = [
  ["monthly", "თვიური"],
  ["yearly", "წლიური"],
];

/* 4 · Expat Package & Credo Rcheuli: the segment's main offer, compared side by side */
export default function Packages() {
  const [period, setPeriod] = useState<Period>("monthly");
  const unit = period === "monthly" ? "/ თვე" : "/ წელი";

  return (
    <section id="packages" className={x.section} aria-labelledby="packages-title">
      <div className={x.head}>
        <div>
          <h2 id="packages-title" className={x.title}>
            Expat Package და კრედო რჩეული
          </h2>
          <p className={x.lead}>შეადარე პაკეტები: რა შედის თითოეულში და რა ღირს.</p>
        </div>
        <div className={x.segmented} role="radiogroup" aria-label="გადახდის პერიოდი">
          {PERIODS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={period === id}
              className={`${x.segment} ${period === id ? x.segmentOn : ""}`}
              onClick={() => setPeriod(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={x.packages}>
        {PACKAGES.map((pack) => {
          const price = pack[period];
          const hasPromo = price.promo !== undefined && price.promo < price.standard;
          return (
            <article key={pack.id} className={`${x.package} ${pack.featured ? x.packageFeatured : ""}`}>
              <div>
                <h3 className={x.packageName}>{pack.name}</h3>
                <p className={x.packageTagline}>{pack.tagline}</p>
              </div>
              <p className={x.price} aria-live="polite">
                <strong>{hasPromo ? price.promo : price.standard} ₾</strong>
                <span>{unit}</span>
                {hasPromo && <s aria-label={`სტანდარტული ფასი ${price.standard} ₾`}>{price.standard} ₾</s>}
              </p>
              {hasPromo && pack.promoNote && period === "monthly" && <p className={x.promoNote}>{pack.promoNote}</p>}
              <ul className={x.checks}>
                {pack.includes.map((item) => (
                  <li key={item}>
                    <img src="/icons/check.svg" width={20} height={20} alt="" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href={pack.href} variant={pack.featured ? "primary" : "secondary"} size="medium" aria-label={pack.cta}>
                {caps(pack.cta)}
              </Button>
            </article>
          );
        })}
      </div>

      <a className={x.more} href={TARIFFS_HREF}>
        სრული ტარიფები
        <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
      </a>
    </section>
  );
}
