import { EXCHANGE_RATES, RATES_UPDATED_AT } from "@/data/exchange-rates";
import styles from "./Emigrants.module.css";
import s from "./Sections.module.css";

const formatRate = (value: number) => value.toFixed(4);

const updatedAt = new Intl.DateTimeFormat("ka-GE", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Tbilisi",
}).format(new Date(RATES_UPDATED_AT));

/* 5 · Exchange rates: official rate, then Mycredo and branch prices per currency */
export default function EmigrantRates() {
  return (
    <section id="rates" className={s.section} aria-labelledby="emigrant-rates-title">
      <div className={s.head}>
        <div className={s.headCopy}>
          <h2 id="emigrant-rates-title" className={styles.sectionTitle}>
            ვალუტის კურსები
          </h2>
          <p className={s.lead}>
            განახლდა: <time dateTime={RATES_UPDATED_AT}>{updatedAt}</time> (თბილისის დროით)
          </p>
        </div>
        <a className={styles.more} href="/rates">
          ყველა ვალუტა
          <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
        </a>
      </div>

      <div className={s.grid3}>
        {EXCHANGE_RATES.map((rate) => (
          <article key={rate.code} className={s.rateCard}>
            <div className={s.currency}>
              <img src={rate.flag} width={44} height={44} alt="" />
              <div>
                <h3>{rate.code}</h3>
                <p>{rate.name}</p>
              </div>
            </div>
            <p className={s.official}>
              <span>ოფიციალური კურსი</span>
              <strong>{formatRate(rate.official)} ₾</strong>
            </p>
            <table className={s.rateTable}>
              <thead>
                <tr>
                  <td />
                  <th scope="col">ყიდვა</th>
                  <th scope="col">გაყიდვა</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Mycredo</th>
                  <td>{formatRate(rate.mycredo.buy)}</td>
                  <td>{formatRate(rate.mycredo.sell)}</td>
                </tr>
                <tr>
                  <th scope="row">ფილიალი</th>
                  <td>{formatRate(rate.branch.buy)}</td>
                  <td>{formatRate(rate.branch.sell)}</td>
                </tr>
              </tbody>
            </table>
          </article>
        ))}
      </div>
    </section>
  );
}
