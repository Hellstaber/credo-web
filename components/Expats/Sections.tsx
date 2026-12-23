import Image from "next/image";
import StoreButtons from "@/components/StoreButtons/StoreButtons";
import { MYCREDO, PRODUCTS, SERVICES, SERVICES_HREF } from "./data";
import x from "./Sections.module.css";
import l from "./ProductsList.module.css";
import ProductIcon from "./ProductIcon";

const CORNERS = ["tl", "tr", "bl", "br"] as const;

/* 6 · Products & services in Credo-website's Swiss grid: four across, hairlines that run past the grid, a plus on
   every crossing; a cell is its whole link, tinted with four corner marks on hover */
export function ProductsServices() {
  return (
    <section id="products" className={x.section} aria-labelledby="products-title">
      <div className={`${x.head} ${l.head}`}>
        <h2 id="products-title" className={x.title}>
          პროდუქტები და სერვისები
        </h2>
        <a className={x.more} href={SERVICES_HREF}>
          ყველა სერვისი
          <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
        </a>
      </div>
      <div className={l.frame}>
        <div className={l.stubs} data-side="top" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <ul className={l.grid}>
          {[...PRODUCTS, ...SERVICES].map((item) => (
            <li key={item.title}>
              <a className={l.cell} href={item.href}>
                <ProductIcon kind={item.icon} className={l.icon} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {CORNERS.map((at) => (
                  <i key={at} className={l.corner} data-corner={at} aria-hidden="true" />
                ))}
              </a>
            </li>
          ))}
        </ul>
        <div className={l.stubs} data-side="bottom" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  );
}

/* 9 · Download Mycredo: grey banner, QR on desktop only, phone photo on the right */
export function DownloadMycredo({ text = MYCREDO.text }: { text?: string }) {
  return (
    <section id="mycredo" className={x.section} aria-labelledby="mycredo-title">
      <div className={x.mycredo}>
        <div className={x.mycredoCopy}>
          <h2 id="mycredo-title" className={x.title}>
            {MYCREDO.title}
          </h2>
          <p className={x.lead}>{text}</p>
          <div className={x.mycredoGet}>
            <div className={x.qr}>
              <img src="/icons/qr-code.svg" width={88} height={88} alt="QR კოდი აპლიკაციის ჩამოსატვირთად" />
            </div>
            <StoreButtons />
          </div>
        </div>
        <div className={x.mycredoPhone}>
          <Image src="/images/expats/mobile-phone.png" alt="" fill sizes="(max-width: 1024px) 80vw, 420px" className={x.contain} />
        </div>
      </div>
    </section>
  );
}
