"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ALL_DEPOSITS_HREF, ALL_LOANS_HREF, DEPOSITS, LOANS } from "./data";
import { money, percent } from "./ProductCalculator";
import CalcWindow, { type CalcTarget } from "./CalcWindow";
import ProductColumn, { type ProductColumnItem } from "./ProductColumn";
import x from "./Sections.module.css";
import l from "./LoansDeposits.module.css";

type Kind = "loan" | "deposit";

type Column = ProductColumnItem & { target: CalcTarget };

const COLUMNS: Record<Kind, Column[]> = {
  loan: LOANS.map((loan) => ({
    ...loan,
    points: [
      `თანხა **${money(loan.min)} – ${money(loan.max)} ₾**`,
      `**${percent(loan.nominal)}**-დან წლიური განაკვეთი`,
      `ვადა **${loan.termMax} თვემდე**`,
      `ეფექტური განაკვეთი **${percent(loan.effective)}-დან**`,
    ],
    target: { kind: "loan", product: loan },
  })),
  deposit: DEPOSITS.map((deposit) => ({
    ...deposit,
    target: { kind: "deposit", product: deposit },
  })),
};

const TABS: { kind: Kind; label: string; all: string; allHref: string }[] = [
  { kind: "loan", label: "სესხები", all: "ყველა სესხი", allHref: ALL_LOANS_HREF },
  { kind: "deposit", label: "ანაბრები", all: "ყველა ანაბარი", allHref: ALL_DEPOSITS_HREF },
];

/* 7 / 8 · Loans and deposits in one block, a switch between them. Both are three columns split by rules: a tile in the
   product's own colour, name, one line, a checklist and two actions. Both panels share one grid cell, so the page keeps its height when they change. */
export default function LoansDeposits() {
  const [kind, setKind] = useState<Kind>("loan");
  const [open, setOpen] = useState<(CalcTarget & { at: number }) | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const at = TABS.findIndex((tab) => tab.kind === kind);

  // links to #loans and #deposits open their own tab
  useEffect(() => {
    const read = () => {
      if (window.location.hash === "#loans") setKind("loan");
      if (window.location.hash === "#deposits") setKind("deposit");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  function onKeyDown(event: KeyboardEvent) {
    const next = { ArrowLeft: 1 - at, ArrowRight: 1 - at, Home: 0, End: 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setKind(TABS[next].kind);
    tabs.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next].focus();
  }

  return (
    <section id="loans" className={x.section} aria-labelledby="loans-title">
      <div id="deposits" className={l.head}>
        <h2 id="loans-title" className={x.title}>
          სესხები და ანაბრები
        </h2>
        <div className={l.bar}>
          <div ref={tabs} className={l.tabs} role="tablist" aria-labelledby="loans-title" onKeyDown={onKeyDown}>
            <i className={l.thumb} style={{ translate: `${at * 100}% 0` }} aria-hidden="true" />
            {TABS.map((tab) => (
              <button
                key={tab.kind}
                type="button"
                role="tab"
                id={`tab-${tab.kind}`}
                aria-selected={tab.kind === kind}
                aria-controls={`panel-${tab.kind}`}
                tabIndex={tab.kind === kind ? 0 : -1}
                onClick={() => setKind(tab.kind)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <a className={x.more} href={TABS[at].allHref}>
            {TABS[at].all}
            <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
          </a>
        </div>
      </div>

      <div className={l.panels}>
        {TABS.map((tab) => (
          <div
            key={tab.kind}
            id={`panel-${tab.kind}`}
            className={l.panel}
            role="tabpanel"
            aria-labelledby={`tab-${tab.kind}`}
            data-on={tab.kind === kind || undefined}
          >
            {COLUMNS[tab.kind].map((item) => (
              <ProductColumn key={item.id} item={item}>
                <button type="button" className={l.calcBtn} aria-haspopup="dialog" onClick={() => setOpen({ ...item.target, at: Date.now() })}>
                  გამოთვალე
                </button>
              </ProductColumn>
            ))}
          </div>
        ))}
      </div>

      <CalcWindow target={open} onClose={() => setOpen(null)} />
    </section>
  );
}
