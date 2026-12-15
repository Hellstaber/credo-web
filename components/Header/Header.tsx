"use client";

import HeaderClassic from "./HeaderClassic";
import HeaderRows, { SEGMENTS_WIDE } from "./HeaderRows";
import VersionSwitch, { useStoredVersion, type VersionOption } from "@/components/VersionSwitch/VersionSwitch";

type Version = "classic" | "rows" | "wide";

const VERSIONS: VersionOption<Version>[] = [
  { id: "classic", number: 1, label: "ძველი" },
  { id: "rows", number: 2, label: "ახალი" },
  { id: "wide", number: 3, label: "ახალი 2" },
];

const STORAGE_KEY = "credo-header-version";
const DEFAULT_VERSION: Version = "rows";

/** Renders the header version picked in the floating switcher:
    1 = one-row original, 2 = two-row redesign, 3 = two rows with five segments. */
export default function Header() {
  const version = useStoredVersion(STORAGE_KEY, VERSIONS, DEFAULT_VERSION);

  return (
    <>
      {version === "classic" && <HeaderClassic />}
      {version === "rows" && <HeaderRows />}
      {version === "wide" && <HeaderRows segments={SEGMENTS_WIDE} compactSegments />}
      <VersionSwitch label="ჰედერი" storageKey={STORAGE_KEY} options={VERSIONS} current={version} />
    </>
  );
}
