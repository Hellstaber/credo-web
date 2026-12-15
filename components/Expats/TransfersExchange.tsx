"use client";

import { useId, useState } from "react";
import { EXCHANGE_RATES, RATES_UPDATED_AT, convert, type CurrencyCode } from "@/data/exchange-rates";
import { TRANSFERS } from "./data";
import x from "./Sections.module.css";

type Direction = "toGel" | "fromGel";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value).replace(/,/g, " ");

// "11.12, 10:00" in Tbilisi time, built by hand so server and browser render the same text
const updatedAt = (() => {
  const [date, time] = RATES_UPDATED_AT.split("T");
  const [, month, day] = date.split("-");
  return `${day}.${month}, ${time.slice(0, 5)}`;
})();

/* 10 · International transfers compared, with rates and a converter where one side is always GEL */
export default function TransfersExchange() {
  const ids = useId();
  const [direction, setDirection] = useState<Direction>("toGel");
  const [code, setCode] = useState<CurrencyCode>("USD");
  const [input, setInput] = useState("1000");
  const amount = Number(input) || 0;
  const from: CurrencyCode = direction === "toGel" ? code : "GEL";
  const to: CurrencyCode = direction === "toGel" ? "GEL" : code;
  const result = convert(amount, from, to);

  return (
    <section id="transfers" className={x.section} aria-labelledby="transfers-title">
      <h2 id="transfers-title" className={x.title}>
        საერთაშორისო გადარიცხვები და ვალუტის გადაცვლა
      </h2>
      <div className={x.transfers}>
        <div className={x.tableWrap}>
          <table className={x.table}>
            <caption className={x.visuallyHidden}>საერთაშორისო გადარიცხვების შედარება</caption>
            <thead>
              <tr>
                <th scope="col">გადარიცხვა</th>
                <th scope="col">ვალუტა</th>
                <th scope="col">საკომისიო</th>
                <th scope="col">ჩარიცხვა</th>
              </tr>
            </thead>
            <tbody>
              {TRANSFERS.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.currencies}</td>
                  <td>{row.fee}</td>
                  <td>{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className={x.exchange} aria-label="ვალუტის კურსები და კონვერტორი">
          <div className={x.exchangeHead}>
            <h3 className={x.subTitle}>ვალუტის კურსი</h3>
            <span className={x.updated}>
              განახლდა <time dateTime={RATES_UPDATED_AT}>{updatedAt}</time>
            </span>
          </div>
          <table className={x.rates}>
            <thead>
              <tr>
                <td />
                <th scope="colgroup" colSpan={2}>
                  Mycredo
                </th>
                <th scope="colgroup" colSpan={2}>
                  ფილიალი
                </th>
              </tr>
              <tr>
                <td />
                <th scope="col">ყიდვა</th>
                <th scope="col">გაყიდვა</th>
                <th scope="col">ყიდვა</th>
                <th scope="col">გაყიდვა</th>
              </tr>
            </thead>
            <tbody>
              {EXCHANGE_RATES.map((rate) => (
                <tr key={rate.code}>
                  <th scope="row">
                    <img src={rate.flag} width={20} height={20} alt="" />
                    {rate.code}
                  </th>
                  <td>{rate.mycredo.buy.toFixed(3)}</td>
                  <td>{rate.mycredo.sell.toFixed(3)}</td>
                  <td>{rate.branch.buy.toFixed(3)}</td>
                  <td>{rate.branch.sell.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={x.converter}>
            <div className={x.chips} role="radiogroup" aria-label="მიმართულება">
              {(
                [
                  ["toGel", "ვყიდი ვალუტას"],
                  ["fromGel", "ვყიდულობ ვალუტას"],
                ] as [Direction, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={direction === id}
                  className={`${x.chip} ${direction === id ? x.chipOn : ""}`}
                  onClick={() => setDirection(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className={x.convertRow}>
              <label className={x.field} htmlFor={`${ids}-amount`}>
                <span>გაცვლი ({from})</span>
                <input
                  id={`${ids}-amount`}
                  className={x.input}
                  inputMode="decimal"
                  value={input}
                  onChange={(e) => setInput(e.target.value.replace(/[^\d.]/g, "").slice(0, 9))}
                />
              </label>
              <label className={x.field} htmlFor={`${ids}-code`}>
                <span>ვალუტა</span>
                <select id={`${ids}-code`} className={x.input} value={code} onChange={(e) => setCode(e.target.value as CurrencyCode)}>
                  {EXCHANGE_RATES.map((rate) => (
                    <option key={rate.code} value={rate.code}>
                      {rate.code}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className={x.convertResult} aria-live="polite">
              მიიღებ <strong>{money(result)} {to}</strong>
              <span>Mycredo-ს კურსით</span>
            </p>
          </div>

          <a className={x.more} href="/rates">
            ყველა ვალუტა
            <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
          </a>
        </aside>
      </div>
    </section>
  );
}
