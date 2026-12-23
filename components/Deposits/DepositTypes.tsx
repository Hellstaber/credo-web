import ProductColumn from "@/components/Expats/ProductColumn";
import l from "@/components/Expats/LoansDeposits.module.css";
import x from "@/components/Expats/Sections.module.css";
import DepositRows from "./DepositRows";
import { ALL_DEPOSITS_HREF, DEPOSITS, MYCREDO_HREF } from "./data";
import styles from "./Deposits.module.css";

/* The deposits in the expats page's columns: the first three, then the rest one to a row, or (`all`) every one of them in columns
   under the page's own h1. "გამოთვალე" opens the calculator on /deposits with that deposit picked. */
export default function DepositTypes({ all = false }: { all?: boolean }) {
  const Title = all ? "h1" : "h2";
  return (
    <section id="deposits" className={x.section} aria-labelledby="deposits-title">
      <div className={styles.head}>
        <Title id="deposits-title" className={x.title}>
          {all ? "ყველა ანაბარი" : "ანაბრის ტიპები"}
        </Title>
        {!all && (
          <a className={x.more} href={ALL_DEPOSITS_HREF}>
            ყველა ანაბარი
            <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
          </a>
        )}
      </div>
      <div className={styles.grid}>
        {(all ? DEPOSITS : DEPOSITS.slice(0, 3)).map((item) => (
          <ProductColumn key={item.id} item={item}>
            {item.calc ? (
              <a className={`${l.calcBtn} ${styles.pill}`} href={`${all ? "/deposits" : ""}#calculator/${item.id}`} aria-label={`გამოთვალე - ${item.title}`}>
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
      {!all && <DepositRows items={DEPOSITS.slice(3)} />}
    </section>
  );
}
