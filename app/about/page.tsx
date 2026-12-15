"use client";

import Script from "next/script";

const links = [
  { label: "ddomichael.work@gmail.com", href: "mailto:ddomichael.work@gmail.com" },
  { label: "linkedin.com/in/domicha", href: "https://www.linkedin.com/in/domicha" },
];

const values = [
  {
    title: "Strategy meets execution",
    body: "Clear long-term direction, close enough to the work to unblock teams and decide fast.",
  },
  {
    title: "Clarity in complexity",
    body: "Turning ambiguity into a crisp problem statement and a path forward.",
  },
  {
    title: "People-first leadership",
    body: "Coaching PMs and building trust so cross-functional teams do their best work.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">

      {/* ── Intro ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-14">
        <div className="flex flex-col sm:flex-row sm:items-end gap-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/michael-headshot.png"
            alt="Michael Do"
            className="w-28 h-28 md:w-36 md:h-36 object-cover flex-shrink-0"
          />
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#999] mb-3">
              Product Lead · Toronto
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#111] leading-[1.04]">
              Michael Do
            </h1>
          </div>
        </div>

        {/* Quick facts */}
        <dl className="mt-12 grid sm:grid-cols-3 gap-6 border-t border-[#ebebeb] pt-8">
          {[
            { label: "Currently", value: "Senior Product Lead · Scotiabank Digital" },
            { label: "Open to", value: "Senior PM & product leadership roles" },
            { label: "Location", value: "Toronto — open to relocation" },
          ].map((f) => (
            <div key={f.label} className="text-sm">
              <dt className="text-[#bbb] mb-1">{f.label}</dt>
              <dd className="text-[#555]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Values ── */}
      <section className="border-t border-[#ebebeb] max-w-6xl mx-auto px-6 py-10">
        <p className="text-xs tracking-[0.15em] uppercase text-[#999] mb-8">
          How I work
        </p>
        <div className="grid md:grid-cols-3 gap-10">
          {values.map((v) => (
            <div key={v.title} className="border-t-2 border-[#111] pt-6">
              <h3 className="text-base font-bold text-[#111] mb-3">{v.title}</h3>
              <p className="text-sm text-[#888] leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="border-t border-[#ebebeb] max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs tracking-[0.15em] uppercase text-[#999] mb-4">
          Get in touch
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#111] mb-14">
          Let&apos;s build something great.
        </h2>

        <div className="grid md:grid-cols-[2fr_3fr] gap-8 items-start">
          {/* LinkedIn Badge */}
          <div className="w-full flex">
            <div
              className="badge-base LI-profile-badge w-full"
              data-locale="en_US"
              data-size="large"
              data-theme="dark"
              data-type="HORIZONTAL"
              data-vanity="michael-do-product"
              data-version="v1"
              style={{ minHeight: "300px" }}
            >
              <a
                className="badge-base__link LI-simple-link"
                href="https://ca.linkedin.com/in/michael-do-product?trk=profile-badge"
                style={{ display: "none" }}
              >
                Michael Do
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-base text-[#666] leading-relaxed mb-10 max-w-sm">
              Open to senior product leadership roles, advisory work, and
              conversations about interesting product challenges.
            </p>
            <div className="border-t border-[#ebebeb]">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center justify-between py-4 border-b border-[#ebebeb] group hover:pl-1 transition-all duration-200"
                >
                  <span className="text-sm text-[#666] group-hover:text-[#1a56ff] transition-colors">
                    {l.label}
                  </span>
                  <span className="text-[#ccc] group-hover:text-[#1a56ff] group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

      </section>

      <Script
        src="https://platform.linkedin.com/badges/js/profile.js"
        strategy="lazyOnload"
      />
    </main>
  );
}
