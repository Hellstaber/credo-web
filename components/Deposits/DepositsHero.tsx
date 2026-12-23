import Image from "next/image";
import Button from "@/components/Button/Button";
import { Arrows } from "@/components/Expats/Expats";
import h from "@/components/Expats/Expats.module.css";
import { caps } from "@/lib/caps";
import styles from "./Deposits.module.css";

/* 1 · The expats lens hero: the same faint carpet and turning arrows, with a photo in the lens. Its one action goes to
   the deposit types below, as each deposit is opened its own way */
export default function DepositsHero() {
  return (
    <section className={h.heroWrap} aria-labelledby="deposits-hero-title">
      <div className={h.lensField} aria-hidden="true">
        <span className={h.lensBase} />
        <span className={h.lensWash} />
        <span className={styles.lensPhoto}>
          <Image src="/images/emigrants/product-deposits.png" alt="" fill sizes="600px" className={styles.photo} priority />
        </span>
        <span className={h.lensRing}>
          <Arrows className={h.fill} />
        </span>
      </div>
      <div className={h.hero}>
        <div className={h.copy}>
          <h1 id="deposits-hero-title" className={`${h.title} ${styles.heroTitle}`}>
            ანაბარი შენი მიზნებისთვის
          </h1>
          <p className={h.lede}>აირჩიე შენზე მორგებული ანაბარი და გაზარდე დანაზოგი კრედო ბანკთან ერთად.</p>
          <div className={h.actions}>
            <Button href="#deposits" size="medium" aria-label="გახსენი ანაბარი">
              {caps("გახსენი ანაბარი")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
