import Image from "next/image";
import Button from "@/components/Button/Button";
import StoreButtons from "@/components/StoreButtons/StoreButtons";
import { caps } from "@/lib/caps";
import { BUSINESS, COMMUNITY, CONTACTS, MYCREDO, PRODUCTS, SERVICES, SERVICES_HREF } from "./data";
import x from "./Sections.module.css";
import l from "./ProductsList.module.css";
import ProductIcon from "./ProductIcon";

function Arrow() {
  return <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />;
}

const BRAND_ICONS = {
  telegram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M21.4 4.2 2.9 11.3c-1.3.5-1.2 1.3-.2 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.8.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5ZM9.8 14.7l-.4 4-1.4-4.5 10.7-6.8-8.9 7.3Z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.2-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3.1Z" />
    </svg>
  ),
};

/* 2b · Community: Telegram channel and Facebook group, two cards in one row */
export function Community() {
  return (
    <section className={x.communitySection} aria-label="ექსპატების თემი">
      <div className={x.communityRow}>
        {COMMUNITY.map((item) => (
          <article key={item.id} className={`${x.communityCard} ${item.tone === "primary" ? x.communityPrimary : x.communitySecondary}`}>
            <div className={x.communityVisual} aria-hidden="true">
              <span className={x.communityIcon}>{BRAND_ICONS[item.id]}</span>
            </div>
            <div className={x.communityBody}>
              <h3 className={x.communityTitle}>{item.title}</h3>
<a className={x.more} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`გაწევრიანდი: ${item.title} (ახალ ფანჯარაში)`}>
                გაწევრიანდი
                <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* 3 · Business account opening, its own block under onboarding */
export function BusinessAccount() {
  return (
    <section id="business" className={x.section} aria-labelledby="business-title">
      <div className={x.business}>
        <div className={x.businessHead}>
          <h2 id="business-title" className={x.title}>
            ბიზნეს ანგარიშის გახსნა
          </h2>
          <p className={x.lead}>გახსენი იურიდიული პირის ანგარიში საქართველოში დარეგისტრირებული კომპანიისთვის.</p>
          <Button href={BUSINESS.href} variant="secondary" size="medium" aria-label="დაიწყე გახსნა">
            {caps("დაიწყე გახსნა")}
          </Button>
        </div>
        <div className={x.businessCol}>
          <h3 className={x.subTitle}>ვის შეუძლია</h3>
          <ul className={x.checks}>
            {BUSINESS.who.map((item) => (
              <li key={item}>
                <img src="/icons/check.svg" width={20} height={20} alt="" />
                {item}
              </li>
            ))}
          </ul>
          <h3 className={x.subTitle}>საჭირო დოკუმენტები</h3>
          <ul className={x.checks}>
            {BUSINESS.documents.map((item) => (
              <li key={item}>
                <img src="/icons/check.svg" width={20} height={20} alt="" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={x.businessCol}>
          <h3 className={x.subTitle}>ეტაპები და ვადები</h3>
          <ol className={x.timeline}>
            {BUSINESS.steps.map((step, index) => (
              <li key={step.title}>
                <span className={x.timelineNumber}>{index + 1}</span>
                <span>
                  <strong>{step.title}</strong>
                  <em>{step.time}</em>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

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
export function DownloadMycredo() {
  return (
    <section id="mycredo" className={x.section} aria-labelledby="mycredo-title">
      <div className={x.mycredo}>
        <div className={x.mycredoCopy}>
          <h2 id="mycredo-title" className={x.title}>
            {MYCREDO.title}
          </h2>
          <p className={x.lead}>{MYCREDO.text}</p>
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

/* 11 · WhatsApp and hotline, shown prominently next to the service-centre map */
export function CenterContacts() {
  return (
    <div className={x.centerContacts}>
      {CONTACTS.map((contact) => (
        <a
          key={contact.title}
          className={`${x.contact} ${contact.tone === "positive" ? x.contactPositive : x.contactSecondary}`}
          href={contact.href}
          {...(contact.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <span className={x.contactIcon}>
            <img src={contact.icon} width={24} height={24} alt="" />
          </span>
          <span className={x.contactText}>
            <strong>{contact.title}</strong>
            <span>{contact.detail}</span>
          </span>
          <Arrow />
        </a>
      ))}
    </div>
  );
}
