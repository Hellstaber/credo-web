"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Button from "@/components/Button/Button";
import { CURRENCIES, EXCHANGE_RATES, convert, type CurrencyCode } from "@/data/exchange-rates";
import { caps } from "@/lib/caps";
import styles from "./Calculator.module.css";

type Mode = "loan" | "deposit" | "exchange";
type ProductMode = Exclude<Mode, "exchange">;

export type CalculatorProduct = {
  id: string;
  label: string;
  /** Illustrative annual rate */
  rate: number;
  min?: number;
  max?: number;
  /** Terms in months */
  terms?: number[];
  /** Deposits paid out once, at the end: the annual rate of each term. The interest is then simple, not compounded */
  rateByTerm?: Record<number, number>;
  /** Where the button under the result leads */
  href?: string;
};

const MIN_AMOUNT = 1500;
const MAX_AMOUNT = 80000;
const TERMS = [6, 12, 24, 36, 48];

// Illustrative annual rates (loan rates match the design's 22% example; deposit as in Credo-web-variants)
const DEFAULT_PRODUCTS: Record<ProductMode, CalculatorProduct[]> = {
  loan: [
    { id: "consumer", label: "სამომხმარებლო სესხი", rate: 0.22 },
    { id: "auto", label: "ავტო სესხი", rate: 0.18 },
  ],
  deposit: [{ id: "term", label: "ვადიანი ანაბარი", rate: 0.08 }],
};

const TAB_LABELS: Record<Mode, string> = {
  loan: "სესხი",
  deposit: "ანაბარი",
  exchange: "ვალუტა",
};

const COPY = {
  loan: {
    product: "აირჩიე სესხი",
    amount: "სესხის თანხა",
    term: "სესხის ვადა",
    result: "ყოველთვიური შენატანი",
    total: "სულ გადასახდელი",
    // CAPS button style is written in Mtavruli (see Button.module.css)
    cta: "ᲛᲝᲘᲗᲮᲝᲕᲔ ᲡᲔᲡᲮᲘ",
    ctaLabel: "მოითხოვე სესხი",
  },
  deposit: {
    product: "აირჩიე ანაბარი",
    amount: "ანაბრის თანხა",
    term: "ანაბრის ვადა",
    result: "ვადის ბოლოს მიიღებ",
    total: "საპროცენტო სარგებელი",
    cta: "ᲒᲐᲮᲡᲔᲜᲘ ᲐᲜᲐᲑᲐᲠᲘ",
    ctaLabel: "გახსენი ანაბარი",
  },
};

const SYMBOLS: Record<CurrencyCode, string> = { GEL: "₾", USD: "$", EUR: "€", GBP: "£" };

// "1 867.61" — space-grouped thousands, as in the design
const formatMoney = (value: number, decimals = 2) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    .format(value)
    .replace(/,/g, " ");

const limitsOf = (p: CalculatorProduct) => ({
  min: p.min ?? MIN_AMOUNT,
  max: p.max ?? MAX_AMOUNT,
  terms: p.terms ?? (p.rateByTerm ? Object.keys(p.rateByTerm).map(Number) : TERMS),
});

const defaultTerm = (terms: number[]) => (terms.includes(24) ? 24 : terms[Math.min(1, terms.length - 1)]);

/** "#calculator/loan/mortgage" opens the loan tab with the mortgage selected */
const HASH = /^#calculator\/(loan|deposit|exchange)(?:\/([\w-]+))?$/;

type CalculatorProps = {
  /** Loans page variant: no სესხი/ანაბარი tabs */
  loanOnly?: boolean;
  /** Tabs to show, in order; defaults to სესხი and ანაბარი */
  modes?: Mode[];
  /** Products per tab; defaults to the site-wide examples */
  products?: Partial<Record<ProductMode, CalculatorProduct[]>>;
  /** Product page variant: values read "… - დან", no total row, 36px heading */
  startingFrom?: boolean;
  note?: string;
  /** 36px heading (Headline 2) without the product-page values; defaults to on for startingFrom */
  smallHeading?: boolean;
};

const DEFAULT_NOTE = "სესხის ზუსტი პირობები განისაზღვრება ჯამური შემოსავლებისა და ვალდებულებების ანალიზის შემდგომ";

export default function Calculator({
  loanOnly = false,
  modes: modesProp,
  products: productsProp,
  startingFrom = false,
  note = DEFAULT_NOTE,
  smallHeading = startingFrom,
}: CalculatorProps) {
  const modes: Mode[] = modesProp ?? (loanOnly ? ["loan"] : ["loan", "deposit"]);
  const catalog: Record<ProductMode, CalculatorProduct[]> = {
    loan: productsProp?.loan ?? DEFAULT_PRODUCTS.loan,
    deposit: productsProp?.deposit ?? DEFAULT_PRODUCTS.deposit,
  };

  const from = startingFrom ? " - დან" : "";
  const [mode, setMode] = useState<Mode>(modes[0]);
  const initial = catalog[modes[0] === "deposit" ? "deposit" : "loan"][0];
  const [productId, setProductId] = useState(initial.id);
  // The design shows 1 500 ₾ over 24 months; a product with other limits starts at its own minimum and term
  const [amountInput, setAmountInput] = useState(() => {
    const { min, max } = limitsOf(initial);
    return String(1500 >= min && 1500 <= max ? 1500 : min);
  });
  const [term, setTerm] = useState(() => defaultTerm(limitsOf(initial).terms));
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>("EUR");
  const [toCurrency, setToCurrency] = useState<CurrencyCode>("GEL");
  const sectionRef = useRef<HTMLElement>(null);
  const ids = useId();

  const productMode: ProductMode = mode === "deposit" ? "deposit" : "loan";
  const copy = COPY[productMode];
  const products = catalog[productMode];
  const product = products.find((p) => p.id === productId) ?? products[0];
  const { min, max, terms } = limitsOf(product);
  const amount = Number(amountInput);
  const valid = mode === "exchange" ? amount > 0 : amount >= min && amount <= max;

  const rate = product.rateByTerm?.[term] ?? product.rate;
  const monthlyRate = rate / 12;
  const payment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term));
  const maturity = product.rateByTerm ? amount * (1 + monthlyRate * term) : amount * Math.pow(1 + monthlyRate, term);
  const headline = mode === "loan" ? payment : maturity;
  const total = mode === "loan" ? payment * term : maturity - amount;
  const exchanged = convert(amount, fromCurrency, toCurrency);

  /* Switch tab and product; the amount and term are kept when the new product allows them */
  const select = useCallback(
    (nextMode: Mode, nextProductId?: string) => {
      setMode(nextMode);
      if (nextMode === "exchange") return;
      const list = catalog[nextMode];
      const next = list.find((p) => p.id === nextProductId) ?? list[0];
      const limits = limitsOf(next);
      setProductId(next.id);
      setAmountInput((current) => {
        const value = Number(current);
        return value >= limits.min && value <= limits.max ? current : String(Math.max(limits.min, 1));
      });
      setTerm((current) => (limits.terms.includes(current) ? current : defaultTerm(limits.terms)));
    },
    // catalog only changes with the page's props
    [productsProp],
  );

  /* Product cards elsewhere on the page link here with "#calculator/<tab>/<product>" */
  useEffect(() => {
    const open = (hash: string) => {
      const match = hash.match(HASH);
      if (!match || !modes.includes(match[1] as Mode)) return;
      select(match[1] as Mode, match[2]);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    open(window.location.hash);
    const onHashChange = () => open(window.location.hash);
    // A click on the same link again doesn't change the hash, so catch the click too
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href^='#calculator/']");
      if (link) open(link.getAttribute("href")!);
    };
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, [select]);

  const amountField = (label: string, hint?: string) => (
    <div className={styles.field}>
      <label htmlFor={`${ids}-amount`} className={styles.label}>
        {label}
      </label>
      <div className={styles.inputField}>
        <div className={styles.control}>
          <input
            id={`${ids}-amount`}
            className={styles.input}
            inputMode="numeric"
            autoComplete="off"
            value={amountInput ? Number(amountInput).toLocaleString("en-US") : ""}
            onChange={(e) => setAmountInput(e.target.value.replace(/\D/g, "").slice(0, 7))}
            aria-invalid={!valid}
            aria-describedby={hint ? `${ids}-amount-hint` : undefined}
          />
        </div>
        {hint && (
          <p id={`${ids}-amount-hint`} className={`${styles.hint} ${valid ? "" : styles.hintError}`}>
            {hint}
          </p>
        )}
      </div>
    </div>
  );

  const selectField = (id: string, label: string, value: string, onChange: (value: string) => void, options: [string, string][]) => (
    <div className={styles.field}>
      <label htmlFor={`${ids}-${id}`} className={styles.label}>
        {label}
      </label>
      <div className={styles.control}>
        <select id={`${ids}-${id}`} className={styles.input} value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map(([optionValue, optionLabel]) => (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          ))}
        </select>
        <img className={styles.chevron} src="/icons/keyboard-arrow-down.svg" width={20} height={20} alt="" />
      </div>
    </div>
  );

  const divider = (
    <div className={styles.divider} aria-hidden="true">
      <img src="/icons/divider-line.svg" width={344} height={1} alt="" />
    </div>
  );

  const currencyOptions = CURRENCIES.map((code): [string, string] => [code, `${code} ${SYMBOLS[code]}`]);
  const unitRate = (() => {
    const foreign = fromCurrency === "GEL" ? toCurrency : fromCurrency;
    if (foreign === "GEL") return "-";
    const rate = EXCHANGE_RATES.find((r) => r.code === foreign)!.mycredo;
    return `1 ${foreign} = ${(fromCurrency === "GEL" ? rate.sell : rate.buy).toFixed(4)} ₾`;
  })();

  return (
    <section ref={sectionRef} className={styles.section} id="calculator" aria-labelledby={`${ids}-title`}>
      <h2 id={`${ids}-title`} className={`${styles.heading} ${smallHeading ? styles.headingSmall : ""}`}>
        გამოთვალე მარტივად
      </h2>

      {modes.length > 1 && (
        <div className={styles.tabs} role="tablist" aria-label="კალკულატორი">
          {modes.map((id) => (
            <button
              key={id}
              role="tab"
              aria-selected={mode === id}
              className={`${styles.tab} ${mode === id ? styles.tabActive : ""}`}
              onClick={() => select(id)}
            >
              {TAB_LABELS[id]}
            </button>
          ))}
        </div>
      )}

      {mode === "exchange" ? (
        <div className={styles.box}>
          <div className={styles.form}>
            {selectField("from", "გასაცვლელი ვალუტა", fromCurrency, (v) => setFromCurrency(v as CurrencyCode), currencyOptions)}
            {amountField("გადასაცვლელი თანხა")}
            {selectField("to", "მისაღები ვალუტა", toCurrency, (v) => setToCurrency(v as CurrencyCode), currencyOptions)}
            {divider}
          </div>

          <div className={styles.results} aria-live="polite">
            <div className={styles.headline}>
              <p className={styles.headlineLabel}>მიიღებ</p>
              <p className={styles.headlineValue}>
                {valid ? `${formatMoney(exchanged)} ${SYMBOLS[toCurrency]}` : `- ${SYMBOLS[toCurrency]}`}
              </p>
            </div>
            <dl className={styles.details}>
              <div className={styles.detailsRow}>
                <div className={styles.detail}>
                  <dt>გადასაცვლელი თანხა</dt>
                  <dd>{valid ? `${formatMoney(amount, 0)} ${SYMBOLS[fromCurrency]}` : "-"}</dd>
                </div>
                <div className={styles.detail}>
                  <dt>კურსი (Mycredo)</dt>
                  <dd>{unitRate}</dd>
                </div>
              </div>
            </dl>
            <p className={styles.note}>გაანგარიშება საილუსტრაციოა; ფილიალში კურსი შეიძლება განსხვავდებოდეს.</p>
            <Button variant="primary" size="medium" className={styles.cta} disabled={!valid} aria-label="გადაცვალე Mycredo-ში">
              {caps("გადაცვალე Mycredo-ში")}
            </Button>
          </div>
        </div>
      ) : (
        <div className={styles.box}>
          <div className={styles.form}>
            {selectField(
              "product",
              copy.product,
              product.id,
              (v) => select(productMode, v),
              products.map((p): [string, string] => [p.id, p.label]),
            )}
            {amountField(
              copy.amount,
              Number.isFinite(max)
                ? `მინ. ${min.toLocaleString("en-US")} და მაქს. ${max.toLocaleString("en-US")} ₾`
                : `მინ. ${min.toLocaleString("en-US")} ₾`,
            )}
            {selectField(
              "term",
              "ვადა",
              String(term),
              (v) => setTerm(Number(v)),
              terms.map((n): [string, string] => [String(n), `${n} თვე`]),
            )}
            {divider}
          </div>

          <div className={styles.results} aria-live="polite">
            <div className={styles.headline}>
              <p className={styles.headlineLabel}>{copy.result}</p>
              <p className={styles.headlineValue}>{valid ? `${formatMoney(headline)} ₾${from}` : "- ₾"}</p>
            </div>

            <dl className={styles.details}>
              <div className={styles.detailsRow}>
                <div className={styles.detail}>
                  <dt>{copy.amount}</dt>
                  <dd>{valid ? `${formatMoney(amount, 0)} ₾${from}` : "-"}</dd>
                </div>
                <div className={styles.detail}>
                  <dt>{copy.term}</dt>
                  <dd>{term} თვე</dd>
                </div>
              </div>
              <div className={styles.detailsRow}>
                <div className={styles.detail}>
                  <dt>წლიური განაკვეთი (საილუსტრ.)</dt>
                  <dd>
                    {Number((rate * 100).toFixed(2))}%{from}
                  </dd>
                </div>
                {!startingFrom && (
                  <div className={styles.detail}>
                    <dt>{copy.total}</dt>
                    <dd>{valid ? `${formatMoney(total)} ₾` : "-"}</dd>
                  </div>
                )}
              </div>
            </dl>

            {mode === "loan" && <p className={styles.note}>{note}</p>}

            {product.href && valid ? (
              <Button
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="medium"
                className={styles.cta}
                aria-label={copy.ctaLabel}
              >
                {copy.cta}
              </Button>
            ) : (
              <Button variant="primary" size="medium" className={styles.cta} disabled={!valid} aria-label={copy.ctaLabel}>
                {copy.cta}
              </Button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
