import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
import { canonical } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) => {
    const url = canonical(page);
    return url ? [{ url }] : [];
  });
}
