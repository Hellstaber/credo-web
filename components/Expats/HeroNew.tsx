import Image from "next/image";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { Arrows, Lockup } from "./Expats";
import { HERO_CAMPAIGN, VIDEO_CALL_HREF } from "./data";
import h from "./HeroNew.module.css";

/* Hero, version 2 (wireframe block 1): title, short lead, two actions and under them a one-line
   campaign strip — icon, deadline and one phrase with the price — that the CMS swaps. */
export default function ExpatsHeroNew() {
  return (
    <section className={h.wrap} aria-labelledby="expats-title">
      <div className={h.hero}>
        <div className={h.copy}>
          <Lockup />
          <h1 id="expats-title" className={h.title}>
            კრედო ექსპატებისთვის
          </h1>
          <p className={h.lead}>
            საბანკო მომსახურება საქართველოში მცხოვრები უცხო ქვეყნის მოქალაქეებისთვის — ვიდეოზარით, ექსპატ
            სერვისცენტრებში და Mycredo-ში.
          </p>
          <div className={h.actions}>
            <Button href="#offers" size="medium" aria-label="ნახე მიმდინარე შეთავაზებები">
              {caps("ნახე შეთავაზებები")}
            </Button>
            <Button href={VIDEO_CALL_HREF} variant="secondary" size="medium" aria-label="საბანკო მომსახურება ვიდეოზარით">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
              </svg>
              {caps("ვიდეობანკი")}
            </Button>
          </div>
          <a className={h.campaign} href={HERO_CAMPAIGN.href}>
            <span className={h.campaignIcon} aria-hidden="true">
              %
            </span>
            <span className={h.campaignDeadline}>{HERO_CAMPAIGN.deadline}</span>
            <span className={h.campaignText}>{HERO_CAMPAIGN.text}</span>
            <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
          </a>
        </div>

        <div className={h.media}>
          <div className={h.photo}>
            <Image src="/images/expats/offer-videobank.png" alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className={h.cover} priority />
          </div>
          {/* The EXP mark's exchange arrows, turning slowly at the photo's corner */}
          <span className={h.mark} aria-hidden="true">
            <Arrows className={h.markArrows} />
          </span>
        </div>
      </div>
    </section>
  );
}
