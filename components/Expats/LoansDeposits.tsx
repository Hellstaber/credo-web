"use client";

import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ALL_DEPOSITS_HREF, ALL_LOANS_HREF, DEPOSITS, LOANS } from "./data";
import { money, percent } from "./ProductCalculator";
import CalcWindow, { type CalcTarget } from "./CalcWindow";
import x from "./Sections.module.css";
import l from "./LoansDeposits.module.css";

type Kind = "loan" | "deposit";

/* Line art for each product's tile */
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
  term: (
    <>
      <rect x="6" y="7" width="36" height="32" rx="5" />
      <circle cx="24" cy="23" r="7" />
      <path d="M24 16v3M24 27v3M17 23h3M28 23h3M12 39v3M36 39v3" />
    </>
  ),
  growth: (
    <>
      <path d="M8 40h32" />
      <rect x="11" y="28" width="7" height="12" rx="1.5" />
      <rect x="21" y="20" width="7" height="20" rx="1.5" />
      <rect x="31" y="12" width="7" height="28" rx="1.5" />
      <path d="m10 20 9-7 6 4 11-9" />
      <path d="M31 8h5v5" />
    </>
  ),
  demand: (
    <>
      <path d="M8 14h28a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V14Z" />
      <path d="M8 14l22-6 2 6" />
      <path d="M40 23h-8a3 3 0 0 0 0 6h8" />
      <circle cx="32" cy="26" r="0.8" fill="currentColor" />
    </>
  ),
};

type Column = { id: string; title: string; text: string; figure: string; points: string[]; href: string; target: CalcTarget };

const COLUMNS: Record<Kind, Column[]> = {
  loan: LOANS.map((loan) => ({
    ...loan,
    figure: `${percent(loan.nominal)}-დან`,
    points: [
      `თანხა **${money(loan.min)} – ${money(loan.max)} ₾**`,
      `ვადა **${loan.termMax} თვემდე**`,
      `ეფექტური განაკვეთი **${percent(loan.effective)}-დან**`,
    ],
    target: { kind: "loan", product: loan },
  })),
  deposit: DEPOSITS.map((deposit) => ({
    ...deposit,
    figure: `${percent(deposit.rate)}${deposit.rateUpTo ? "-მდე" : ""}`,
    target: { kind: "deposit", product: deposit },
  })),
};

/* What tells the two apart besides colour: the word on the tab, on the link, and under each big number */
const TABS: { kind: Kind; label: string; all: string; allHref: string; caption: string }[] = [
  { kind: "loan", label: "სესხები", all: "ყველა სესხი", allHref: ALL_LOANS_HREF, caption: "წლიური განაკვეთი" },
  { kind: "deposit", label: "ანაბრები", all: "ყველა ანაბარი", allHref: ALL_DEPOSITS_HREF, caption: "წლიური სარგებელი" },
];

/* "**…**" in a checklist line is set in bold */
function Rich({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}

/* 7 / 8 · Loans and deposits in one block, a switch between them. Both are three columns split by rules: a tile with the
   rate beside it, name, one line, a checklist and two actions. Loans are coral with round tiles, deposits green with square
   ones. Both panels share one grid cell, so the page keeps its height when they change. */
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
            data-kind={tab.kind}
            data-on={tab.kind === kind || undefined}
          >
            {COLUMNS[tab.kind].map((item) => (
              <article key={item.id} className={l.col}>
                <div className={l.top}>
                  <span className={l.tile} aria-hidden="true">
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {ICONS[item.id]}
                    </svg>
                  </span>
                  <p className={l.figure}>
                    <strong>{item.figure}</strong>
                    <span>{tab.caption}</span>
                  </p>
                </div>
                <h3 className={l.name}>{item.title}</h3>
                <p className={l.text}>{item.text}</p>
                <ul className={l.points}>
                  {item.points.map((point) => (
                    <li key={point}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      <span>
                        <Rich text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
                <div className={l.actions}>
                  <button type="button" className={l.calcBtn} aria-haspopup="dialog" onClick={() => setOpen({ ...item.target, at: Date.now() })}>
                    გამოთვალე
                  </button>
                  <a className={l.moreLink} href={item.href} aria-label={`გაიგე მეტი - ${item.title}`}>
                    გაიგე მეტი
                  </a>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>

      <CalcWindow target={open} onClose={() => setOpen(null)} />
    </section>
  );
}
