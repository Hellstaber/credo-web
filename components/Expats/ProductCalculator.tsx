"use client";

import { useId, useState } from "react";
import type { DepositProduct, LoanProduct } from "./data";
import x from "./Sections.module.css";

type Kind = "loan" | "deposit";
type Product = LoanProduct | DepositProduct;

const money = (value: number, decimals = 0) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value).replace(/,/g, " ");

export const percent = (rate: number) => `${(rate * 100).toFixed(1).replace(/\.0$/, "")}%`;

export { money };

const SYMBOL: Record<string, string> = { GEL: "₾", USD: "$", EUR: "€", GBP: "£" };

/* Sliders for amount and term, chips for currency, the result beside them */
export function Calculator({ kind, product }: { kind: Kind; product: Product }) {
  const ids = useId();
  const isLoan = kind === "loan";
  const loan = product as LoanProduct;
  const deposit = product as DepositProduct;
  const min = isLoan ? loan.min : Math.max(deposit.min, 100);
  const max = isLoan ? loan.max : 200000;
  // The slider snaps to min + n × step, so the step has to divide each product's minimum
  const step = isLoan ? (max > 100000 ? 5000 : max > 20000 ? 1000 : 100) : 100;
  const [amount, setAmount] = useState(isLoan ? Math.round((min + max) / 4 / step) * step || min : Math.max(min, 5000));
  // Start mid-range, in whole years (e.g. mortgage 132 months, consumer loan 36)
  const [term, setTerm] = useState(() => {
    const middle = Math.round((product.termMin + product.termMax) / 2 / 12) * 12;
    return Math.min(product.termMax, Math.max(product.termMin, middle || 12));
  });
  const [currency, setCurrency] = useState(product.currencies[0]);

  const rate = isLoan ? loan.nominal : deposit.rate;
  const monthly = rate / 12;
  const payment = (amount * monthly) / (1 - Math.pow(1 + monthly, -term));
  const interest = amount * monthly * term;
  const sym = SYMBOL[currency] ?? currency;

  return (
    <div className={x.pickCalc}>
      <div className={x.calcInputs}>
        {product.currencies.length > 1 && (
          <div className={x.chips} role="radiogroup" aria-label="ვალუტა">
            {product.currencies.map((code) => (
              <button
                key={code}
                type="button"
                role="radio"
                aria-checked={currency === code}
                className={`${x.chip} ${currency === code ? x.chipOn : ""}`}
                onClick={() => setCurrency(code)}
              >
                {code}
              </button>
            ))}
          </div>
        )}
        <label className={x.slider} htmlFor={`${ids}-amount`}>
          <span>
            თანხა <strong>{money(amount)} {sym}</strong>
          </span>
          <input id={`${ids}-amount`} type="range" min={min} max={max} step={step} value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        </label>
        <label className={x.slider} htmlFor={`${ids}-term`}>
          <span>
            ვადა <strong>{term} თვე</strong>
          </span>
          <input
            id={`${ids}-term`}
            type="range"
            min={product.termMin}
            max={product.termMax}
            step={1}
            value={term}
            onChange={(e) => setTerm(Number(e.target.value))}
          />
        </label>
      </div>
      <div className={x.pickResult} aria-live="polite">
        <span>{isLoan ? "ყოველთვიური შენატანი" : "ვადის ბოლოს მიიღებ"}</span>
        <strong>
          {money(isLoan ? payment : amount + interest, 2)} {sym}
        </strong>
        <span className={x.pickResultNote}>
          {isLoan ? `ეფექტური განაკვეთი ${percent(loan.effective)}` : `სარგებელი ${money(interest, 2)} ${sym}`}
        </span>
      </div>
    </div>
  );
}
