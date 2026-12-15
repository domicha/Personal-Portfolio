"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/projects";

type Props = {
  project: Project;
  bg: string;
  fg: string;
  layout: "phones" | "wide" | "metrics";
};

const lift = { type: "spring", stiffness: 300, damping: 25 } as const;
const zoom = { duration: 0.4, ease: [0.16, 1, 0.3, 1] } as const;

/**
 * Project preview card: lifts on hover, zooms the thumbnail inside an
 * overflow-hidden frame, brightens its border and slides up a glass bar
 * with "Live Demo" and "Case Study" links. Keyboard focus reveals it too.
 */
export default function ProjectCard({ project: p, bg, fg, layout }: Props) {
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();
  const state = active ? "hover" : "rest";

  return (
    <motion.div
      initial="rest"
      animate={state}
      onHoverStart={() => setActive(true)}
      onHoverEnd={() => setActive(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(false);
      }}
      variants={{
        rest: { y: 0, borderColor: `${fg}1f` },
        hover: { y: reduceMotion ? 0 : -6, borderColor: `${fg}73` },
      }}
      transition={lift}
      className={`relative border rounded-md overflow-hidden ${layout === "phones" ? "max-w-3xl" : ""}`}
      style={{ backgroundColor: `${fg}0a` }}
    >
      {/* Thumbnail frame */}
      <div className="overflow-hidden">
        <motion.div
          variants={{ rest: { scale: 1 }, hover: { scale: reduceMotion ? 1 : 1.04 } }}
          transition={zoom}
          className={
            layout === "metrics"
              ? "grid sm:grid-cols-3 gap-8 sm:gap-6 px-6 pt-10 pb-24 sm:px-10 sm:pt-14 sm:pb-28"
              : layout === "phones"
              ? "grid grid-cols-3 gap-3 sm:gap-6 p-4 sm:p-8"
              : `grid gap-4 sm:gap-6 p-3 sm:p-5 ${p.images.length > 1 ? "sm:grid-cols-2" : ""}`
          }
        >
          {layout === "metrics"
            ? p.impact.map((m) => (
                <div key={m.label}>
                  <div className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight tabular-nums leading-none mb-3">
                    {m.metric}
                  </div>
                  <div className="text-sm opacity-70 leading-snug max-w-[16rem]">{m.label}</div>
                </div>
              ))
            : p.images.map((img) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full h-auto ${layout === "phones" ? "object-contain" : "rounded-sm"}`}
                />
              ))}
        </motion.div>
      </div>

      {/* Glass action bar */}
      <motion.div
        variants={{
          rest: { y: "140%", opacity: 0 },
          hover: { y: "0%", opacity: 1 },
        }}
        transition={reduceMotion ? { duration: 0 } : lift}
        className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none"
      >
        <div
          className="pointer-events-auto flex items-center gap-1 p-1 rounded-full border backdrop-blur-md shadow-lg shadow-black/10"
          style={{ backgroundColor: `${bg}8c`, borderColor: `${fg}33`, color: fg }}
        >
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-link px-4 py-2 text-xs sm:text-sm font-semibold rounded-full"
          >
            <span className="inline-flex items-center gap-1.5">
              Live Demo <span aria-hidden="true">↗</span>
            </span>
          </a>
          <span className="w-px h-4" style={{ backgroundColor: `${fg}40` }} aria-hidden="true" />
          <Link
            href={`/work#project-${p.index}`}
            className="glass-link px-4 py-2 text-xs sm:text-sm font-semibold rounded-full"
          >
            <span className="inline-flex items-center gap-1.5">
              Case Study <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
