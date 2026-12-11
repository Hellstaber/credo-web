"use client";

import { useId, useState, type FormEvent } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { CONTACTS, DIAL_CODES, VIDEO_CALL_HREF } from "./data";
import styles from "./Emigrants.module.css";
import c from "./Category.module.css";

const WHATSAPP = CONTACTS.find((contact) => contact.title === "WhatsApp")!.href;

/* "Can't decide?" strip at the foot of each category page: leave a number for a call back */
export default function CallbackStrip({ category }: { category: string }) {
  const [sent, setSent] = useState(false);
  const ids = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: post to the CRM call-back endpoint with the category, once it exists
    setSent(true);
  };

  return (
    <section className={c.strip} aria-labelledby={`${ids}-title`}>
      <div className={c.stripCopy}>
        <h2 id={`${ids}-title`} className={c.stripTitle}>
          ვერ გადაწყვიტე, რომელი აგირჩევია?
        </h2>
        <p className={styles.cardText}>დატოვე ნომერი და ბანკირი დაგირეკავს — ან მოგვწერე, როგორც გირჩევნია.</p>
        <div className={c.stripLinks}>
          <a className={styles.more} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            WhatsApp-ით მოგვწერე
            <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
          </a>
          <a className={styles.more} href={VIDEO_CALL_HREF}>
            ვიდეო ბანკი
            <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
          </a>
        </div>
      </div>

      {sent ? (
        <p className={c.stripDone} role="status">
          მადლობა! ბანკირი მალე დაგირეკავს.
        </p>
      ) : (
        <form className={c.stripForm} onSubmit={onSubmit}>
          <input type="hidden" name="category" value={category} />
          <div className={c.stripControl}>
            <select name="dialCode" className={c.stripInput} aria-label="ქვეყნის კოდი" defaultValue="+39">
              {DIAL_CODES.map(([dial, iso]) => (
                <option key={dial + iso} value={dial}>
                  {dial} {iso}
                </option>
              ))}
            </select>
          </div>
          <input
            name="number"
            type="tel"
            className={c.stripInput}
            aria-label="ტელეფონის ნომერი"
            placeholder="ტელეფონის ნომერი"
            autoComplete="tel-national"
            pattern="[0-9 ]{6,15}"
            title="6–15 ციფრი"
            required
          />
          <Button type="submit" size="medium" aria-label="დამირეკეთ">
            {caps("დამირეკეთ")}
          </Button>
        </form>
      )}
    </section>
  );
}
