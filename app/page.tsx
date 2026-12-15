"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/projects";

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

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
          <h1 className="fade-in text-[13vw] sm:text-[10vw] lg:text-[7.5vw] font-extrabold tracking-tight leading-[0.95] max-w-6xl mx-auto w-full">
            I build products
            <br />
            millions of people
            <br />
            <span className="text-[#f3f1ea]/40">use every day.</span>
          </h1>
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

                <div
                  className={`fade-in mb-14 md:mb-20 ${
                    s.layout === "phones"
                      ? "grid grid-cols-3 gap-3 sm:gap-6 max-w-3xl"
                      : "grid gap-4 sm:gap-6"
                  } ${s.layout === "wide" && p.images.length > 1 ? "sm:grid-cols-2" : ""}`}
                >
                  {p.images.map((img) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className={`w-full h-auto ${
                        s.layout === "phones" ? "object-contain" : "rounded-sm shadow-2xl shadow-black/20"
                      }`}
                    />
                  ))}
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
