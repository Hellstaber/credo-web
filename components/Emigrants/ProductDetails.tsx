"use client";

import { useMemo, useState } from "react";
import Calculator, { type CalculatorProduct } from "@/components/Calculator/Calculator";
import styles from "./Emigrants.module.css";
import p from "./Product.module.css";

type Tab = "calculator" | "conditions" | "steps";

type ProductDetailsProps = {
  calculator?: { mode: "loan" | "deposit"; product: CalculatorProduct };
  conditions: [string, string][];
  steps: string[];
  termsHref: string;
};

/* Wireframe VARIANT block "კალკულატორი · პირობები · ინსტრუქცია"; the calculator tab only where one exists */
export default function ProductDetails({ calculator, conditions, steps, termsHref }: ProductDetailsProps) {
  const tabs: [Tab, string][] = [
    ...(calculator ? ([["calculator", "კალკულატორი"]] as [Tab, string][]) : []),
    ["conditions", "პირობები"],
    ["steps", "როგორ მივიღო"],
  ];
  const [tab, setTab] = useState<Tab>(tabs[0][0]);
  // Stable across renders: the calculator re-binds its hash listener when this changes
  const calculatorProducts = useMemo(
    () => (calculator ? { [calculator.mode]: [calculator.product] } : undefined),
    [calculator],
  );

  return (
    <section id="details" className={p.section} aria-label="დეტალები">
      <div className={p.tabs} role="tablist" aria-label="დეტალები">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            id={`details-tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`details-panel-${id}`}
            className={`${p.tab} ${tab === id ? p.tabOn : ""}`}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div id={`details-panel-${tab}`} role="tabpanel" aria-labelledby={`details-tab-${tab}`}>
        {tab === "calculator" && calculator && (
          <div className={p.calc}>
            <Calculator
              modes={[calculator.mode]}
              products={calculatorProducts}
              smallHeading
              note="გაანგარიშება საილუსტრაციოა. ზუსტ პირობებს — მათ შორის ეფექტურ საპროცენტო განაკვეთს — განაცხადის შემდეგ მიიღებ."
            />
          </div>
        )}

        {tab === "conditions" && (
          <div className={p.panel}>
            <dl className={p.conditions}>
              {conditions.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <a className={styles.more} href={termsHref}>
              სრული პირობები და ტარიფები
              <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
            </a>
          </div>
        )}

        {tab === "steps" && (
          <div className={p.panel}>
            <ol className={styles.steps}>
              {steps.map((step, index) => (
                <li key={step}>
                  <span className={styles.stepNumber}>{index + 1}</span>
                  <span className={styles.stepText}>
                    <strong>{step}</strong>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
