"use client";

import type { ReactNode } from "react";
import VersionSwitch, { useStoredVersion, type VersionOption } from "@/components/VersionSwitch/VersionSwitch";

type Version = "current" | "next";

const VERSIONS: VersionOption<Version>[] = [
  { id: "current", number: 1, label: "ძველი" },
  { id: "next", number: 2, label: "ახალი" },
];

const STORAGE_KEY = "credo-expats-hero-version";

/* Shows the hero picked in the "ჰერო" review switcher, stacked above the header's */
export default function HeroSwitch({ current, next }: { current: ReactNode; next: ReactNode }) {
  const version = useStoredVersion(STORAGE_KEY, VERSIONS, "next");
  return (
    <>
      {version === "current" ? current : next}
      <VersionSwitch label="ჰერო" storageKey={STORAGE_KEY} options={VERSIONS} current={version} slot={1} />
    </>
  );
}
