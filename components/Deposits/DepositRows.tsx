import Button from "@/components/Button/Button";
import { Rich } from "@/components/Expats/ProductColumn";
import l from "@/components/Expats/LoansDeposits.module.css";
import { caps } from "@/lib/caps";
import DotArt from "./DotArt";
import { MYCREDO_HREF, type Deposit } from "./data";
import styles from "./DepositRows.module.css";

/* The deposits after the first three, one to a row: words and actions on the left, a picture on the right */
export default function DepositRows({ items }: { items: Deposit[] }) {
  return (
    <div className={styles.rows}>
      {items.map((item) => (
        <article key={item.id} className={styles.row} data-tone={item.tone}>
          <div>
            <h3 className={styles.name}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
            <ul className={styles.points}>
              {item.points.map((point) => (
                <li key={point}>
                  <span className={styles.check} aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <span>
                    <Rich text={point} />
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <Button href={MYCREDO_HREF} target="_blank" rel="noopener noreferrer" size="medium" aria-label={`გახსნა - ${item.title}`}>
                {caps("გახსნა")}
              </Button>
              {item.calc && (
                <a className={`${l.calcBtn} ${styles.calc}`} href={`#calculator/${item.id}`} aria-label={`გამოთვალე - ${item.title}`}>
                  გამოთვალე
                </a>
              )}
              <a className={l.moreLink} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`გაიგე მეტი - ${item.title}`}>
                გაიგე მეტი
              </a>
            </div>
          </div>
          <div className={styles.media}>
            <DotArt name={item.id} className={styles.art} />
          </div>
        </article>
      ))}
    </div>
  );
}
