"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

// True once the section has expanded to full bleed; drives the staggered reveal.
const LockedContext = createContext(false);

// Scroll range: from the section's top entering the bottom of the viewport to it
// reaching the top. The expansion completes at EXPAND_END of that range (~85% of a
// screen of scrolling), with the section's top about 15% from the top of the screen.
const EXPAND_END = 0.85;
// Progress at which the container counts as locked in.
const LOCK_AT = EXPAND_END - 0.01;
// Slight lag behind the scroll position, so the expansion feels weighty.
const SMOOTHING = { stiffness: 120, damping: 30, restDelta: 0.001 };

type SectionProps = {
  bg: string;
  fg: string;
  className?: string;
  children: ReactNode;
};

/**
 * A section that starts inset (scale 0.9, rounded, 60% opacity) and expands to
 * full bleed as it scrolls in, over most of a screen's worth of scrolling.
 */
export function ScrollSection({ bg, fg, className = "", children }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [locked, setLocked] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });
  const progress = useSpring(scrollYProgress, SMOOTHING);
  const scale = useTransform(progress, [0, EXPAND_END], [0.9, 1]);
  const borderRadius = useTransform(progress, [0, EXPAND_END], ["28px", "0px"]);
  const opacity = useTransform(progress, [0, EXPAND_END], [0.6, 1]);

  useMotionValueEvent(progress, "change", (v) => {
    if (v >= LOCK_AT) setLocked(true);
  });

  // Covers loading mid-page (refresh, back button, anchor links) and reduced motion.
  useEffect(() => {
    if (reduceMotion || scrollYProgress.get() >= LOCK_AT) setLocked(true);
  }, [reduceMotion, scrollYProgress]);

  const colors: CSSProperties = { backgroundColor: bg, color: fg };

  return (
    <motion.section
      ref={ref}
      style={reduceMotion ? colors : { ...colors, scale, borderRadius, opacity }}
      className={`relative overflow-hidden origin-center will-change-transform ${className}`}
    >
      <LockedContext.Provider value={locked}>{children}</LockedContext.Provider>
    </motion.section>
  );
}

type RevealProps = {
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** Content that rises in once its ScrollSection has locked in. */
export function Reveal({ delay = 0, className, style, children }: RevealProps) {
  const locked = useContext(LockedContext);
  const reduceMotion = useReducedMotion();
  const hidden = { opacity: 0, y: 32 };
  const shown = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduceMotion ? false : hidden}
      animate={locked || reduceMotion ? shown : hidden}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: locked ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}
