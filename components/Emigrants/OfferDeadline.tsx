"use client";

import { useEffect, useState } from "react";

const MONTHS = ["იანვრ", "თებერვლ", "მარტ", "აპრილ", "მაის", "ივნის", "ივლის", "აგვისტო", "სექტემბრ", "ოქტომბრ", "ნოემბრ", "დეკემბრ"];

/** Within this many days the label counts down instead of giving the date */
const COUNTDOWN_DAYS = 7;

// "2026 წლის 31 დეკემბრამდე"
const untilLabel = (until: string) => {
  const [year, month, day] = until.split("-").map(Number);
  return `${year} წლის ${day} ${MONTHS[month - 1]}ამდე`;
};

/* Offer end date; close to the end it becomes "დარჩა N დღე". The page is static, so the
   countdown is worked out in the browser after load rather than frozen at build time. */
export default function OfferDeadline({ until }: { until: string }) {
  const [label, setLabel] = useState(() => untilLabel(until));

  useEffect(() => {
    // Whole days from today (Tbilisi) to the last day, inclusive of neither end's time of day
    const today = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Tbilisi" }));
    const [year, month, day] = until.split("-").map(Number);
    const days = Math.round((Date.UTC(year, month - 1, day) - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86_400_000);
    if (days === 0) setLabel("ბოლო დღე");
    else if (days > 0 && days <= COUNTDOWN_DAYS) setLabel(`დარჩა ${days} დღე`);
  }, [until]);

  return <time dateTime={until}>{label}</time>;
}
