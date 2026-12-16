import type { Publication } from "../types/index";

export const siteName = "Shefford & Clifton Martial Arts";

export type Page = Publication & {
  path: string;
  title: string;
  description: string;
};

export const home: Page = {
  path: "/",
  title: siteName,
  description:
    "Explore independent martial arts clubs in Shefford and Clifton, Bedfordshire. Compare disciplines, check weekly training times and plan a first visit.",
  verification: "pending",
  publication: "draft",
};

function section(path: string, title: string, description: string): Page {
  return {
    path,
    title: title + " | " + siteName,
    description,
    verification: "pending",
    publication: "draft",
  };
}

export const sections = {
  disciplines: section(
    "/disciplines",
    "Disciplines",
    "Compare ways to practise martial arts and discover what a first class might involve in Shefford and Clifton.",
  ),
  clubs: section(
    "/clubs",
    "Local clubs",
    "Find independent clubs in Shefford and Clifton, meet their instructors and check arrangements for a visit.",
  ),
  timetable: section(
    "/timetable",
    "Weekly timetable",
    "Check class days, times and venues for martial arts training in Shefford and Clifton, Bedfordshire.",
  ),
  beginners: section(
    "/getting-started",
    "Getting started",
    "A guide to choosing a local martial art, what to wear and what to ask before your first class.",
  ),
  about: section(
    "/about",
    "About the collective",
    "Why this Bedfordshire guide brings independent martial arts clubs together and how each club runs its own classes.",
  ),
};

export function launchOrigin(env: NodeJS.ProcessEnv) {
  if (
    env.NODE_ENV !== "production" ||
    env.SITE_ENV !== "production" ||
    env.ENABLE_INDEXING !== "true" ||
    env.PRIVATE_REVIEW === "true" ||
    (env.VERCEL_ENV && env.VERCEL_ENV !== "production") ||
    !env.SITE_URL ||
    !URL.canParse(env.SITE_URL)
  )
    return;
  const url = new URL(env.SITE_URL);
  if (
    url.protocol !== "https:" ||
    url.href !== url.origin + "/" ||
    url.username ||
    url.password ||
    !url.hostname.includes(".") ||
    /\.(localhost|example|test|invalid)$|^([0-9.]+)$/.test(url.hostname)
  )
    return;
  return url.origin;
}

export const origin = launchOrigin(process.env);
