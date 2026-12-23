import ProductColumn from "@/components/Expats/ProductColumn";
import l from "@/components/Expats/LoansDeposits.module.css";
import x from "@/components/Expats/Sections.module.css";
import { DEPOSITS, MYCREDO_HREF } from "./data";
import styles from "./Deposits.module.css";

/* 2 · All seven deposits in the expats page's columns, three to a row. "გამოთვალე" opens the calculator below with
   that deposit picked. */
export default function DepositTypes() {
  return (
    <section id="deposits" className={x.section} aria-labelledby="deposits-title">
      <h2 id="deposits-title" className={x.title}>
        ანაბრის ტიპები
      </h2>
      <div className={styles.grid}>
        {DEPOSITS.map((item) => (
          <ProductColumn key={item.id} item={item}>
            {item.calc ? (
              <a className={`${l.calcBtn} ${styles.pill}`} href={`#calculator/${item.id}`} aria-label={`გამოთვალე - ${item.title}`}>
                გამოთვალე
              </a>
            ) : (
              <a className={`${l.calcBtn} ${styles.pill}`} href={MYCREDO_HREF} target="_blank" rel="noopener noreferrer" aria-label={`გახსენი აპში - ${item.title}`}>
                გახსენი აპში
              </a>
            )}
          </ProductColumn>
        ))}
      </div>
    </section>
  );
}
