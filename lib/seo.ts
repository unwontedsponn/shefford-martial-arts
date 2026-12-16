import type { Metadata } from "next";
import { origin, siteName, type Page } from "./site-config.ts";
import { isPublic } from "./directory.ts";

export function canonical(page: Page, base = origin) {
  if (
    !base ||
    !isPublic(page) ||
    !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(page.path) ||
    page.path.split("/")[1] === "style-guide"
  )
    return;
  return new URL(page.path, base).href;
}

export function pageMetadata(page: Page, base = origin): Metadata {
  const url = canonical(page, base);
  const { title, description } = page;
  if (!url)
    return { title, description, robots: { index: false, follow: false } };
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_GB",
      title,
      description,
      url,
    },
    twitter: { card: "summary", title, description },
  };
}

export function websiteJsonLd(page: Page, base = origin) {
  const url = canonical(page, base);
  if (!url || page.path !== "/") return;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url,
  }).replace(/</g, "\\u003c");
}
