"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Work", href: "/work" },
  { label: "Resume", href: "/resume" },
  { label: "About", href: "/about" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {open ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Homepage: transparent overlay that inverts against whatever section is beneath it.
  if (pathname === "/") {
    return (
      <>
        <nav className="fixed top-0 left-0 right-0 z-50 text-white mix-blend-difference">
          <div className="px-6 md:px-10 h-20 flex items-start justify-between pt-6">
            <Link href="/" className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight">Michael Do</span>
              <span className="block text-xs opacity-70">Product Lead · Toronto</span>
            </Link>
            <ul className="hidden md:flex items-center gap-7">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="md:hidden fixed top-20 left-0 right-0 z-50 bg-[#0d0d0d] px-6 py-5 flex flex-col gap-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm py-1 text-white/80" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#ebebeb]">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-[#111] tracking-tight">
          Michael Do
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm transition-colors duration-150 ${
                    active ? "nav-link-active" : "text-[#888] hover:text-[#111]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#111]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#ebebeb] px-6 py-4 flex flex-col gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm py-1 ${
                pathname === link.href ? "text-[#111] font-medium" : "text-[#888]"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
