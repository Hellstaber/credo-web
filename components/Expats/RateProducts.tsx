"use client";

import { useEffect, useId, useRef, useState } from "react";
import { DEPOSITS, LOANS, type DepositProduct, type LoanProduct } from "./data";
import x from "./Sections.module.css";

const money = (value: number, decimals = 0) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value).replace(/,/g, " ");

const percent = (rate: number) => `${(rate * 100).toFixed(1).replace(/\.0$/, "")}%`;

const SYMBOL: Record<string, string> = { GEL: "₾", USD: "$", EUR: "€", GBP: "£" };

function CalcIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <rect x="4" y="2.5" width="16" height="19" rx="3" />
      <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
    </svg>
  );
}

/* Amount and term as sliders, currency as chips; one calculator for both kinds */
function Calculator({ kind, product, onClose }: { kind: "loan" | "deposit"; product: LoanProduct | DepositProduct; onClose: () => void }) {
  const ids = useId();
  const ref = useRef<HTMLDivElement>(null);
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

  // Opening from a card scrolls the calculator into view
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [product.id]);

  const rate = isLoan ? loan.nominal : deposit.rate;
  const monthly = rate / 12;
  const payment = (amount * monthly) / (1 - Math.pow(1 + monthly, -term));
  const interest = amount * monthly * term;
  const sym = SYMBOL[currency] ?? currency;

  return (
    <div ref={ref} className={x.calc} role="region" aria-label={`${product.title} — კალკულატორი`}>
      <div className={x.calcHead}>
        <h3 className={x.subTitle}>{product.title} — გამოთვლა</h3>
        <button type="button" className={x.close} onClick={onClose} aria-label="კალკულატორის დახურვა">
          <img src="/icons/close.svg" width={20} height={20} alt="" />
        </button>
      </div>
      <div className={x.calcBody}>
        <div className={x.calcInputs}>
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
          <label className={x.slider} htmlFor={`${ids}-amount`}>
            <span>
              თანხა <strong>{money(amount)} {sym}</strong>
            </span>
            <input id={`${ids}-amount`} type="range" min={min} max={max} step={step} value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            <span className={x.sliderEnds}>
              <span>{money(min)}</span>
              <span>{money(max)}</span>
            </span>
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
            <span className={x.sliderEnds}>
              <span>{product.termMin} თვე</span>
              <span>{product.termMax} თვე</span>
            </span>
          </label>
        </div>
        <dl className={x.calcResult} aria-live="polite">
          {isLoan ? (
            <>
              <div className={x.calcMain}>
                <dt>ყოველთვიური შენატანი</dt>
                <dd>
                  {money(payment, 2)} {sym}
                </dd>
              </div>
              <div>
                <dt>ნომინალური განაკვეთი</dt>
                <dd>{percent(loan.nominal)}</dd>
              </div>
              <div>
                <dt>ეფექტური განაკვეთი</dt>
                <dd>{percent(loan.effective)}</dd>
              </div>
            </>
          ) : (
            <>
              <div className={x.calcMain}>
                <dt>სავარაუდო სარგებელი</dt>
                <dd>
                  {money(interest, 2)} {sym}
                </dd>
              </div>
              <div>
                <dt>ვადის ბოლოს მიიღებ</dt>
                <dd>
                  {money(amount + interest, 2)} {sym}
                </dd>
              </div>
              <div>
                <dt>წლიური განაკვეთი</dt>
                <dd>{percent(deposit.rate)}</dd>
              </div>
            </>
          )}
        </dl>
      </div>
      <p className={x.note}>გაანგარიშება საილუსტრაციოა; ზუსტ პირობებს განაცხადის შემდეგ მიიღებ.</p>
    </div>
  );
}

type RateProductsProps = { kind: "loan" | "deposit" };

/* 7 · Loans and 8 · Deposits: three cards, the middle one raised; "გამოთვალე" opens the
   calculator inside the same section with that product selected */
export default function RateProducts({ kind }: RateProductsProps) {
  const products: (LoanProduct | DepositProduct)[] = kind === "loan" ? LOANS : DEPOSITS;
  const [open, setOpen] = useState<string | null>(null);
  const selected = products.find((p) => p.id === open);
  const title = kind === "loan" ? "სესხები" : "ანაბრები";

  return (
    <section id={kind === "loan" ? "loans" : "deposits"} className={x.section} aria-labelledby={`${kind}-title`}>
      <h2 id={`${kind}-title`} className={x.title}>
        {title}
      </h2>
      <div className={x.rateCards}>
        {products.map((product, index) => {
          const loan = product as LoanProduct;
          const deposit = product as DepositProduct;
          const raised = index === 1;
          return (
            <article key={product.id} className={`${x.rateCard} ${raised ? x.rateCardRaised : ""} ${open === product.id ? x.rateCardOpen : ""}`}>
              {kind === "loan" && loan.tag && <span className={x.tag}>{loan.tag}</span>}
              <h3 className={x.rateTitle}>{product.title}</h3>
              <dl className={x.facts}>
                {kind === "loan" ? (
                  <>
                    <div className={x.factWide}>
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
                      <dt>ნომინალური</dt>
                      <dd>{percent(loan.nominal)}-დან</dd>
                    </div>
                    <div>
                      <dt>ეფექტური</dt>
                      <dd>{percent(loan.effective)}-დან</dd>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={x.factWide}>
                      <dt>წლიური განაკვეთი</dt>
                      <dd className={x.factBig}>{percent(deposit.rate)}-მდე</dd>
                    </div>
                    <div>
                      <dt>მინ. თანხა</dt>
                      <dd>{deposit.min ? `${money(deposit.min)} ₾` : "არ არის"}</dd>
                    </div>
                    <div>
                      <dt>ვადა</dt>
                      <dd>
                        {deposit.termMin}–{deposit.termMax} თვე
                      </dd>
                    </div>
                    <div className={x.factWide}>
                      <dt>ვალუტა</dt>
                      <dd>{deposit.currencies.join(" · ")}</dd>
                    </div>
                    <div className={x.factWide}>
                      <dt>სარგებლის მიღება</dt>
                      <dd>{deposit.payout}</dd>
                    </div>
                  </>
                )}
              </dl>
              <button
                type="button"
                className={x.calcButton}
                aria-expanded={open === product.id}
                onClick={() => setOpen(open === product.id ? null : product.id)}
              >
                <CalcIcon />
                გამოთვალე
              </button>
            </article>
          );
        })}
      </div>
      {selected && <Calculator key={selected.id} kind={kind} product={selected} onClose={() => setOpen(null)} />}
    </section>
  );
}
