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

/* 2 · Remote service, split into the two ways in */
export default function RemoteService() {
  const [path, setPath] = useState<Path>("new");

  return (
    <section id="remote" className={s.section} aria-labelledby="emigrant-remote-title">
      <div className={s.head}>
        <div className={s.headCopy}>
          <h2 id="emigrant-remote-title" className={styles.sectionTitle}>
            მიიღე მომსახურება დისტანციურად
          </h2>
          <p className={s.lead}>რეგისტრაცია, იდენტიფიკაცია და მომსახურება — ვიდეოზარით, სახლიდან გაუსვლელად.</p>
        </div>
      </div>

      <div className={s.segmented} role="tablist" aria-label="მომსახურების გზა">
        {PATHS.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            id={`remote-tab-${id}`}
            aria-selected={path === id}
            aria-controls={`remote-panel-${id}`}
            className={`${s.segment} ${path === id ? s.segmentActive : ""}`}
            onClick={() => setPath(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {path === "new" ? (
        <div id="remote-panel-new" role="tabpanel" aria-labelledby="remote-tab-new" className={s.split}>
          <div className={s.splitMain}>
            <ol className={styles.steps}>
              {NEW_CUSTOMER_STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.stepNumber}>{index + 1}</span>
                  <span className={styles.stepText}>
                    <strong>{step.title}</strong>
                    <span>{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Button href={VIDEO_CALL_HREF} size="medium" aria-label="დაჯავშნე ვიდეოზარი">
              {caps("დაჯავშნე ვიდეოზარი")}
            </Button>
          </div>
          <div className={s.splitSide}>
            <div className={s.box}>
              <h3 className={styles.boxTitle}>საჭირო დოკუმენტები</h3>
              <ul className={s.checks}>
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li key={doc}>
                    <img src="/icons/check.svg" width={20} height={20} alt="" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
            <div className={s.box}>
              <h3 className={styles.boxTitle}>ვიდეოინსტრუქციები</h3>
              <ul className={s.videos}>
                {VIDEO_GUIDES.map((video) => (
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
          </div>
        </div>
      ) : (
        <div id="remote-panel-existing" role="tabpanel" aria-labelledby="remote-tab-existing" className={s.split}>
          <div className={s.splitMain}>
            <h3 className={styles.boxTitle}>რას გააკეთებ Mycredo-ში</h3>
            <ul className={s.checksGrid}>
              {MYCREDO_OPERATIONS.map((operation) => (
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
                  {BANKER_TOPICS.map((topic) => (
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
    </section>
  );
}
