import type { MetadataRoute } from "next";
import { origin } from "@/lib/site-config";
import { pages } from "@/lib/pages";
import { canonical } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Allow crawlers to see noindex if the host is ever reachable.
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap:
      origin && pages.some((page) => canonical(page))
        ? origin + "/sitemap.xml"
        : undefined,
  };
}
