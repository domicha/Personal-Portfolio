"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/lib/projects";

export default function WorkPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    pageRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className="min-h-screen px-6 py-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="reveal mb-16 pb-10 border-b border-[#ebebeb] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-[#999] mb-4">Selected work</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#111]">
            Work Projects
          </h1>
        </div>
        <a
          href="/resume.pdf"
          download="Michael_Do_Resume_2026.pdf"
          className="inline-flex items-center gap-2.5 text-sm font-semibold px-6 py-3 rounded-full bg-[#1a56ff] text-white hover:bg-[#1240d6] hover:shadow-[0_4px_20px_rgba(26,86,255,0.35)] active:scale-95 transition-all duration-200 w-fit"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Resume
        </a>
      </div>

      {/* Projects */}
      <div className="divide-y divide-[#ebebeb]">
        {projects.map((p) => (
          <div key={p.index} id={`project-${p.index}`} className="py-14 scroll-mt-20">
            <div className="grid md:grid-cols-12 gap-8">
              {/* Meta */}
              <div className="reveal md:col-span-3">
                <div className="text-3xl font-extrabold text-[#ebebeb] tabular-nums mb-4">
                  {p.index}
                </div>
                <p className="text-xs text-[#999] mb-0.5">{p.company}</p>
                <p className="text-xs font-medium text-[#666] mb-0.5">{p.role}</p>
                <p className="text-xs text-[#bbb] mb-4">{p.period}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#999] hover:text-[#111] transition-colors underline underline-offset-2"
                >
                  {p.urlLabel}
                  <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>

              {/* Content */}
              <div className="reveal md:col-span-9" style={{ transitionDelay: "80ms" }}>
                <h2 className="text-xl md:text-2xl font-bold text-[#111] mb-4 leading-snug transition-colors duration-300 hover:text-[#1a56ff] cursor-default w-fit">
                  {p.title}
                </h2>
                <p className="text-sm text-[#666] leading-relaxed mb-4">{p.summary}</p>
                <p className="text-sm text-[#888] leading-relaxed mb-8">
                  <span className="font-medium text-[#444]">Product: </span>
                  {p.product}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-10 mb-8">
                  {p.impact.map((imp) => (
                    <div key={imp.label}>
                      <div className="text-2xl font-bold text-[#1a56ff] tabular-nums">{imp.metric}</div>
                      <div className="text-xs text-[#999] mt-0.5">{imp.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-10">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag-pill text-xs px-3 py-1 rounded-full border border-[#ebebeb] text-[#888]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Images */}
                {p.images.length > 0 && (
                  <div
                    className={`grid gap-3 ${
                      p.images.length === 1
                        ? "grid-cols-1"
                        : p.images.length >= 4
                        ? "grid-cols-2 md:grid-cols-3"
                        : p.images.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-3"
                    }`}
                  >
                    {p.images.map((img, i) => (
                      <div
                        key={img.src}
                        className="reveal rounded-xl overflow-hidden border border-[#ebebeb] bg-[#f9f9f9] group hover:border-[#1a56ff]/20 hover:shadow-[0_4px_24px_rgba(26,86,255,0.08)] transition-all duration-400"
                        style={{ transitionDelay: `${160 + i * 100}ms` }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="w-full h-auto object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-[1.03]"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
