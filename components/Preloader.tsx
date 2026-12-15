"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Timing: count 0 → 100 in COUNT_MS, then wipe away in WIPE_S. ~1.2s total.
const COUNT_MS = 750;
const WIPE_S = 0.45;

type Props = {
  /** Called the instant the wipe starts, so the hero can enter underneath it. */
  onReveal: () => void;
};

/**
 * Full-viewport entrance: a mono percentage counter and status line, then the
 * overlay wipes upward (its bottom edge rises) to reveal the page.
 */
export default function Preloader({ onReveal }: Props) {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"count" | "wipe" | "done">("count");

  useEffect(() => {
    // Reduced motion: skip the show entirely.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReveal();
      setPhase("done");
      return;
    }

    const root = document.documentElement;
    root.style.overflow = "hidden";

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / COUNT_MS, 1);
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase("wipe");
        onReveal();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      root.style.overflow = "";
    };
  }, [onReveal]);

  useEffect(() => {
    if (phase === "wipe") document.documentElement.style.overflow = "";
  }, [phase]);

  if (phase === "done") return null;

  return (
    <motion.div
      aria-hidden="true"
      className="preloader fixed inset-0 z-[100] bg-[#f3f1ea] text-[#0d0d0d]"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={{ clipPath: phase === "wipe" ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)" }}
      transition={{ duration: WIPE_S, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (phase === "wipe") setPhase("done");
      }}
    >
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-6 md:px-10 pb-6 md:pb-8 font-mono">
        <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase opacity-60">
          Initializing builds…
        </span>
        <span className="text-5xl md:text-7xl tabular-nums tracking-tight leading-none">
          {String(pct).padStart(2, "0")}%
        </span>
      </div>
    </motion.div>
  );
}
