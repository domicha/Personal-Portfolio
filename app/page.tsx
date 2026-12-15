"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

// Homepage-only presentation for each case study, keyed by project index.
// Colours are an original palette, not the companies' brand colours.
const showcase: Record<
  string,
  { bg: string; fg: string; impact: string; layout: "phones" | "wide" }
> = {
  "01": { bg: "#1f3d2b", fg: "#f3f1ea", layout: "phones", impact: "Lifted onboarding completion to 45%, up from 30%." },
  "02": { bg: "#1d3fd6", fg: "#f3f1ea", layout: "wide",   impact: "+20 NPS across 2M+ active Canadian users." },
  "03": { bg: "#f1ede4", fg: "#111111", layout: "phones", impact: "3M+ active users and a 20% increase in engagement." },
  "04": { bg: "#c2491d", fg: "#f3f1ea", layout: "wide",   impact: "130+ brand sites migrated, with 27% reader engagement growth." },
  "05": { bg: "#c9bfe0", fg: "#111111", layout: "wide",   impact: "8% more client bookings, plus a new recurring revenue stream." },
};

const contacts = [
  { label: "Email", href: "mailto:ddomichael.work@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/michael-do-product/" },
  { label: "Resume", href: "/resume" },
];

// Logos are recoloured to one light gray on the dark hero. Postmedia's file is
// already white, so it only needs desaturating; the others are dark and get inverted.
const logos = [
  { name: "Scotiabank", src: "/logos/scotiabank.svg", filter: "grayscale(1) invert(1) brightness(1.15)" },
  { name: "Postmedia", src: "/logos/postmedia.png", filter: "grayscale(1)" },
  { name: "WellnessLiving", src: "/logos/wellnessliving.svg", filter: "grayscale(1) invert(1) brightness(1.1)" },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ── Hero title ────────────────────────────────────────────────
const heroLines = [
  { words: ["I", "build", "products"] },
  { words: ["millions", "of", "people"] },
  { words: ["use", "every", "day."], dim: true },
];
const KEY_WORDS = ["products", "millions"];
const WORD_STAGGER_MS = 80;
const WORD_DURATION_MS = 900;
const TOTAL_WORDS = heroLines.reduce((n, l) => n + l.words.length, 0);
// Underlines draw once the last word has settled, one after the other.
const keyDelay = (w: string) =>
  (TOTAL_WORDS - 1) * WORD_STAGGER_MS + WORD_DURATION_MS - 150 + KEY_WORDS.indexOf(w) * 180;

function KeyWord({ word, delay }: { word: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  // Magnetic pull: the word leans toward the cursor, then springs back.
  const onMove = (e: ReactPointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.transform = `translate(${dx * 14}px, ${dy * 10}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <span
      ref={ref}
      className="hero-key"
      style={{ ["--key-delay" as string]: `${delay}ms` }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {word}
    </span>
  );
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = mainRef.current?.querySelectorAll(".fade-in") ?? [];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    // -mt-14 cancels the layout's top padding: the homepage nav is an overlay.
    <main ref={mainRef} className="-mt-14">
      {/* ── Intro ── */}
      <section className="relative min-h-[100svh] bg-[#0d0d0d] text-[#f3f1ea] px-6 md:px-10 flex flex-col">
        <div className="flex-1 flex items-center pt-28 pb-10">
          <h1
            aria-label="I build products millions of people use every day."
            className="text-[13vw] sm:text-[10vw] lg:text-[7.5vw] font-extrabold tracking-tight leading-[1.02] max-w-6xl mx-auto w-full"
          >
            {heroLines.map((line, li) => (
              <span key={li} aria-hidden="true" className={`block ${line.dim ? "text-[#f3f1ea]/40" : ""}`}>
                {line.words.map((w, wi) => {
                  const i = heroLines.slice(0, li).reduce((n, l) => n + l.words.length, 0) + wi;
                  const isKey = KEY_WORDS.includes(w);
                  return (
                    <span key={wi}>
                      <span className="hero-word" style={{ animationDelay: `${i * WORD_STAGGER_MS}ms` }}>
                        {isKey ? <KeyWord word={w} delay={keyDelay(w)} /> : w}
                      </span>
                      {wi < line.words.length - 1 && " "}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
        </div>

        {/* Companies */}
        <div className="fade-in pb-10">
          <p className="text-xs tracking-[0.18em] uppercase text-[#f3f1ea]/40 mb-5">Worked with</p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-6 sm:gap-x-14">
            {logos.map((l) => (
              <li key={l.name} className="w-28 h-7 sm:w-36 sm:h-8 flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={l.src}
                  alt={l.name}
                  className="max-w-full max-h-full w-full h-full object-contain object-left opacity-60 hover:opacity-100 transition-opacity duration-300"
                  style={{ filter: l.filter }}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-end justify-between gap-6 pb-8">
          <ul className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm">
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-[#f3f1ea]/60 hover:text-[#f3f1ea] underline-offset-4 hover:underline transition-colors"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={scrollToWork}
            aria-label="Scroll to work"
            className="absolute left-1/2 -translate-x-1/2 bottom-8 text-[#f3f1ea]/50 hover:text-[#f3f1ea] transition-colors scroll-hint"
          >
            <svg width="20" height="32" viewBox="0 0 20 32" fill="none" stroke="currentColor" strokeWidth="1.25">
              <path d="M10 2v27M3 22l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/michael-headshot.png"
            alt="Michael Do"
            className="w-20 h-24 sm:w-24 sm:h-32 object-cover object-center grayscale contrast-110"
          />
        </div>
      </section>

      {/* ── Projects ── */}
      <div id="work">
        {projects.map((p) => {
          const s = showcase[p.index];
          if (!s) return null;
          return (
            <section
              key={p.index}
              style={{ backgroundColor: s.bg, color: s.fg }}
              className="px-6 md:px-10 py-24 md:py-32"
            >
              <div className="max-w-6xl mx-auto">
                <div className="fade-in flex items-baseline justify-between text-xs uppercase tracking-[0.18em] opacity-70 mb-6">
                  <span>{p.company}</span>
                  <span className="tabular-nums">
                    {p.index} · {p.period}
                  </span>
                </div>

                <h2 className="fade-in text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1] max-w-4xl mb-14 md:mb-20">
                  {p.title}
                </h2>

                <div className="fade-in mb-14 md:mb-20">
                  <ProjectCard project={p} bg={s.bg} fg={s.fg} layout={s.layout} />
                </div>

                <div className="fade-in flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-t pt-8" style={{ borderColor: `${s.fg}33` }}>
                  <p className="text-lg md:text-2xl font-medium tracking-tight max-w-2xl leading-snug">
                    {s.impact}
                  </p>
                  <Link
                    href={`/work#project-${p.index}`}
                    className="group inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <span className="underline underline-offset-4 decoration-1">See project</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
