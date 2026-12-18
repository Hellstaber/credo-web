"use client";

import { useState, type ReactNode } from "react";
import { LOANS } from "./data";
import { money, percent } from "./ProductCalculator";
import CalcWindow, { type CalcTarget } from "./CalcWindow";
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
  const [open, setOpen] = useState<(CalcTarget & { at: number }) | null>(null);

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
                aria-haspopup="dialog"
                onClick={() => setOpen({ kind: "loan", product: loan, at: Date.now() })}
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

      <CalcWindow target={open} onClose={() => setOpen(null)} />
    </section>
  );
}
