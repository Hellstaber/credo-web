"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { DEPOSITS, type DepositProduct } from "./data";
import { Calculator } from "./ProductCalculator";
import x from "./Sections.module.css";

/* "**…**" in a checklist line is set in bold */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

/* Line art for each deposit's tile: a safe, a growing stack, an open wallet */
const ICONS: Record<string, ReactNode> = {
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

const TONES = { positive: x.tonePositive, primary: x.tonePrimary, secondary: x.toneSecondary };

/* 8 · Deposits: three columns split by rules — tile, name, who it's for, a checklist and two
   actions. "გამოთვალე" opens the calculator under the row with that deposit selected. */
export default function DepositColumns() {
  const [open, setOpen] = useState<DepositProduct | null>(null);
  const calcRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) calcRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [open]);

  return (
    <section id="deposits" className={x.section} aria-labelledby="deposit-title">
      <div className={x.head}>
        <div>
          <h2 id="deposit-title" className={x.title}>
            ანაბრები
          </h2>
          <p className={x.lead}>აირჩიე, როგორ გინდა დაგროვება — ფიქსირებული ვადით, მზარდი განაკვეთით თუ თავისუფლად.</p>
        </div>
      </div>

      <div className={x.depositCols}>
        {DEPOSITS.map((deposit) => (
          <article key={deposit.id} className={x.depositCol}>
            <div className={`${x.depositTile} ${TONES[deposit.tone]}`} aria-hidden="true">
              <span className={x.depositTileBack} />
              <span className={x.depositTileFront}>
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[deposit.id]}
                </svg>
              </span>
            </div>
            <h3 className={x.depositTitle}>{deposit.title}</h3>
            <p className={x.depositText}>{deposit.text}</p>
            <ul className={x.depositPoints}>
              {deposit.points.map((point) => (
                <li key={point}>
                  <img src="/icons/check.svg" width={20} height={20} alt="" />
                  <span>
                    <Rich text={point} />
                  </span>
                </li>
              ))}
            </ul>
            <div className={x.depositActions}>
              <Button href="#banker" size="medium" aria-label={`გახსენი — ${deposit.title}`}>
                {caps("გახსენი ანაბარი")}
              </Button>
              <Button
                variant="secondary"
                size="medium"
                aria-expanded={open?.id === deposit.id}
                aria-controls="deposit-calculator"
                onClick={() => setOpen(open?.id === deposit.id ? null : deposit)}
              >
                {caps("გამოთვალე")}
              </Button>
            </div>
          </article>
        ))}
      </div>

      {open && (
        <div ref={calcRef} id="deposit-calculator" className={x.depositCalc} role="region" aria-label={`${open.title} — კალკულატორი`}>
          <div className={x.depositCalcHead}>
            <h3 className={x.subTitle}>{open.title} — რამდენს მიიღებ</h3>
            <button type="button" className={x.depositClose} onClick={() => setOpen(null)} aria-label="კალკულატორის დახურვა">
              <img src="/icons/close.svg" width={20} height={20} alt="" />
            </button>
          </div>
          <Calculator key={open.id} kind="deposit" product={open} />
          <p className={x.note}>გაანგარიშება საილუსტრაციოა; ზუსტ პირობებს ანაბრის გახსნისას მიიღებ.</p>
        </div>
      )}
    </section>
  );
}
