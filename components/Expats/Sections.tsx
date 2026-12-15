import Image from "next/image";
import Button from "@/components/Button/Button";
import StoreButtons from "@/components/StoreButtons/StoreButtons";
import { caps } from "@/lib/caps";
import { BUSINESS, CONTACTS, MYCREDO, PRODUCTS, SERVICES } from "./data";
import x from "./Sections.module.css";

function Arrow() {
  return <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />;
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

/* 6 · Products & services: a three-column list split by rules, no cards, in two groups */
export function ProductsServices() {
  const group = (title: string, items: typeof PRODUCTS) => (
    <div className={x.listGroup}>
      <h3 className={x.subTitle}>{title}</h3>
      <ul className={x.lineGrid}>
        {items.map((item) => (
          <li key={item.title}>
            <a href={item.href}>
              <span>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section id="products" className={x.section} aria-labelledby="products-title">
      <h2 id="products-title" className={x.title}>
        პროდუქტები და სერვისები
      </h2>
      {group("პროდუქტები", PRODUCTS)}
      {group("სერვისები", SERVICES)}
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
