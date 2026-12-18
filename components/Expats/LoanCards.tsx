"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LOANS, type LoanProduct } from "./data";
import { Calculator, money, percent } from "./ProductCalculator";
import x from "./Sections.module.css";

/* Line art for each loan: a house, a wallet, a car */
const ICONS: Record<string, ReactNode> = {
  mortgage: (
    <>
      <path d="M7 22 24 9l17 13" />
      <path d="M11 19v20h26V19" />
      <path d="M20 39V28h8v11" />
    </>
  ),
  consumer: (
    <>
      <rect x="7" y="13" width="34" height="24" rx="4" />
      <path d="M7 20h34" />
      <circle cx="31" cy="29" r="3" />
    </>
  ),
  auto: (
    <>
      <path d="M8 30v-5l4-9h24l4 9v5" />
      <path d="M6 30h36v6H6z" />
      <circle cx="14" cy="36" r="3" />
      <circle cx="34" cy="36" r="3" />
    </>
  ),
};

const TONES = { positive: x.tonePositive, primary: x.tonePrimary, secondary: x.toneSecondary };

/* 7 · Loans, kept simple: three framed cards with the rate up front and one action; the
   middle one is raised and set apart, as the wireframe asks. "გამოთვალე" opens the
   calculator under the cards with that loan chosen. */
export default function LoanCards() {
  const [open, setOpen] = useState<LoanProduct | null>(null);
  const calcRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) calcRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [open]);

  return (
    <section id="loans" className={x.section} aria-labelledby="loan-title">
      <h2 id="loan-title" className={x.title}>
        სესხები
      </h2>

      <div className={x.loanCards}>
        {LOANS.map((loan, index) => (
          <article key={loan.id} className={`${x.loanCard} ${TONES[loan.tone]} ${index === 1 ? x.loanCardRaised : ""}`}>
            <span className={x.loanIcon} aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[loan.id]}
              </svg>
            </span>
            <h3 className={x.loanName}>{loan.title}</h3>
            <p className={x.loanLine}>{loan.text}</p>
            <p className={x.loanFigure}>
              <strong>{percent(loan.nominal)}-დან</strong>
              <span>
                {money(loan.min)} – {money(loan.max)} ₾ · {loan.termMax} თვემდე
              </span>
            </p>
            <div className={x.actions}>
              <button
                type="button"
                className={x.calcBtn}
                aria-expanded={open?.id === loan.id}
                aria-controls="loan-calculator"
                onClick={() => setOpen(open?.id === loan.id ? null : loan)}
              >
                გამოთვალე
              </button>
              <a className={x.moreLink} href={loan.href} aria-label={`გაიგე მეტი — ${loan.title}`}>
                გაიგე მეტი
              </a>
            </div>
          </article>
        ))}
      </div>

      {open && (
        <div ref={calcRef} id="loan-calculator" className={x.depositCalc} role="region" aria-label={`${open.title} — კალკულატორი`}>
          <div className={x.depositCalcHead}>
            <h3 className={x.subTitle}>{open.title} — ყოველთვიური შენატანი</h3>
            <button type="button" className={x.depositClose} onClick={() => setOpen(null)} aria-label="კალკულატორის დახურვა">
              <img src="/icons/close.svg" width={20} height={20} alt="" />
            </button>
          </div>
          <Calculator key={open.id} kind="loan" product={open} />
          <p className={x.note}>გაანგარიშება საილუსტრაციოა; ზუსტ პირობებს განაცხადის შემდეგ მიიღებ.</p>
        </div>
      )}
    </section>
  );
}
