"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Amount, Answer, Lines, Pick, termLabel } from "@/components/Expats/CalcWindow";
import { money } from "@/components/Expats/ProductCalculator";
import w from "@/components/Expats/CalcWindow.module.css";
import x from "@/components/Expats/Sections.module.css";
import { DEPOSITS } from "./data";
import styles from "./Deposits.module.css";

const PRODUCTS = DEPOSITS.flatMap((d) => (d.calc ? [{ ...d, calc: d.calc }] : []));
const termsOf = (rates: Record<number, number>) => Object.keys(rates).map(Number);
const HASH = /^#calculator\/(\w+)$/;

/* 3 · The expats calculator window laid out on the page: what you type and pick on the left, the answer on the right.
   A link to "#calculator/<deposit>" scrolls here with that deposit picked. */
export default function DepositCalculator() {
  const [id, setId] = useState(PRODUCTS[0].id);
  const [amount, setAmount] = useState(10000);
  const [picked, setMonths] = useState(12);
  const section = useRef<HTMLElement>(null);
  const selectId = useId();

  const product = PRODUCTS.find((p) => p.id === id)!;
  const { min, rates, monthly } = product.calc;
  const terms = termsOf(rates);
  // the picked term stays when the next deposit has it too
  const months = terms.includes(picked) ? picked : terms[0];
  const rate = rates[months];
  const valid = amount >= min;
  const interest = !valid ? 0 : monthly ? amount * ((1 + rate / 12) ** months - 1) : (amount * rate * months) / 12;

  useEffect(() => {
    const open = (hash: string) => {
      const next = PRODUCTS.find((p) => p.id === hash.match(HASH)?.[1]);
      if (!next) return;
      setId(next.id);
      section.current?.scrollIntoView({ block: "start" });
    };
    const onHash = () => open(window.location.hash);
    // a second click on the same link doesn't change the hash
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href^='#calculator/']");
      if (link) open(link.getAttribute("href")!);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <section ref={section} id="calculator" className={x.section} aria-labelledby="calculator-title">
      <h2 id="calculator-title" className={x.title}>
        გამოთვალე მარტივად
      </h2>
      <div className={styles.calc}>
        <div className={styles.ask}>
          <div className={w.field}>
            <label className={w.label} htmlFor={selectId}>
              ანაბარი
            </label>
            <span className={`${w.box} ${styles.select}`}>
              <select id={selectId} value={id} onChange={(e) => setId(e.target.value)}>
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </span>
          </div>
          <div>
            <Amount label="ანაბრის თანხა" symbol="₾" value={amount} onChange={setAmount} />
            <p className={styles.hint} data-error={!valid || undefined} role={valid ? undefined : "alert"}>
              მინიმუმ {money(min)} ₾
            </p>
          </div>
          <Pick label="ვადა" options={terms.map((m) => ({ id: m, label: termLabel(m) }))} value={months} onChange={setMonths} />
        </div>
        <div className={styles.result}>
          <Answer label="სარგებელი" value={money(interest, 2)} symbol="₾" />
          <Lines
            rows={[
              ["წლიური განაკვეთი", `${Number((rate * 100).toFixed(2))}%`],
              ["საშუალოდ თვეში", `${money(interest / months, 2)} ₾`],
              ["ვადის ბოლოს მიიღებ", `${money(valid ? amount + interest : 0, 2)} ₾`, true],
            ]}
          />
          <a className={`${w.cta} ${styles.open}`} href={product.href} target="_blank" rel="noopener noreferrer">
            გახსენი ანაბარი
          </a>
          <p className={styles.note}>გაანგარიშება საილუსტრაციოა.</p>
        </div>
      </div>
    </section>
  );
}
