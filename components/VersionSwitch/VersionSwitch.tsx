"use client";

import { useSyncExternalStore } from "react";
import styles from "./VersionSwitch.module.css";

export type VersionOption<T extends string> = { id: T; number: number; label: string };

const CHANGE_EVENT = "credo-version-change";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** A design version picked in a review switcher, kept per browser so it carries across pages */
export function useStoredVersion<T extends string>(storageKey: string, options: VersionOption<T>[], fallback: T): T {
  const read = (): T => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      return options.some((option) => option.id === stored) ? (stored as T) : fallback;
    } catch {
      return fallback;
    }
  };
  return useSyncExternalStore(subscribe, read, () => fallback);
}

export function storeVersion(storageKey: string, version: string) {
  try {
    window.localStorage.setItem(storageKey, version);
  } catch {
    // Storage blocked: the switch still works until the next page load
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

type VersionSwitchProps<T extends string> = {
  /** Shown before the options, e.g. "ჰედერი" */
  label: string;
  storageKey: string;
  options: VersionOption<T>[];
  current: T;
  /** Stacking slot from the bottom of the screen; the header switcher takes slot 0 */
  slot?: number;
};

/* Floating review pill with numbered options, pinned to the bottom of the screen */
export default function VersionSwitch<T extends string>({ label, storageKey, options, current, slot = 0 }: VersionSwitchProps<T>) {
  return (
    <div className={styles.switch} style={{ "--slot": slot } as React.CSSProperties} role="group" aria-label={`${label}ს ვერსია`}>
      <span className={styles.label}>{label}</span>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={`${styles.option} ${option.id === current ? styles.optionActive : ""}`}
          aria-pressed={option.id === current}
          onClick={() => storeVersion(storageKey, option.id)}
        >
          <span className={styles.badge}>{option.number}</span>
          {option.label}
        </button>
      ))}
    </div>
  );
}
