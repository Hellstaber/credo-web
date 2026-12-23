import Image from "next/image";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import styles from "./Deposits.module.css";

/* 1 · A mist band with one action: to the deposit types below, as each one is opened its own way */
export default function DepositsHero() {
  return (
    <section className={styles.heroWrap} aria-labelledby="deposits-hero-title">
      <div className={styles.hero}>
        <div className={styles.heroRow}>
          <div className={styles.heroCopy}>
            <h1 id="deposits-hero-title" className={styles.heroTitle}>
              ანაბარი შენი მიზნებისთვის
            </h1>
            <p className={styles.heroText}>აირჩიე შენზე მორგებული ანაბარი და გაზარდე დანაზოგი კრედო ბანკთან ერთად.</p>
            <Button href="#deposits" variant="primary" size="medium" className={styles.heroCta} aria-label="გახსენი ანაბარი">
              {caps("გახსენი ანაბარი")}
            </Button>
          </div>
          <div className={styles.heroMedia}>
            <Image src="/images/emigrants/product-deposits.png" alt="" fill sizes="(max-width: 768px) 100vw, 560px" className={styles.heroImage} priority />
          </div>
        </div>
      </div>
    </section>
  );
}
