import type { ReactNode } from "react";

export type Project = {
  index: string;
  company: string;
  role: string;
  period: string;
  title: string;
  url: string;
  urlLabel: string;
  summary: ReactNode;
  product: string;
  impact: { metric: string; label: string }[];
  tags: string[];
  images: { src: string; alt: string }[];
};

// Roles, periods and claims follow the 2026 resume (public/resume.pdf).
export const projects: Project[] = [
  {
    index: "01",
    company: "Scotiabank Digital",
    role: "Product Lead, Onboarding & Activation",
    period: "2024 — Present",
    title: "Revitalizing Onboarding for Scotia iTRADE & Wealth Management",
    url: "https://www.scotiaitrade.com/en/home.html",
    urlLabel: "scotiaitrade.com",
    summary:
      "Owned the first-90-day onboarding journey for advised Wealth Management clients across 5 markets — from first login after account opening to first advisor interaction — alongside client onboarding for Scotia iTRADE direct investors. Defined early engagement signals (first transaction, first advisor touchpoint, profile completion) as leading indicators of retention, and used them to prioritize the onboarding roadmap over feature requests with no early-lifecycle impact.",
    product:
      "Deployed a standardized digital onboarding experience that reduced activation time and improved funding. Led the shift from advisor-assisted to self-service onboarding for eligible client segments, cutting manual touchpoints in the first 30 days while staying compliant across jurisdictions, and partnered with advisor teams to map the hand-offs between digital self-onboarding and advisor intervention, removing the friction that caused transaction abandonment.",
    impact: [
      { metric: "14%", label: "funded account growth in month one" },
      { metric: "45%", label: "onboarding completion, up from 30%" },
      { metric: "1.5d", label: "time-to-first-trade, down from 4 days" },
    ],
    tags: ["Onboarding", "Activation", "Wealth Management", "Direct Investing"],
    images: [],
  },
  {
    index: "02",
    company: "Scotiabank Digital",
    role: "Product Lead, Onboarding & Activation",
    period: "2024 — Present",
    title: "Scotia Wealth Management Mobile App",
    url: "https://www.scotiawealthmanagement.com/ca/en/services/wealth-mobile-app.html",
    urlLabel: "scotiawealthmanagement.com",
    summary:
      "Led end-to-end strategy and launch of the Scotia Wealth Management mobile app — bringing 40K wealth clients and $436B in AUM onto a unified self-serve digital experience for the first time. The app consolidated five wealth divisions (ScotiaMcLeod, Scotia iTRADE, Jarislowsky Fraser, Scotiatrust, and Private Investment Counsel) into a single authenticated experience, launching to 25K Canadian clients and scaling across 5 international markets.",
    product:
      "Built on top of Scotiabank's existing app infrastructure, the platform delivers biometric sign-in, real-time portfolio dashboards, asset mix breakdowns, holdings detail, transaction history, and document management for statements and tax slips. Owned the roadmap spanning self-service transactions, mobile adoption, and real-time data integrations — bridging product, advisor, and platform teams to keep delivery aligned with business outcomes across 5 regions, domestic and international.",
    impact: [
      { metric: "40K", label: "wealth clients on one app" },
      { metric: "$436B", label: "in assets under management" },
      { metric: "5", label: "domestic & international markets" },
    ],
    tags: ["Wealth Management", "Mobile", "Platform Strategy", "Real-time Data"],
    images: [
      {
        src: "https://www.scotiawealthmanagement.com/content/experience-fragments/scotiabank/swm/swm_app_and_web_lp/swm-app-lp---chapters---secure---en/master/_jcr_content/root/section_container_co/section-container-par/image.img.png/1704485888728.png",
        alt: "Scotia Wealth App — secure sign-in",
      },
      {
        src: "https://www.scotiawealthmanagement.com/content/experience-fragments/scotiabank/swm/swm_app_and_web_lp/swm-app-lp---chapters---asset-mix---en/master/_jcr_content/root/section_container_co/section-container-par/image.img.png/1727804299664.png",
        alt: "Scotia Wealth App — asset mix view",
      },
      {
        src: "https://www.scotiawealthmanagement.com/content/experience-fragments/scotiabank/swm/swm_app_and_web_lp/swm-app-lp---chapters---account-details---en/master/_jcr_content/root/section_container_co/section-container-par/image.img.png/1727804325423.png",
        alt: "Scotia Wealth App — account details",
      },
    ],
  },
  {
    index: "03",
    company: "Scotiabank Digital",
    role: "Senior Product Manager, Payments",
    period: "2021 — 2024",
    title: "Scotia Online Banking & Payments",
    url: "https://www.scotiabank.com/ca/en/personal/bank-your-way/app-and-online/online-banking.html",
    urlLabel: "scotiabank.com — online banking",
    summary:
      "Owned the payments product strategy across Scotiabank's web and app platforms for 2M+ active users, unifying the money-movement experience across both channels as part of the platform rollout. Spearheaded web and mobile A/B testing across checkout and transaction flows — optimizing error handling and re-entry points — and used customer research, competitive analysis, and performance metrics to guide roadmap decisions.",
    product:
      "The platform covers bill payment with recurring options, Interac e-Transfer, international money transfers, and direct deposit setup. Led the Apple Pay and Google Pay integration, enabling tokenized card provisioning and contactless mobile payments, and partnered with engineering and risk/fraud teams to keep approval friction low without compromising security across web and mobile.",
    impact: [
      { metric: "2M+", label: "active users" },
      { metric: "20%", label: "growth in money transfers" },
      { metric: "30%", label: "reduction in transaction friction" },
    ],
    tags: ["Payments", "Web & Mobile", "A/B Testing", "Apple Pay & Google Pay"],
    images: [
      {
        src: "/scotiabank-online-banking.png",
        alt: "Scotia Online Banking — accounts overview",
      },
    ],
  },
  {
    index: "04",
    company: "Scotiabank Digital",
    role: "Product Manager, Platform and API",
    period: "2020 — 2021",
    title: "Scotia Mobile Banking Platform",
    url: "https://www.scotiabank.com/ca/en/personal/ways-to-bank/mobile-tablet/mobile-banking-app.html",
    urlLabel: "scotiabank.com — mobile app",
    summary:
      "Drove the API and service-layer strategy behind Scotiabank's mobile banking app, defining standardized APIs with engineering that prevented duplicate builds and let other teams scale on the same foundation. Owned product strategy and GTM for InfoAlerts (enterprise client notifications), SelectPay (buy now, pay later), and money movement, driving a 10% engagement lift.",
    product:
      "Partnered with engineering to redesign the platform architecture, improving reliability to 99.9% uptime and cutting high-severity app crashes by 35% — directly protecting the customer-facing app experience. Worked with engineering leads to weigh platform and infrastructure investment against feature roadmap demands, and made the case for platform health as a business priority with executive stakeholders.",
    impact: [
      { metric: "99.9%", label: "platform uptime" },
      { metric: "35%", label: "fewer high-severity app crashes" },
      { metric: "10%", label: "engagement lift" },
    ],
    tags: ["Platform", "APIs", "Mobile", "iOS & Android"],
    images: [
      {
        src: "/scotia-mobile-home.webp",
        alt: "Scotia Mobile App — home screen",
      },
      {
        src: "/scotia-mobile-advice.webp",
        alt: "Scotia Mobile App — Advice+ and insights",
      },
      {
        src: "/scotia-mobile-search.webp",
        alt: "Scotia Mobile App — search for anything",
      },
    ],
  },
  {
    index: "05",
    company: "Postmedia Digital",
    role: "Product Manager, News & Engagement",
    period: "2019 — 2020",
    title: "National Post & Postmedia Network Relaunch",
    url: "https://nationalpost.com/",
    urlLabel: "nationalpost.com",
    summary: (
      <>
        Led a cross-functional team of 10+ engineers and designers to{" "}
        <a
          href="https://nationalpost.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 text-[#444] hover:text-[#111] transition-colors"
        >
          migrate 130+ Postmedia media brand sites
        </a>{" "}
        — including the National Post — from WordPress to Python/Django. Owned the GTM strategy with editorial and senior leadership, and partnered closely with monetization teams to optimize ad inventory performance and improve advertiser value across the network.
      </>
    ),
    product:
      "The relaunch replaced a fragmented legacy CMS with a scalable Python/Django platform — enabling faster page loads, streamlined content publishing workflows, and a more efficient ad delivery architecture. The modernized stack reduced operational overhead by 40% while improving reader experience and CTR across 130+ brand properties.",
    impact: [
      { metric: "130+", label: "media brand sites migrated" },
      { metric: "27%", label: "reader engagement growth" },
      { metric: "22%", label: "CTR improvement on ad inventory" },
    ],
    tags: ["Platform Migration", "Media", "Monetization", "Python/Django"],
    images: [
      {
        src: "/nationalpost-homepage.png",
        alt: "National Post homepage — Postmedia network relaunch",
      },
    ],
  },
  {
    index: "06",
    company: "WellnessLiving Systems",
    role: "Product Manager, Engagement",
    period: "2019",
    title: "WellnessLiving Booking & Marketplace",
    url: "https://www.wellnessliving.com/features/online-booking/",
    urlLabel: "wellnessliving.com",
    summary:
      "Defined the vision and roadmap for WellnessLiving's SaaS fitness platform across mobile and web, with a focus on growing adoption among small fitness and wellness businesses. Led the redesign of the core booking and marketplace experience, and built payments enablement with external partners to create a net-new recurring revenue stream for the business.",
    product:
      "The platform offers a branded client booking portal, automated waitlist management, Google Search and Maps integration, scheduling widgets for websites and social media, virtual class streaming, and automated notifications via email, SMS, and push — purpose-built for small fitness and wellness operators managing staff, schedules, and client acquisition.",
    impact: [
      { metric: "8%", label: "increase in client bookings" },
      { metric: "New", label: "recurring revenue via payments integration" },
      { metric: "↑", label: "SMB adoption and platform retention" },
    ],
    tags: ["SaaS", "Marketplace", "Payments", "Fitness Tech"],
    images: [
      {
        src: "https://www.wellnessliving.com/knowledge-sharing/wp-content/uploads/2021/09/booking-online-1@2x.webp?x69407",
        alt: "WellnessLiving online booking",
      },
      {
        src: "https://www.wellnessliving.com/knowledge-sharing/wp-content/uploads/2021/09/instant-booking.webp?x69407",
        alt: "WellnessLiving instant booking",
      },
    ],
  },
];
