import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";
import { SITE_NAME, SITE_URL, TITLE_SUFFIX } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Michael Do — Product Leader",
    // Inner pages: "Page — Michael Do, Product Leader"
    template: `%s — ${TITLE_SUFFIX}`,
  },
  description:
    "Strategic product leader with 8 years of experience in digital transformation, global platform strategy, and AI-powered product innovation.",
  // Inner pages set their own canonical; this one is the homepage's.
  alternates: { canonical: "/" },
  openGraph: {
    title: "Michael Do — Product Leader",
    description:
      "Strategic product leader with 8 years shipping financial platforms, AI-powered features, and multi-market products used by millions.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Do — Product Leader",
    description:
      "Strategic product leader with 8 years shipping financial platforms, AI-powered features, and multi-market products used by millions.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Nav />
        <div className="pt-14">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
