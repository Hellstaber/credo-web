"use client";

import { useId, useState, type FormEvent } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { DIAL_CODES, RESIDENCE_COUNTRIES } from "./data";
import styles from "./Emigrants.module.css";
import s from "./Sections.module.css";
import p from "./Product.module.css";

type LeadFormProps = {
  product: string;
  productName: string;
  /** Button text, e.g. "შეავსე განაცხადი" */
  cta: string;
  /** Ask for the amount (loans) */
  withAmount?: boolean;
};

/* Main call to action of a product page (wireframe: "ლიდ-ფორმა") */
export default function LeadForm({ product, productName, cta, withAmount = false }: LeadFormProps) {
  const [sent, setSent] = useState(false);
  const ids = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: post to the CRM lead endpoint with the product slug, once it exists
    setSent(true);
  };

  return (
    <section id="apply" className={p.section} aria-labelledby={`${ids}-title`}>
      <div className={p.lead}>
        <div className={p.leadCopy}>
          <h2 id={`${ids}-title`} className={styles.onboardingTitle}>
            {cta}
          </h2>
          <p className={s.lead}>
            {productName} — დატოვე მონაცემები და ბანკირი დაგიკავშირდება, დააზუსტებს დეტალებს და დაგეხმარება განაცხადში.
          </p>
        </div>

        <div className={s.formCard}>
          {sent ? (
            <div className={s.success} role="status">
              <span className={s.successIcon} aria-hidden="true">
                <img src="/icons/check.svg" width={28} height={28} alt="" />
              </span>
              <h3 className={styles.cardTitle}>მოთხოვნა გაგზავნილია</h3>
              <p className={styles.cardText}>ბანკირი მალე დაგიკავშირდება.</p>
            </div>
          ) : (
            <form className={s.form} onSubmit={onSubmit}>
              <input type="hidden" name="product" value={product} />
              <div className={s.formGrid}>
                <div className={s.field}>
                  <label htmlFor={`${ids}-name`} className={s.label}>
                    სახელი და გვარი
                  </label>
                  <input id={`${ids}-name`} name="name" className={s.input} autoComplete="name" required />
                </div>
                <div className={s.field}>
                  <label htmlFor={`${ids}-pid`} className={s.label}>
                    პირადი ნომერი
                  </label>
                  <input
                    id={`${ids}-pid`}
                    name="personalId"
                    className={s.input}
                    inputMode="numeric"
                    pattern="\d{11}"
                    title="11 ციფრი"
                    maxLength={11}
                    required
                  />
                </div>
                <div className={s.field}>
                  <label htmlFor={`${ids}-country`} className={s.label}>
                    საცხოვრებელი ქვეყანა
                  </label>
                  <div className={s.control}>
                    <select id={`${ids}-country`} name="country" className={s.input} required defaultValue="">
                      <option value="" disabled>
                        აირჩიე
                      </option>
                      {RESIDENCE_COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <img className={s.chevron} src="/icons/keyboard-arrow-down.svg" width={20} height={20} alt="" />
                  </div>
                </div>
                <div className={s.field}>
                  <label htmlFor={`${ids}-number`} className={s.label}>
                    ტელეფონის ნომერი
                  </label>
                  <div className={s.phone}>
                    <div className={`${s.control} ${s.dial}`}>
                      <select name="dialCode" className={s.input} aria-label="ქვეყნის კოდი" defaultValue="+39">
                        {DIAL_CODES.map(([dial, iso]) => (
                          <option key={dial + iso} value={dial}>
                            {dial} {iso}
                          </option>
                        ))}
                      </select>
                      <img className={s.chevron} src="/icons/keyboard-arrow-down.svg" width={20} height={20} alt="" />
                    </div>
                    <input
                      id={`${ids}-number`}
                      name="number"
                      className={s.input}
                      type="tel"
                      autoComplete="tel-national"
                      pattern="[0-9 ]{6,15}"
                      title="6–15 ციფრი"
                      required
                    />
                  </div>
                </div>
                {withAmount && (
                  <div className={s.field}>
                    <label htmlFor={`${ids}-amount`} className={s.label}>
                      სასურველი თანხა, ₾
                    </label>
                    <input id={`${ids}-amount`} name="amount" className={s.input} inputMode="numeric" pattern="[0-9 ]*" />
                  </div>
                )}
              </div>
              <Button type="submit" size="medium" className={s.submit} aria-label={cta}>
                {caps(cta)}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
