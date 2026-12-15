"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type ChapterProps = {
  number: string;
  title: string;
  /** Panel colour that wipes up behind the header, and its text colour. */
  panel?: string;
  ink?: string;
  children: ReactNode;
};

/**
 * A chapter: an oversized full-bleed header whose background panel wipes upward
 * while the chapter number and title slide in from the left, driven by scroll.
 * The chapter's content follows below it.
 */
export default function Chapter({
  number,
  title,
  panel = "#f3f1ea",
  ink = "#0d0d0d",
  children,
}: ChapterProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // 0 when the header's top enters the bottom of the viewport, 1 when its bottom does.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.7],
    ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]
  );
  const numberX = useTransform(scrollYProgress, [0.15, 0.75], [-80, 0]);
  const titleX = useTransform(scrollYProgress, [0.25, 0.85], [-80, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.6], [0, 1]);

  return (
    <div>
      <header
        ref={ref}
        aria-label={`${number} / ${title}`}
        className="relative min-h-[70svh] md:min-h-[85svh] bg-[#0d0d0d] overflow-hidden"
      >
        <motion.div
          style={reduceMotion ? { backgroundColor: panel, color: ink } : { backgroundColor: panel, color: ink, clipPath }}
          className="absolute inset-0 flex flex-col justify-end px-6 md:px-10 pb-12 md:pb-16"
        >
          <motion.p
            aria-hidden="true"
            style={reduceMotion ? undefined : { x: numberX, opacity: textOpacity }}
            className="text-[16vw] md:text-[11vw] font-extrabold tracking-tighter leading-[0.85] tabular-nums"
          >
            {/* Dimmed via an inner span: the outer opacity is scroll-driven. */}
            <span className="opacity-25">{number} /</span>
          </motion.p>
          <motion.h2
            style={reduceMotion ? undefined : { x: titleX, opacity: textOpacity }}
            className="text-[13vw] md:text-[9.5vw] font-extrabold tracking-tighter leading-[0.9] uppercase"
          >
            {title}
          </motion.h2>
        </motion.div>
      </header>
      {children}
    </div>
  );
}

/** Content that rises into place as it enters the viewport, after the chapter header. */
export function Rise({ delay = 0, className, children }: { delay?: number; className?: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
