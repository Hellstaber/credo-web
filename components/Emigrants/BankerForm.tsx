"use client";

import { useId, useState, type FormEvent } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import {
  BANKER_TOPICS,
  CALL_TIMES,
  CONSULTATION_TOPICS,
  DIAL_CODES,
  RESIDENCE_COUNTRIES,
  TELEGRAM_ENABLED,
  TIMEZONE_NOTE,
} from "./data";
import styles from "./Emigrants.module.css";
import s from "./Sections.module.css";

type Channel = "phone" | "whatsapp" | "telegram";

const CHANNELS: [Channel, string][] = [
  ["phone", "ტელეფონი"],
  ["whatsapp", "WhatsApp"],
  ...(TELEGRAM_ENABLED ? ([["telegram", "Telegram"]] as [Channel, string][]) : []),
];

function Select({ id, label, name, options }: { id: string; label: string; name: string; options: string[] }) {
  return (
    <div className={s.field}>
      <label htmlFor={id} className={s.label}>
        {label}
      </label>
      <div className={s.control}>
        <select id={id} name={name} className={s.input} required defaultValue="">
          <option value="" disabled>
            აირჩიე
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <img className={s.chevron} src="/icons/keyboard-arrow-down.svg" width={20} height={20} alt="" />
      </div>
    </div>
  );
}

type BankerFormProps = {
  title?: string;
  description?: string;
  /** What the banker helps with, shown as chips */
  topics?: string[];
  consultationTopics?: string[];
  countries?: string[];
  /** Georgian personal number (emigrants are citizens; expats aren't asked for it) */
  withPersonalId?: boolean;
  defaultDial?: string;
};

/* Personal banker and the consultation request form (emigrants block 13, expats block 12) */
export default function BankerForm({
  title = "პირადი ემიგრანტ ბანკირი",
  description = "ემიგრანტ ბანკირი გეხმარება ყველა საბანკო საკითხში დისტანციურად — პროდუქტის შერჩევიდან განაცხადის დამტკიცებამდე. მომსახურება ხელმისაწვდომია საზღვარგარეთ მცხოვრები საქართველოს მოქალაქეებისთვის.",
  topics = BANKER_TOPICS,
  consultationTopics = CONSULTATION_TOPICS,
  countries = RESIDENCE_COUNTRIES,
  withPersonalId = true,
  defaultDial = "+39",
}: BankerFormProps) {
  const [channel, setChannel] = useState<Channel>("phone");
  const [sent, setSent] = useState(false);
  const ids = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: post the form to the CRM endpoint once it exists
    setSent(true);
  };

  const numberLabel = channel === "whatsapp" ? "WhatsApp-ის ნომერი" : "ტელეფონის ნომერი";

  return (
    <section id="banker" className={s.section} aria-labelledby="emigrant-banker-title">
      <div className={s.banker}>
        <div className={s.bankerInfo}>
          <h2 id="emigrant-banker-title" className={styles.onboardingTitle}>
            {title}
          </h2>
          <p className={s.lead}>{description}</p>
          <h3 className={styles.boxTitle}>რაში დაგეხმარება</h3>
          <div className={`${styles.chipRow} ${s.chipWrap}`}>
            {topics.map((topic) => (
              <span key={topic} className={`${styles.chip} ${s.chipMuted}`}>
                {topic}
              </span>
            ))}
          </div>
        </div>

        <div className={s.formCard}>
          {sent ? (
            <div className={s.success} role="status">
              <span className={s.successIcon} aria-hidden="true">
                <img src="/icons/check.svg" width={28} height={28} alt="" />
              </span>
              <h3 className={styles.cardTitle}>მოთხოვნა გაგზავნილია</h3>
              <p className={styles.cardText}>ბანკირი მალე დაგიკავშირდება არჩეული არხით.</p>
              <button type="button" className={styles.more} onClick={() => setSent(false)}>
                ახალი მოთხოვნა
              </button>
            </div>
          ) : (
            <form className={s.form} onSubmit={onSubmit}>
              <h3 className={styles.cardTitle}>მოითხოვე კონსულტაცია</h3>
              <div className={s.formGrid}>
                <div className={s.field}>
                  <label htmlFor={`${ids}-name`} className={s.label}>
                    სახელი და გვარი
                  </label>
                  <input id={`${ids}-name`} name="name" className={s.input} autoComplete="name" required />
                </div>
                {withPersonalId && (
                <div className={s.field}>
                  <label htmlFor={`${ids}-pid`} className={s.label}>
                    პირადი ნომერი
                  </label>
                  <input
                    id={`${ids}-pid`}
                    name="personalId"
                    className={s.input}
                    inputMode="numeric"
                    pattern="\d{11}"
                    title="11 ციფრი"
                    maxLength={11}
                    required
                  />
                </div>
                )}
                <Select id={`${ids}-country`} name="country" label="საცხოვრებელი ქვეყანა" options={countries} />
                <Select id={`${ids}-topic`} name="topic" label="კონსულტაციის თემა" options={consultationTopics} />
              </div>

              <fieldset className={s.fieldset}>
                <legend className={s.label}>დაკავშირების სასურველი არხი</legend>
                <div className={s.radios}>
                  {CHANNELS.map(([id, label]) => (
                    <label key={id} className={`${s.radio} ${channel === id ? s.radioActive : ""}`}>
                      <input type="radio" name="channel" value={id} checked={channel === id} onChange={() => setChannel(id)} />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>

              {channel === "telegram" ? (
                <div className={s.field}>
                  <label htmlFor={`${ids}-username`} className={s.label}>
                    Telegram @username
                  </label>
                  <input id={`${ids}-username`} name="telegram" className={s.input} pattern="@?[A-Za-z0-9_]{5,32}" placeholder="@username" required />
                </div>
              ) : (
                <div className={s.formGrid}>
                  <div className={s.field}>
                    <label htmlFor={`${ids}-number`} className={s.label}>
                      {numberLabel}
                    </label>
                    <div className={s.phone}>
                      <div className={`${s.control} ${s.dial}`}>
                        {/* The code is picked on its own: the country of residence doesn't decide it */}
                        <select name="dialCode" className={s.input} aria-label="ქვეყნის კოდი" defaultValue={defaultDial}>
                          {DIAL_CODES.map(([dial, name]) => (
                            <option key={dial + name} value={dial}>
                              {dial} {name}
                            </option>
                          ))}
                        </select>
                        <img className={s.chevron} src="/icons/keyboard-arrow-down.svg" width={20} height={20} alt="" />
                      </div>
                      <input
                        id={`${ids}-number`}
                        name="number"
                        className={s.input}
                        type="tel"
                        autoComplete="tel-national"
                        pattern="[0-9 ]{6,15}"
                        title="6–15 ციფრი"
                        required
                      />
                    </div>
                  </div>
                  {channel === "phone" && (
                    <div className={s.field}>
                      <label htmlFor={`${ids}-time`} className={s.label}>
                        დაკავშირების სასურველი დრო
                      </label>
                      <div className={s.control}>
                        <select id={`${ids}-time`} name="time" className={s.input} required defaultValue="">
                          <option value="" disabled>
                            აირჩიე
                          </option>
                          {CALL_TIMES.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                        <img className={s.chevron} src="/icons/keyboard-arrow-down.svg" width={20} height={20} alt="" />
                      </div>
                      <p className={s.hint}>{TIMEZONE_NOTE}</p>
                    </div>
                  )}
                </div>
              )}

              <Button type="submit" size="medium" className={s.submit} aria-label="გაგზავნა">
                {caps("გაგზავნა")}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
