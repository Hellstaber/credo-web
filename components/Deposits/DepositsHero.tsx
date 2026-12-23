"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button/Button";
import h from "@/components/Expats/Expats.module.css";
import { caps } from "@/lib/caps";
import { createDepositDots } from "@/lib/create-deposit-dots.mjs";
import styles from "./DepositsHero.module.css";

const VARIANTS = ["ზრდა ვადით", "₾ მონეტა", "მზარდი ტალღა"];

/* 1 · White, with the dot picture on the right (lib/create-deposit-dots.mjs). The switch at the bottom picks one of its
   three shapes while the design is being chosen, and keeps the choice in the address as ?hero=1…3. Its one action goes
   to the deposit types below, as each deposit is opened its own way. */
export default function DepositsHero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const picture = useRef<ReturnType<typeof createDepositDots> | null>(null);
  const variant = useRef(0);
  const [picked, setPicked] = useState(0);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    let gone = false;
    const asked = Number(new URLSearchParams(window.location.search).get("hero")) - 1;
    if (VARIANTS[asked]) {
      variant.current = asked;
      setPicked(asked);
    }
    document.fonts
      .load("700 100px Inter", "₾")
      .catch(() => {})
      .then(() => {
        if (!gone && stage.current) picture.current = createDepositDots(stage.current, variant.current);
      });
    // the switch floats over the page only as long as the hero is there
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "-160px 0px 0px" });
    seen.observe(section.current!);
    return () => {
      gone = true;
      seen.disconnect();
      picture.current?.destroy();
      picture.current = null;
    };
  }, []);

  const pick = (kind: number) => {
    variant.current = kind;
    setPicked(kind);
    picture.current?.show(kind);
    const url = new URL(window.location.href);
    url.searchParams.set("hero", String(kind + 1));
    window.history.replaceState(null, "", url);
  };

  return (
    <section
      ref={section}
      className={styles.wrap}
      aria-labelledby="deposits-hero-title"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !stage.current) return;
        const box = stage.current.getBoundingClientRect();
        picture.current?.look(((event.clientX - box.left) / box.width) * 2 - 1, ((event.clientY - box.top) / box.height) * 2 - 1);
      }}
      onPointerLeave={() => picture.current?.look(0, 0)}
    >
      <div ref={stage} className={styles.stage} aria-hidden="true" />
      <div className={styles.hero}>
        <div className={`${h.copy} ${styles.copy}`}>
          <h1 id="deposits-hero-title" className={`${h.title} ${styles.title}`}>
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
      <div className={styles.switch} role="group" aria-label="ჰეროს ვარიანტი" data-off={!inView || undefined}>
        {VARIANTS.map((label, kind) => (
          <button key={label} type="button" aria-pressed={kind === picked} onClick={() => pick(kind)}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
