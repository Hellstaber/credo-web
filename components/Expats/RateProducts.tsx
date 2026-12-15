"use client";

import { useId, useState } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { DEPOSITS, LOANS, type DepositProduct, type LoanProduct } from "./data";
import x from "./Sections.module.css";

type Kind = "loan" | "deposit";
type Product = LoanProduct | DepositProduct;

const money = (value: number, decimals = 0) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value).replace(/,/g, " ");

const percent = (rate: number) => `${(rate * 100).toFixed(1).replace(/\.0$/, "")}%`;

const SYMBOL: Record<string, string> = { GEL: "₾", USD: "$", EUR: "€", GBP: "£" };

const COPY = {
  loan: { title: "სესხები", lead: "აირჩიე სესხი და მაშინვე ნახე სავარაუდო ყოველთვიური შენატანი.", cta: "მოითხოვე სესხი" },
  deposit: { title: "ანაბრები", lead: "აირჩიე ანაბარი და ნახე, რამდენს მიიღებ ვადის ბოლოს.", cta: "გახსენი ანაბარი" },
};

/* The product's headline figure: a loan's starting rate, a deposit's top rate */
const headline = (kind: Kind, product: Product) =>
  kind === "loan" ? `${percent((product as LoanProduct).nominal)}-დან` : `${percent((product as DepositProduct).rate)}-მდე`;

const subline = (kind: Kind, product: Product) => {
  if (kind === "loan") {
    const loan = product as LoanProduct;
    return `${money(loan.min)} – ${money(loan.max)} ₾`;
  }
  const deposit = product as DepositProduct;
  return deposit.min ? `მინ. ${money(deposit.min)} ₾` : "მინიმალური თანხის გარეშე";
};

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

/* 7 · Loans and 8 · Deposits: a short list to pick from, and one product in focus with its
   terms, an always-open calculator and the next step */
export default function RateProducts({ kind }: { kind: Kind }) {
  const products: Product[] = kind === "loan" ? LOANS : DEPOSITS;
  // Open on the product the bank highlights (a tagged loan), otherwise the first
  const [selectedId, setSelectedId] = useState(() => (products.find((p) => "tag" in p && p.tag === "პოპულარული") ?? products[0]).id);
  const selected = products.find((p) => p.id === selectedId) ?? products[0];
  const copy = COPY[kind];
  const sectionId = kind === "loan" ? "loans" : "deposits";

  const facts: [string, string][] =
    kind === "loan"
      ? [
          ["თანხა", subline(kind, selected)],
          ["ვადა", `${selected.termMax} თვემდე`],
          ["ნომინალური", `${percent((selected as LoanProduct).nominal)}-დან`],
          ["ეფექტური", `${percent((selected as LoanProduct).effective)}-დან`],
        ]
      : [
          ["მინ. თანხა", (selected as DepositProduct).min ? `${money((selected as DepositProduct).min)} ₾` : "არ არის"],
          ["ვადა", `${selected.termMin}–${selected.termMax} თვე`],
          ["ვალუტა", selected.currencies.join(" · ")],
          ["სარგებლის მიღება", (selected as DepositProduct).payout],
        ];

  return (
    <section id={sectionId} className={x.section} aria-labelledby={`${kind}-title`}>
      <div className={x.head}>
        <div>
          <h2 id={`${kind}-title`} className={x.title}>
            {copy.title}
          </h2>
          <p className={x.lead}>{copy.lead}</p>
        </div>
      </div>

      <div className={x.picker}>
        <div className={x.pickList} role="tablist" aria-label={copy.title} aria-orientation="vertical">
          {products.map((product) => {
            const on = product.id === selected.id;
            const tag = "tag" in product ? product.tag : undefined;
            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                id={`${sectionId}-tab-${product.id}`}
                aria-selected={on}
                aria-controls={`${sectionId}-panel`}
                className={`${x.pickItem} ${on ? x.pickItemOn : ""}`}
                onClick={() => setSelectedId(product.id)}
              >
                <span className={x.pickName}>
                  {product.title}
                  {tag && <span className={x.tag}>{tag}</span>}
                </span>
                <span className={x.pickSub}>{subline(kind, product)}</span>
                <span className={x.pickFigure}>{headline(kind, product)}</span>
              </button>
            );
          })}
        </div>

        <div id={`${sectionId}-panel`} role="tabpanel" aria-labelledby={`${sectionId}-tab-${selected.id}`} className={x.pickPanel}>
          <div className={x.pickPanelHead}>
            <div>
              <h3 className={x.pickPanelTitle}>{selected.title}</h3>
              <p className={x.pickPanelFigure}>
                წლიური განაკვეთი{" "}
                <strong>{headline(kind, selected)}</strong>
              </p>
            </div>
          </div>
          <dl className={x.pickFacts}>
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {/* Keyed by product so the sliders start fresh for each one */}
          <Calculator key={selected.id} kind={kind} product={selected} />
          <div className={x.pickActions}>
            <Button href="#banker" size="medium" aria-label={copy.cta}>
              {caps(copy.cta)}
            </Button>
            <a className={x.more} href="#">
              სრული პირობები
              <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
            </a>
          </div>
          <p className={x.note}>გაანგარიშება საილუსტრაციოა; ზუსტ პირობებს განაცხადის შემდეგ მიიღებ.</p>
        </div>
      </div>
    </section>
  );
}
