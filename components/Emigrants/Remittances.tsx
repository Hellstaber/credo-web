"use client";

import { useId, useState } from "react";
import { REMITTANCE_COUNTRIES, REMITTANCE_TERMS_HREF } from "./data";
import styles from "./Emigrants.module.css";
import s from "./Sections.module.css";

type Direction = "send" | "receive";

const TABS: [Direction, string][] = [
  ["send", "გამოგზავნე თანხა საქართველოში"],
  ["receive", "მიიღე გზავნილი"],
];

/* 4 · Remittances: pick a direction and a country to see the systems that work from it */
export default function Remittances() {
  const [direction, setDirection] = useState<Direction>("send");
  const [code, setCode] = useState(REMITTANCE_COUNTRIES[0].code);
  const ids = useId();

  const country = REMITTANCE_COUNTRIES.find((c) => c.code === code)!;
  const inApp = country.systems.filter((system) => system.app);
  const countryLabel = direction === "send" ? "საიდან აგზავნი?" : "საიდან გამოგიგზავნეს?";

  return (
    <section id="remittances" className={s.section} aria-labelledby="emigrant-remittances-title">
      <div className={s.head}>
        <div className={s.headCopy}>
          <h2 id="emigrant-remittances-title" className={styles.sectionTitle}>
            ფულადი გზავნილები
          </h2>
        </div>
        <a className={styles.more} href={REMITTANCE_TERMS_HREF}>
          საკომისიო და პირობები
          <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
        </a>
      </div>

      <div className={s.segmented} role="tablist" aria-label="გზავნილის მიმართულება">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={direction === id}
            className={`${s.segment} ${direction === id ? s.segmentActive : ""}`}
            onClick={() => setDirection(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={s.remitBox} role="tabpanel" aria-live="polite">
        <div className={s.field}>
          <label htmlFor={`${ids}-country`} className={s.label}>
            {countryLabel}
          </label>
          <div className={s.control}>
            <select id={`${ids}-country`} className={s.input} value={code} onChange={(e) => setCode(e.target.value)}>
              {REMITTANCE_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
            <img className={s.chevron} src="/icons/keyboard-arrow-down.svg" width={20} height={20} alt="" />
          </div>
        </div>

        <div className={s.tableWrap}>
          <table className={s.table}>
            <caption className={s.visuallyHidden}>
              {country.name} — ხელმისაწვდომი გზავნილის სისტემები
            </caption>
            <thead>
              <tr>
                <th scope="col">სისტემა</th>
                <th scope="col">ვალუტა</th>
                <th scope="col">{direction === "send" ? "მიმღები მიიღებს" : "მიღების გზა"}</th>
                <th scope="col">Mycredo</th>
              </tr>
            </thead>
            <tbody>
              {country.systems.map((system) => (
                <tr key={system.name}>
                  <th scope="row">{system.name}</th>
                  <td>
                    <span className={s.tags}>
                      {system.currencies.map((currency) => (
                        <span key={currency} className={s.tag}>
                          {currency}
                        </span>
                      ))}
                    </span>
                  </td>
                  <td>{system.methods.join(", ")}</td>
                  <td>{system.app ? <span className={`${s.badge} ${s.badgePositive}`}>აპში</span> : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {direction === "receive" && inApp.length > 0 && (
          <div className={s.callout}>
            <strong>მიიღე გზავნილი Mycredo-ში.</strong> აქედან გამოგზავნილი თანხა პირდაპირ აპში ჩაირიცხება, თუ
            გზავნილი ამ სისტემებითაა: {inApp.map((system) => system.name).join(", ")}.{" "}
            <a href="#mycredo" className={s.inlineLink}>
              როგორ?
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
