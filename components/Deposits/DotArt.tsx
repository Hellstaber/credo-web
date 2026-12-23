"use client";

import { useEffect, useRef } from "react";
import { createDotArt } from "@/lib/create-dot-art.mjs";

/* A deposit's picture in moving dots; `name` is the deposit's id */
export default function DotArt({ name, className }: { name: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    // the lari and percent signs are drawn from Inter
    document.fonts
      .load("700 40px Inter", "₾%")
      .catch(() => {})
      .then(() => {
        if (!gone && canvas.current) stop = createDotArt(canvas.current, name);
      });
    return () => {
      gone = true;
      stop?.();
    };
  }, [name]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
