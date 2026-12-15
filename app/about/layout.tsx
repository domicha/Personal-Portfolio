import { pageMetadata } from "@/lib/site";

// The About page is a Client Component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "About",
  description:
    "About Michael Do, a Toronto-based product leader at Scotiabank Digital: how I work, what I'm open to, and how to get in touch.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
