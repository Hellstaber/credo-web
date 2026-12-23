"use client";

import { useState } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { BANKER_TOPICS, MYCREDO_OPERATIONS, NEW_CUSTOMER_STEPS, REQUIRED_DOCUMENTS, VIDEO_CALL_HREF, VIDEO_GUIDES } from "./data";
import styles from "./Emigrants.module.css";
import s from "./Sections.module.css";

type Path = "new" | "existing";

const PATHS: [Path, string][] = [
  ["new", "ჯერ არ ვარ მომხმარებელი"],
  ["existing", "უკვე ვარ მომხმარებელი"],
];

export type RemoteContent = {
  title: string;
  lead: string;
  steps: { title: string; text: string }[];
  documents: string[];
  /** Short facts beside the documents, e.g. language and hours */
  info?: [string, string][];
  videos?: { title: string; length: string }[];
  operations: string[];
  bankerTopics: string[];
  /** Main button of the new-customer path */
  primary: string;
  primaryHref: string;
  /** Community links shown as a strip under the section */
  community?: { label: string; href: string; icon: string }[];
};

const EMIGRANT_CONTENT: RemoteContent = {
  title: "მიიღე მომსახურება დისტანციურად",
  lead: "რეგისტრაცია, იდენტიფიკაცია და მომსახურება - ვიდეოზარით, სახლიდან გაუსვლელად.",
  steps: NEW_CUSTOMER_STEPS,
  documents: REQUIRED_DOCUMENTS,
  videos: VIDEO_GUIDES,
  operations: MYCREDO_OPERATIONS,
  bankerTopics: BANKER_TOPICS,
  primary: "დაჯავშნე ვიდეოზარი",
  primaryHref: VIDEO_CALL_HREF,
};

type RemoteServiceProps = {
  id?: string;
  content?: RemoteContent;
  /** Put the two-path toggle in the title row, top right (expats) */
  toggleInHead?: boolean;
};

/* Remote service, split into the two ways in (emigrants block 2, expats block 2) */
export default function RemoteService({ id = "remote", content = EMIGRANT_CONTENT, toggleInHead = false }: RemoteServiceProps) {
  const [path, setPath] = useState<Path>("new");
  const c = content;

  const toggle = (
    <div className={`${s.segmented} ${toggleInHead ? s.segmentedInHead : ""}`} role="tablist" aria-label="მომსახურების გზა">
      {PATHS.map(([key, label]) => (
        <button
          key={key}
          role="tab"
          id={`${id}-tab-${key}`}
          aria-selected={path === key}
          aria-controls={`${id}-panel-${key}`}
          className={`${s.segment} ${path === key ? s.segmentActive : ""}`}
          onClick={() => setPath(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <section id={id} className={s.section} aria-labelledby={`${id}-title`}>
      <div className={s.head}>
        <div className={s.headCopy}>
          <h2 id={`${id}-title`} className={styles.sectionTitle}>
            {c.title}
          </h2>
          <p className={s.lead}>{c.lead}</p>
        </div>
        {toggleInHead && toggle}
      </div>

      {!toggleInHead && toggle}

      {path === "new" ? (
        <div id={`${id}-panel-new`} role="tabpanel" aria-labelledby={`${id}-tab-new`} className={s.split}>
          <div className={s.splitMain}>
            <ol className={styles.steps}>
              {c.steps.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.stepNumber}>{index + 1}</span>
                  <span className={styles.stepText}>
                    <strong>{step.title}</strong>
                    <span>{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Button href={c.primaryHref} size="medium" aria-label={c.primary}>
              {caps(c.primary)}
            </Button>
          </div>
          <div className={s.splitSide}>
            <div className={s.box}>
              <h3 className={styles.boxTitle}>საჭირო დოკუმენტები</h3>
              <ul className={s.checks}>
                {c.documents.map((doc) => (
                  <li key={doc}>
                    <img src="/icons/check.svg" width={20} height={20} alt="" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
            {c.info && (
              <dl className={`${s.box} ${s.infoList}`}>
                {c.info.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {c.videos && (
              <div className={s.box}>
                <h3 className={styles.boxTitle}>ვიდეოინსტრუქციები</h3>
                <ul className={s.videos}>
                  {c.videos.map((video) => (
                    <li key={video.title}>
                      <a href="#" className={s.video}>
                        <span className={s.play} aria-hidden="true" />
                        <span className={s.videoTitle}>{video.title}</span>
                        <span className={s.videoLength}>{video.length}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div id={`${id}-panel-existing`} role="tabpanel" aria-labelledby={`${id}-tab-existing`} className={s.split}>
          <div className={s.splitMain}>
            <h3 className={styles.boxTitle}>რას გააკეთებ Mycredo-ში</h3>
            <ul className={s.checksGrid}>
              {c.operations.map((operation) => (
                <li key={operation}>
                  <img src="/icons/check.svg" width={20} height={20} alt="" />
                  {operation}
                </li>
              ))}
            </ul>
            <a href="#mycredo" className={styles.more}>
              ჩამოტვირთე Mycredo
              <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
            </a>
          </div>
          <div className={s.splitSide}>
            <div className={s.box}>
              <h3 className={styles.boxTitle}>ბანკირთან დაკავშირდი, თუ გჭირდება</h3>
              <div className={styles.chips}>
                <div className={`${styles.chipRow} ${s.chipWrap}`}>
                  {c.bankerTopics.map((topic) => (
                    <span key={topic} className={styles.chip}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              <Button href="#banker" variant="secondary" size="medium" aria-label="მოითხოვე კონსულტაცია">
                {caps("მოითხოვე კონსულტაცია")}
              </Button>
            </div>
          </div>
        </div>
      )}

      {c.community && (
        <ul className={s.community}>
          {c.community.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <img src={link.icon} width={20} height={20} alt="" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
