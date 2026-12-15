import { pageMetadata } from "@/lib/site";

// The Work page is a Client Component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Work",
  description:
    "Product case studies from Michael Do: Scotia iTRADE and Wealth Management onboarding, the Scotia Wealth app, online banking and payments, the Scotia mobile platform, the National Post relaunch, and WellnessLiving.",
  path: "/work",
});

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
