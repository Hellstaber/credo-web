"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { PACKAGES, TARIFFS_HREF } from "./data";
import x from "./Sections.module.css";
import p from "./Packages.module.css";

type Period = "monthly" | "yearly";

const PERIODS: [Period, string][] = [
  ["monthly", "თვიური"],
  ["yearly", "წლიური"],
];

const UNIT: Record<Period, string> = { monthly: "/ თვე", yearly: "/ წელი" };

/* True once the block has been on screen: the price animation waits for it */
function useSeen(ref: React.RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return seen;
}

/* 4 · Expat Package & Credo Rcheuli, as Credo-website's expats "cut" coupons: two tickets with a
   perforated tear line; where there is a promo price the standard price is sliced in two, the halves
   fall away and the promo price rises in its place (once on scroll-in, again on a period change). */
export default function Packages() {
  const [period, setPeriod] = useState<Period>("monthly");
  const area = useRef<HTMLElement>(null);
  const seen = useSeen(area);

  return (
    <section
      ref={area}
      id="packages"
      className={`${x.section} ${p.cut}`}
      data-seen={seen || undefined}
      aria-labelledby="packages-title"
    >
      <div className={p.head}>
        <div>
          <h2 id="packages-title">Expat Package და კრედო რჩეული</h2>
          <p>შეადარე პაკეტები: რა შედის თითოეულში და რა ღირს.</p>
        </div>
        <div className={p.segment} role="radiogroup" aria-label="გადახდის პერიოდი">
          <i className={p.thumb} style={{ translate: period === "yearly" ? "100% 0" : "0 0" }} aria-hidden="true" />
          {PERIODS.map(([id, label]) => (
            <button key={id} type="button" role="radio" aria-checked={period === id} onClick={() => setPeriod(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={p.coupons}>
        {PACKAGES.map((pack, i) => {
          const price = pack[period];
          const hasPromo = price.promo !== undefined && price.promo < price.standard;
          const now = `${hasPromo ? price.promo : price.standard} ₾`;
          const was = `${price.standard} ₾`;
          return (
            <article key={pack.id} className={p.coupon} data-plan={pack.id} style={{ "--delay": `${i * 260}ms` } as React.CSSProperties}>
              <div className={p.top}>
                <div className={p.couponHead}>
                  <div>
                    <h3>{pack.name}</h3>
                    <p>{pack.tagline}</p>
                  </div>
                  {hasPromo && pack.promoNote && period === "monthly" && <span className={p.badge}>{pack.promoNote}</span>}
                </div>
                <div
                  className={p.stage}
                  key={period}
                  data-promo={hasPromo || undefined}
                  style={{ "--slash-w": `${was.length * 0.58}em` } as React.CSSProperties}
                  aria-live="polite"
                >
                  <span className={p.srOnly}>
                    {now} {UNIT[period]}
                    {hasPromo && `, სტანდარტული ფასი ${was}`}
                  </span>
                  {hasPromo && (
                    <>
                      <span className={p.oldHalf} data-h="top" aria-hidden="true">{was}</span>
                      <span className={p.oldHalf} data-h="bottom" aria-hidden="true">{was}</span>
                      <i className={p.slash} aria-hidden="true" />
                    </>
                  )}
                  <span className={p.newPrice} aria-hidden="true">
                    <b>{now}</b>
                    <span>{UNIT[period]}</span>
                  </span>
                </div>
                {hasPromo && (
                  <p className={p.was}>
                    სტანდარტული ფასი <s>{was}</s> {UNIT[period]}
                  </p>
                )}
              </div>
              <div className={p.bottom}>
                <ul className={p.features}>
                  {pack.includes.map((item) => (
                    <li key={item}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button href={pack.href} variant={pack.featured ? "primary" : "secondary"} size="medium" aria-label={pack.cta}>
                  {caps(pack.cta)}
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      <a className={`${x.more} ${p.all}`} href={TARIFFS_HREF}>
        სრული ტარიფები
        <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
      </a>
    </section>
  );
}
