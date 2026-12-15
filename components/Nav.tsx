"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  // Homepage: transparent overlay that inverts against whatever section is beneath it.
  if (pathname === "/") {
    return (
      <nav className="home-nav fixed top-0 left-0 right-0 z-50 text-white mix-blend-difference">
        <div className="px-6 md:px-10 h-20 flex items-start justify-between pt-6">
          <Link href="/" className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">Michael Do</span>
            <span className="block text-xs opacity-70">Product Lead · Toronto</span>
          </Link>
          <Link href="/work" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
            Work
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#ebebeb]">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-[#111] tracking-tight">
          Michael Do
        </Link>
        <Link
          href="/work"
          className={`text-sm transition-colors duration-150 ${
            pathname === "/work" ? "nav-link-active" : "text-[#888] hover:text-[#111]"
          }`}
        >
          Work
        </Link>
      </div>
    </nav>
  );
}
