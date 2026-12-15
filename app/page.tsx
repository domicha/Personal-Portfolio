"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import { Reveal, ScrollSection } from "@/components/ScrollSection";
import Preloader from "@/components/Preloader";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/site";

// Structured data for search engines (schema.org Person).
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Michael Do",
  jobTitle: "Senior Product Lead",
  worksFor: { "@type": "Organization", name: "Scotiabank Digital" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  image: `${SITE_URL}/michael-headshot.png`,
  url: SITE_URL,
  sameAs: [LINKEDIN_URL, GITHUB_URL],
};

// Homepage-only presentation for each case study, keyed by project index.
// Colours are an original palette, not the companies' brand colours.
const showcase: Record<
  string,
  { bg: string; fg: string; impact: string; layout: "phones" | "wide" | "metrics" }
> = {
  "01": { bg: "#d9a521", fg: "#111111", layout: "metrics", impact: "Onboarding completion up from 30% to 45%, and time-to-first-trade cut from 4 days to 1.5." },
  "02": { bg: "#1f3d2b", fg: "#f3f1ea", layout: "phones",  impact: "One app for 40K wealth clients and $436B in assets, across 5 markets." },
  "03": { bg: "#1d3fd6", fg: "#f3f1ea", layout: "wide",    impact: "20% growth in money transfers and 30% less transaction friction for 2M+ users." },
  "04": { bg: "#f1ede4", fg: "#111111", layout: "phones",  impact: "99.9% uptime and 35% fewer high-severity app crashes." },
  "05": { bg: "#c2491d", fg: "#f3f1ea", layout: "wide",    impact: "130+ brand sites migrated, with 27% reader engagement growth." },
  "06": { bg: "#c9bfe0", fg: "#111111", layout: "wide",    impact: "8% more client bookings, plus a new recurring revenue stream." },
};

const contacts = [
  { label: "Email", href: "mailto:ddomichael.work@gmail.com" },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "GitHub", href: GITHUB_URL },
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
// Line-by-line entrance: each line starts LINE_STAGGER_MS after the previous,
// with a small ripple across its words.
const LINE_STAGGER_MS = 140;
const WORD_RIPPLE_MS = 45;
const WORD_DURATION_MS = 900;
const wordDelay = (line: number, word: number) => line * LINE_STAGGER_MS + word * WORD_RIPPLE_MS;
const LAST_WORD_DELAY = wordDelay(
  heroLines.length - 1,
  heroLines[heroLines.length - 1].words.length - 1
);
// Underlines draw once the last word has settled, one after the other.
const keyDelay = (w: string) =>
  LAST_WORD_DELAY + WORD_DURATION_MS - 150 + KEY_WORDS.indexOf(w) * 180;

// The preloader plays once per page load, not on client-side returns to "/".
let introPlayed = false;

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
  const [showPreloader] = useState(() => !introPlayed);
  const [intro, setIntro] = useState<"pending" | "go">(() => (introPlayed ? "go" : "pending"));

  // Fires as the preloader starts wiping: hero title and nav enter immediately.
  const reveal = useCallback(() => {
    introPlayed = true;
    setIntro("go");
  }, []);

  useEffect(() => {
    if (intro === "go") document.documentElement.classList.add("intro-done");
  }, [intro]);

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
    <main ref={mainRef} data-intro={intro} className="-mt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      {showPreloader && <Preloader onReveal={reveal} />}
      {/* Without JavaScript, skip the preloader and show everything. */}
      <noscript>
        <style>{`.preloader{display:none!important}main[data-intro] .hero-word,main[data-intro] .hero-key::before{animation-play-state:running!important}main[data-intro] .fade-in{opacity:1!important;transform:none!important}.home-nav{opacity:1!important}`}</style>
      </noscript>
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
                  const isKey = KEY_WORDS.includes(w);
                  return (
                    <span key={wi}>
                      <span className="hero-word" style={{ animationDelay: `${wordDelay(li, wi)}ms` }}>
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
                  alt={`${l.name} logo`}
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
            alt="Black-and-white headshot of Michael Do, smiling"
            className="w-20 h-24 sm:w-24 sm:h-32 object-cover object-center grayscale contrast-110"
          />
        </div>
      </section>

      {/* ── Projects ── */}
      {/* ── Projects ── */}
      {/* Dark canvas behind the sections, visible while each one is still inset. */}
      <div id="work" className="bg-[#0d0d0d]">
        {projects.map((p) => {
          const s = showcase[p.index];
          if (!s) return null;
          return (
            <ScrollSection key={p.index} bg={s.bg} fg={s.fg} className="px-6 md:px-10 py-24 md:py-32">
              <div className="max-w-6xl mx-auto">
                {/* Staggered reveal once the section locks in: title → summary → card */}
                <Reveal className="mb-14 md:mb-20">
                  <div className="flex items-baseline justify-between text-xs uppercase tracking-[0.18em] opacity-70 mb-6">
                    <span>{p.company}</span>
                    <span className="tabular-nums">
                      {p.index} · {p.period}
                    </span>
                  </div>
                  <h3 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1] max-w-4xl">
                    {p.title}
                  </h3>
                </Reveal>

                <Reveal delay={0.3} className="mb-14 md:mb-20">
                  <ProjectCard project={p} bg={s.bg} fg={s.fg} layout={s.layout} />
                </Reveal>

                <Reveal
                  delay={0.15}
                  className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-t pt-8"
                  style={{ borderColor: `${s.fg}33` }}
                >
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
                </Reveal>
              </div>
            </ScrollSection>
          );
        })}
      </div>
    </main>
  );
}
