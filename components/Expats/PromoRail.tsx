"use client";

import { useRef } from "react";
import Image from "next/image";
import { OFFERS_HREF, PROMOTIONS } from "./data";
import x from "./Sections.module.css";

const STATUS = { current: "მიმდინარე", ending: "სრულდება მალე" } as const;

/* 5 · Promotions: a horizontal rail of photo cards with arrows */
export default function PromoRail() {
  const rail = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: direction * ((card?.clientWidth ?? 360) + 16), behavior: "smooth" });
  };

  return (
    <section id="offers" className={x.section} aria-labelledby="offers-title">
      <div className={x.head}>
        <h2 id="offers-title" className={x.title}>
          შეთავაზებები
        </h2>
        <div className={x.railNav}>
          <a className={x.more} href={OFFERS_HREF}>
            ყველა შეთავაზება
            <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
          </a>
          <button type="button" className={x.arrow} onClick={() => scroll(-1)} aria-label="წინა">
            <img src="/icons/arrow-right.svg" width={20} height={20} alt="" style={{ rotate: "180deg" }} />
          </button>
          <button type="button" className={x.arrow} onClick={() => scroll(1)} aria-label="შემდეგი">
            <img src="/icons/arrow-right.svg" width={20} height={20} alt="" />
          </button>
        </div>
      </div>
      <ul ref={rail} className={x.rail}>
        {PROMOTIONS.map((promo) => (
          <li key={promo.title}>
            <article className={x.promo}>
              <div className={x.promoMedia}>
                <Image src={promo.image} alt="" fill sizes="(max-width: 768px) 85vw, 380px" className={x.cover} />
                <span className={`${x.status} ${promo.status === "ending" ? x.statusEnding : x.statusCurrent}`}>
                  {STATUS[promo.status]}
                </span>
              </div>
              <div className={x.promoBody}>
                <p className={x.until}>{promo.until}-მდე</p>
                <h3 className={x.promoTitle}>{promo.title}</h3>
                <p className={x.text}>{promo.text}</p>
                <a className={x.more} href="#">
                  იხილე მეტი
                  <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
                </a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
