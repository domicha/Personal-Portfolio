import type { Metadata } from "next";

// Canonical origin. michaeldo.com redirects here, so every URL uses www.
export const SITE_URL = "https://www.michaeldo.com";
export const SITE_NAME = "Michael Do";
export const TITLE_SUFFIX = "Michael Do, Product Leader";

export const LINKEDIN_URL = "https://www.linkedin.com/in/michael-do-product/";
export const GITHUB_URL = "https://github.com/domicha";

/**
 * Metadata for an inner page: "Page — Michael Do, Product Leader" title (via the
 * root layout's template), description, its own canonical URL and Open Graph URL.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} — ${TITLE_SUFFIX}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
