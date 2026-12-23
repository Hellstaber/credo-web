import x from "@/components/Expats/Sections.module.css";
import { FAQ } from "./data";
import styles from "./Deposits.module.css";

/* 5 · Questions between hairlines, the title beside them; one open at a time (the shared `name`) */
export default function DepositFaq() {
  return (
    <section id="faq" className={x.section} aria-labelledby="faq-title">
      <div className={styles.faq}>
        <h2 id="faq-title" className={x.title}>
          ხშირად დასმული კითხვები
        </h2>
        <div>
          {FAQ.map((item, i) => (
            <details key={item.question} name="deposit-faq" className={styles.item} open={i === 0}>
              <summary>
                {item.question}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path className={styles.upright} d="M12 5v14" />
                </svg>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
