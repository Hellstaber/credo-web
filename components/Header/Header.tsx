"use client";

import { useSyncExternalStore } from "react";
import HeaderClassic from "./HeaderClassic";
import HeaderRows, { SEGMENTS_WIDE } from "./HeaderRows";
import styles from "./HeaderSwitch.module.css";

type Version = "classic" | "rows" | "wide";

const VERSIONS: { id: Version; number: number; label: string }[] = [
  { id: "classic", number: 1, label: "ძველი" },
  { id: "rows", number: 2, label: "ახალი" },
  { id: "wide", number: 3, label: "ახალი 2" },
];

const STORAGE_KEY = "credo-header-version";
const CHANGE_EVENT = "credo-header-version-change";
const DEFAULT_VERSION: Version = "rows";

// The chosen version is kept per browser so it carries across pages
function readVersion(): Version {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return VERSIONS.some((version) => version.id === stored) ? (stored as Version) : DEFAULT_VERSION;
  } catch {
    return DEFAULT_VERSION;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function chooseVersion(version: Version) {
  try {
    window.localStorage.setItem(STORAGE_KEY, version);
  } catch {
    // Storage blocked: the switch still works until the next page load
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Renders the header version picked in the floating switcher:
    1 = one-row original, 2 = two-row redesign, 3 = two rows with five segments and სივრცე. */
export default function Header() {
  const version = useSyncExternalStore(subscribe, readVersion, () => DEFAULT_VERSION);

  return (
    <>
      {version === "classic" && <HeaderClassic />}
      {version === "rows" && <HeaderRows />}
      {version === "wide" && <HeaderRows segments={SEGMENTS_WIDE} withSpace compactSegments />}
      <div className={styles.switch} role="group" aria-label="ჰედერის ვერსია">
        <span className={styles.label}>ჰედერი</span>
        {VERSIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`${styles.option} ${option.id === version ? styles.optionActive : ""}`}
            aria-pressed={option.id === version}
            onClick={() => chooseVersion(option.id)}
          >
            <span className={styles.badge}>{option.number}</span>
            {option.label}
          </button>
        ))}
      </div>
    </>
  );
}
