"use client";

import { useState, type ReactNode } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { LOANS } from "./data";
import { Calculator, money, percent } from "./ProductCalculator";
import x from "./Sections.module.css";

/* Line art for each loan's round tile: a house, a wallet with a coin, a car */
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
      <path d="M13 24h22" />
    </>
  ),
};

const TONES = { positive: x.tonePositive, primary: x.tonePrimary, secondary: x.toneSecondary };

/* 7 · Loans: rows split by rules — the deposits' language turned on its side. A round tile,
   what the loan is for, its three key figures at a glance and the actions; "გამოთვალე"
   opens the calculator right under its row. */
export default function LoanRows() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="loans" className={x.section} aria-labelledby="loan-title">
      <div className={x.head}>
        <div>
          <h2 id="loan-title" className={x.title}>
            სესხები
          </h2>
          <p className={x.lead}>შეადარე სესხები ერთი შეხედვით და გამოთვალე ყოველთვიური შენატანი.</p>
        </div>
      </div>

      <ul className={x.loanRows}>
        {LOANS.map((loan) => {
          const isOpen = open === loan.id;
          return (
            <li key={loan.id} className={`${x.loanRow} ${isOpen ? x.loanRowOpen : ""}`}>
              <div className={x.loanMain}>
                <div className={`${x.loanTile} ${TONES[loan.tone]}`} aria-hidden="true">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[loan.id]}
                  </svg>
                </div>
                <div className={x.loanCopy}>
                  <h3 className={x.loanTitle}>
                    {loan.title}
                    {loan.tag && <span className={x.tag}>{loan.tag}</span>}
                  </h3>
                  <p className={x.loanText}>{loan.text}</p>
                </div>
                <dl className={x.loanStats}>
                  <div>
                    <dt>თანხა</dt>
                    <dd>
                      {money(loan.min)} – {money(loan.max)} ₾
                    </dd>
                  </div>
                  <div>
                    <dt>ვადა</dt>
                    <dd>{loan.termMax} თვემდე</dd>
                  </div>
                  <div>
                    <dt>განაკვეთი</dt>
                    <dd className={x.loanRate}>{percent(loan.nominal)}-დან</dd>
                    <span className={x.loanEffective}>ეფექტური {percent(loan.effective)}-დან</span>
                  </div>
                </dl>
                <div className={x.loanActions}>
                  <Button href="#banker" size="medium" aria-label={`მოითხოვე — ${loan.title}`}>
                    {caps("მოითხოვე")}
                  </Button>
                  <Button
                    variant="secondary"
                    size="medium"
                    aria-expanded={isOpen}
                    aria-controls={`loan-calc-${loan.id}`}
                    onClick={() => setOpen(isOpen ? null : loan.id)}
                  >
                    {caps(isOpen ? "დახურვა" : "გამოთვალე")}
                  </Button>
                </div>
              </div>
              {isOpen && (
                <div id={`loan-calc-${loan.id}`} className={x.loanCalc} role="region" aria-label={`${loan.title} — კალკულატორი`}>
                  <Calculator kind="loan" product={loan} />
                  <p className={x.note}>გაანგარიშება საილუსტრაციოა; ზუსტ პირობებს განაცხადის შემდეგ მიიღებ.</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
